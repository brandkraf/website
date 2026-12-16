// Ads measurement for the ads landing page (/ugc-landing-page and /en/ugc-landing-page).
// Setup, testing in Meta Events Manager and the ad URL templates: AD-TRACKING.md.
//
// What it records (Meta's names, as Events Manager shows them):
//   PageView       the page opens                      Meta (browser + server), TikTok; GA4 records its own page_view
//   ViewContent    the packages or "what's included"   Meta (browser + server), TikTok, GA4 view_content
//                  section comes into view, once per page view
//   WhatsAppClick  any WhatsApp button is tapped       Meta custom event (browser + server), TikTok ClickButton,
//                                                      GA4 whatsapp_click, Google Ads click conversion, Clarity event
// A tap is not a lead: the visitor may open WhatsApp and never send the message. Lead
// and Purchase are sent later, from the admin's Ad enquiries page (/admin/ad-enquiries),
// once staff see the message arrive (Lead) and the payment (Purchase).
//
// The browser and server copies of each Meta event share one event ID, so Meta counts
// it once; the server copy (Conversions API, through the bk-signal Supabase function)
// still reaches Meta when an ad blocker or the browser's tracking protection stops the
// pixel.
//
// Ad source: the utm_* parameters and ad click IDs (fbclid, gclid, ttclid...) of the
// visit that brought the visitor are kept in this browser (the first and the latest ad
// visit) and go with every WhatsApp tap into the enquiry log, and the WhatsApp message
// carries a short reference ("Ref: 7KQ2XM") that staff look up on the Ad enquiries page.
//
// Nothing loads until its ID is filled in below. The tags load once the page has
// finished loading, so the first screen isn't slowed down; the server copy of the
// PageView goes out straight away.

// ── IDs (public values, safe in this file; the Conversions API token is NOT one of them:
//    it lives only in the Supabase function's secrets) ─────────────────────────────────
//   Meta:     Events Manager > Data sources > your dataset (pixel) > the ID under its name
//   Clarity:  clarity.microsoft.com > your project > Settings > Overview > Project ID
//   TikTok:   Ads Manager > Tools > Events > Web events > your pixel > Pixel ID
//   Google:   Google Ads > Goals > Conversions > a conversion action for WhatsApp taps >
//             Tag setup > Install the tag yourself: the AW-... ID and the conversion label
export const META_PIXEL_ID = '1174790284934205';
export const CLARITY_PROJECT_ID = 'zqoru3qdkm';
export const TIKTOK_PIXEL_ID = '';
// Google Ads account 913-741-3484, conversion action "WhatsApp tap" (Contact goal, count
// One), set up 2026-12-16. Google Ads was also added as a destination of the site's
// Google tag (G-PYXG7BHCNC) in Google's own settings, so Ads receives page views from
// every page where GA4 runs; this file adds the config on the landing pages and sends
// the conversion on each WhatsApp tap.
export const GOOGLE_ADS_ID = 'AW-18637948646';
export const GOOGLE_ADS_WHATSAPP_LABEL = '19pDCLOSxs0dEOaNordF';
// GA4 itself loads site-wide from index.html.
export const GA4_ID = 'G-PYXG7BHCNC';
// The bk-signal Supabase Edge Function (supabase/functions/bk-signal/index.ts), deployed
// on 2026-12-09 with Verify JWT off. Set to '' to stop all server events and WhatsApp
// message references at once.
export const SIGNAL_URL = 'https://xweoognqlpvafyxhzvgz.supabase.co/functions/v1/bk-signal';

const DAY = 86400000;
const SOURCE_KEY = 'bk_ad_source';
const SOURCE_DAYS = 90;
const SOURCE_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'ad_id', 'placement'];
const CLICK_IDS = ['fbclid', 'gclid', 'gbraid', 'wbraid', 'ttclid', 'msclkid'];
// Enquiry references: no 0/O, 1/I/L, so they read unambiguously over the phone.
const REF_CHARS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const REF_RE = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$/;

const loaded = { meta: false, tiktok: false, clarity: false, googleAds: false };
let started = false;
let view = null; // the current page view: { id, content }
let externalId = ''; // SHA-256 of this browser's visitor ID (Meta external_id)
let externalIdReady = Promise.resolve('');
let testCode = '';
const ga = {};

// ── Small helpers (none may throw: measurement must never break the page) ────────────
const browser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

function getItem(storage, key) {
  try {
    return window[storage].getItem(key);
  } catch {
    return null;
  }
}

function setItem(storage, key, value) {
  try {
    window[storage].setItem(key, value);
  } catch {
    // private mode or storage blocked
  }
}

function readCookie(name) {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? m[1] : '';
}

// First-party cookie on brandkraf.com (all subdomains), host-only elsewhere (local tests).
function writeCookie(name, value, days) {
  const domain = /(^|\.)brandkraf\.com$/.test(window.location.hostname) ? '; domain=.brandkraf.com' : '';
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; max-age=${days * 86400}; path=/${domain}; SameSite=Lax${secure}`;
}

function uuid() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}-${Math.random().toString(16).slice(2, 10)}`;
}

function randomRef() {
  const bytes = new Uint8Array(6);
  if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
  else for (let i = 0; i < 6; i++) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (b) => REF_CHARS[b % REF_CHARS.length]).join('');
}

async function sha256(text) {
  const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

const gtagFn = () => (typeof window.gtag === 'function' ? window.gtag : null);

// ── Ad source (UTM parameters and click IDs) ──────────────────────────────────────────
// The visit's own source: its utm_* / click ID parameters, or, without them, the site
// it came from (a visit straight from a bookmark or app keeps the earlier source).
function readVisitSource() {
  const q = new URLSearchParams(window.location.search);
  const touch = {};
  for (const k of [...SOURCE_PARAMS, ...CLICK_IDS]) {
    const v = q.get(k);
    if (v) touch[k] = v.slice(0, 200);
  }
  if (!Object.keys(touch).length) {
    let host = '';
    try {
      host = document.referrer ? new URL(document.referrer).hostname : '';
    } catch {
      host = '';
    }
    if (!host || /(^|\.)brandkraf\.com$/.test(host) || host === window.location.hostname) return null;
    touch.referrer = host.slice(0, 120);
  }
  touch.landing = window.location.pathname.slice(0, 120);
  touch.at = Date.now();
  return touch;
}

function readSaved() {
  try {
    const saved = JSON.parse(getItem('localStorage', SOURCE_KEY) || 'null');
    if (saved && saved.first && Date.now() - saved.first.at < SOURCE_DAYS * DAY) return saved;
  } catch {
    // unreadable: start over
  }
  return {};
}

// The first and the latest ad visit on record in this browser: { first, last }.
export function adSource() {
  return browser() ? readSaved() : {};
}

function captureAdSource() {
  const touch = readVisitSource();
  if (!touch) return;
  const saved = readSaved();
  saved.last = touch;
  if (!saved.first) saved.first = touch;
  setItem('localStorage', SOURCE_KEY, JSON.stringify(saved));
}

// ── Meta browser identifiers ──────────────────────────────────────────────────────────
// _fbp (this browser) and _fbc (the ad click) in the formats the Meta pixel itself uses,
// set before the pixel loads so the server copy of the first PageView already has them.
// The pixel keeps and reuses them.
function ensureMetaCookies() {
  if (!/^fb\.\d\.\d+\.\d+$/.test(readCookie('_fbp'))) {
    writeCookie('_fbp', `fb.1.${Date.now()}.${Math.floor(1e9 + Math.random() * 9e9)}`, 90);
  }
  const fbclid = new URLSearchParams(window.location.search).get('fbclid');
  if (fbclid && /^[\w-]{1,500}$/.test(fbclid) && !readCookie('_fbc').endsWith(`.${fbclid}`)) {
    writeCookie('_fbc', `fb.1.${Date.now()}.${fbclid}`, 90);
  }
}

// A random ID for this browser (no personal data), hashed: Meta's external_id ties the
// later Lead and Purchase to this visitor's earlier events.
function startExternalId() {
  let vid = getItem('localStorage', 'bk_vid');
  if (!vid || !/^[\w-]{16,64}$/.test(vid)) {
    vid = uuid();
    setItem('localStorage', 'bk_vid', vid);
  }
  externalIdReady = sha256(vid)
    .then((h) => {
      externalId = h;
      return h;
    })
    .catch(() => '');
}

// Meta Events Manager > Test events gives a code (TEST12345): open the page with
// ?meta_test=TEST12345 and this tab's server events show up there. Test events don't
// count as real ones.
function readTestCode() {
  const q = new URLSearchParams(window.location.search).get('meta_test');
  if (q && /^TEST[A-Za-z0-9]{1,20}$/.test(q)) {
    setItem('sessionStorage', 'bk_meta_test', q);
    return q;
  }
  const saved = getItem('sessionStorage', 'bk_meta_test');
  return saved && /^TEST[A-Za-z0-9]{1,20}$/.test(saved) ? saved : '';
}

// GA4's IDs for this visitor and visit, so a verified lead or a sale can be reported to
// GA4 later (server side) against the same visitor.
function readGaIds() {
  const gtag = gtagFn();
  if (!gtag) return;
  try {
    gtag('get', GA4_ID, 'client_id', (v) => {
      if (v) ga.client_id = String(v);
    });
    gtag('get', GA4_ID, 'session_id', (v) => {
      if (v) ga.session_id = String(v);
    });
  } catch {
    // ignore
  }
}

// ── Server copy (Conversions API relay and enquiry log) ───────────────────────────────
// Plain-text POST (no preflight); keepalive lets it finish when WhatsApp takes over.
function post(payload) {
  try {
    const body = JSON.stringify(payload);
    if (typeof window.fetch === 'function') {
      window
        .fetch(SIGNAL_URL, {
          method: 'POST',
          body,
          keepalive: true,
          credentials: 'omit',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        })
        .catch(() => {});
    } else if (navigator.sendBeacon) {
      navigator.sendBeacon(SIGNAL_URL, body);
    }
  } catch {
    // ignore
  }
}

function sendServer(eventName, eventId, extra = {}) {
  if (!SIGNAL_URL) return;
  const url = window.location.href.split('#')[0];
  externalIdReady.then(() =>
    post({
      kind: 'event',
      event_name: eventName,
      event_id: eventId,
      event_time: Math.floor(Date.now() / 1000),
      url,
      fbp: readCookie('_fbp'),
      fbc: readCookie('_fbc'),
      external_id: externalId,
      test_code: testCode,
      ...extra,
    }),
  );
}

// ── Tags ──────────────────────────────────────────────────────────────────────────────
function loadMeta() {
  if (loaded.meta || !META_PIXEL_ID) return;
  loaded.meta = true;
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  const fbq = window.fbq;
  // This page sends its own PageViews (with event IDs that match the server copies), so
  // the pixel must not add more when the address changes (BM <-> EN), and its automatic
  // button-click events stay off.
  fbq.disablePushState = true;
  fbq('set', 'autoConfig', false, META_PIXEL_ID);
  fbq('init', META_PIXEL_ID, externalId ? { external_id: externalId } : {});
  if (view) fbq('track', 'PageView', {}, { eventID: view.id });
}

function loadTikTok() {
  if (loaded.tiktok || !TIKTOK_PIXEL_ID) return;
  loaded.tiktok = true;
  !(function (w, d, t) {
    w.TiktokAnalyticsObject = t;
    var ttq = (w[t] = w[t] || []);
    ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
    ttq.setAndDefer = function (t, e) {
      t[e] = function () {
        t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
      };
    };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) {
      for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
      return e;
    };
    ttq.load = function (e, n) {
      var r = 'https://analytics.tiktok.com/i18n/pixel/events.js';
      ttq._i = ttq._i || {};
      ttq._i[e] = [];
      ttq._i[e]._u = r;
      ttq._t = ttq._t || {};
      ttq._t[e] = +new Date();
      ttq._o = ttq._o || {};
      ttq._o[e] = n || {};
      var o = d.createElement('script');
      o.type = 'text/javascript';
      o.async = !0;
      o.src = r + '?sdkid=' + e + '&lib=' + t;
      var a = d.getElementsByTagName('script')[0];
      a.parentNode.insertBefore(o, a);
    };
    ttq.load(TIKTOK_PIXEL_ID);
  })(window, document, 'ttq');
  if (view) window.ttq.page();
}

function loadClarity() {
  if (loaded.clarity || !CLARITY_PROJECT_ID) return;
  loaded.clarity = true;
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () {
      (c[a].q = c[a].q || []).push(arguments);
    };
    t = l.createElement(r);
    t.async = 1;
    t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_PROJECT_ID);
  // Filters for recordings and heatmaps: which ad the visitor came from.
  const last = adSource().last || {};
  for (const k of ['utm_source', 'utm_campaign', 'utm_content']) {
    if (last[k]) window.clarity('set', k, last[k]);
  }
}

function loadGoogleAds() {
  if (loaded.googleAds || !GOOGLE_ADS_ID) return;
  const gtag = gtagFn();
  if (!gtag) return;
  loaded.googleAds = true;
  gtag('config', GOOGLE_ADS_ID);
}

function loadTags() {
  try {
    loadMeta();
    loadTikTok();
    loadClarity();
    loadGoogleAds();
  } catch {
    // a tag must never break the page
  }
}

// ── Public API ────────────────────────────────────────────────────────────────────────
// Once per visit to the landing page: keep the ad source, prepare Meta's identifiers,
// then load the tags after the page has finished loading.
export function startLandingTracking() {
  if (started || !browser()) return;
  started = true;
  try {
    captureAdSource();
    testCode = readTestCode();
    if (META_PIXEL_ID) {
      ensureMetaCookies();
      startExternalId();
    }
    readGaIds();
    const later = () => {
      // The visitor ID hash, if it is quick, so the pixel starts with it.
      Promise.race([externalIdReady, new Promise((r) => setTimeout(r, 300))]).then(loadTags);
    };
    const whenIdle = () => (window.requestIdleCallback ? window.requestIdleCallback(later, { timeout: 4000 }) : setTimeout(later, 1500));
    if (document.readyState === 'complete') whenIdle();
    else window.addEventListener('load', whenIdle, { once: true });
  } catch {
    // ignore
  }
}

// Each view of the landing page (the first one, and BM <-> EN switches): PageView.
export function trackLandingPageView() {
  if (!browser()) return;
  try {
    view = { id: uuid(), content: false };
    if (META_PIXEL_ID) {
      sendServer('PageView', view.id);
      if (loaded.meta) window.fbq('track', 'PageView', {}, { eventID: view.id });
    }
    if (loaded.tiktok && window.ttq) window.ttq.page();
  } catch {
    // ignore
  }
}

// ViewContent, once per page view, for the first section marked data-view-content that
// the visitor scrolls to (or lands on: /ugc-landing-page#pakej).
export function trackViewContent(section) {
  if (!browser() || !view || view.content) return;
  view.content = true;
  try {
    const custom = { content_name: section, content_category: 'Video content packages' };
    if (META_PIXEL_ID) {
      const id = uuid();
      loadMeta();
      window.fbq('track', 'ViewContent', custom, { eventID: id });
      sendServer('ViewContent', id, { custom });
    }
    if (TIKTOK_PIXEL_ID) {
      loadTikTok();
      window.ttq.track('ViewContent', { content_name: section });
    }
    const gtag = gtagFn();
    if (gtag) gtag('event', 'view_content', { section, page_path: window.location.pathname });
    if (loaded.clarity && window.clarity) window.clarity('event', 'view_content');
  } catch {
    // ignore
  }
}

// Watches the root's [data-view-content] sections: "viewed" once a section reaches the
// top 60% of the screen. Returns the cleanup.
export function observeViewContent(root) {
  if (!browser() || !root || typeof IntersectionObserver === 'undefined') return undefined;
  const sections = root.querySelectorAll('[data-view-content]');
  if (!sections.length) return undefined;
  const io = new IntersectionObserver(
    (entries) => {
      const seen = entries.find((e) => e.isIntersecting);
      if (!seen) return;
      io.disconnect();
      trackViewContent(seen.target.getAttribute('data-view-content'));
    },
    { rootMargin: '0px 0px -40% 0px' },
  );
  sections.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

// This browser's enquiry reference (kept, so the same visitor keeps one reference).
function enquiryRef() {
  let ref = getItem('localStorage', 'bk_ref');
  if (!ref || !REF_RE.test(ref)) {
    ref = randomRef();
    setItem('localStorage', 'bk_ref', ref);
  }
  return ref;
}

// Adds "Ref: XXXXXX" to the WhatsApp message of the link being tapped. Changing the
// link during its own click works: the browser follows the address it has afterwards.
function addRefToMessage(anchor, ref) {
  try {
    const url = new URL(anchor.href);
    if (url.hostname !== 'wa.me' && url.hostname !== 'api.whatsapp.com') return;
    const text = (url.searchParams.get('text') || '').replace(/\s*Ref: [23456789A-Z]{6}$/, '');
    anchor.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text}\n\nRef: ${ref}`)}`;
  } catch {
    // leave the link as it is
  }
}

// A tap on any WhatsApp button of the landing page. Not a lead (see the top of the file).
export function trackWhatsAppClick({ placement, pkg, lang, category, anchor } = {}) {
  if (!browser()) return;
  try {
    const ref = SIGNAL_URL ? enquiryRef() : '';
    if (ref && anchor) addRefToMessage(anchor, ref);
    const details = { placement: placement || 'unknown', package: pkg || 'general', language: lang || 'ms' };
    if (category) details.video_category = category;
    if (ref) details.enquiry_ref = ref;

    const id = uuid();
    if (META_PIXEL_ID) {
      loadMeta();
      window.fbq('trackCustom', 'WhatsAppClick', { content_name: details.package, ...details }, { eventID: id });
    }
    // The server copy also logs the tap, with its ad source, for the Ad enquiries page.
    if (SIGNAL_URL) {
      sendServer('WhatsAppClick', id, {
        custom: { content_name: details.package, ...details },
        enquiry: { ref, ...details },
        source: adSource(),
        ga: { ...ga },
      });
    }
    const gtag = gtagFn();
    if (gtag) {
      gtag('event', 'whatsapp_click', { ...details, page_path: window.location.pathname });
      if (GOOGLE_ADS_ID && GOOGLE_ADS_WHATSAPP_LABEL) {
        loadGoogleAds(); // a tap before the tags have loaded still configures Ads first
        gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_WHATSAPP_LABEL}` });
      }
    }
    if (TIKTOK_PIXEL_ID) {
      loadTikTok();
      window.ttq.track('ClickButton', { content_name: `WhatsApp ${details.package}`, description: details.placement });
    }
    if (loaded.clarity && window.clarity) {
      window.clarity('event', 'whatsapp_click');
      if (ref) window.clarity('set', 'enquiry_ref', ref);
    }
  } catch {
    // ignore: the tap itself must always go through
  }
}
