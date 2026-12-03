// Ad platform tags for the ads landing pages (/ugc-landing-page), so Meta, TikTok and
// Google Ads can see which visitors enquire and optimise the ads for them. Paste each
// ID below once the account exists; a tag without an ID never loads. They load after
// the page has finished loading, so the first screen isn't slowed down.
//
//   Meta:    Events Manager > Data sources > your pixel > Pixel ID (digits only)
//   TikTok:  Ads Manager > Tools > Events > Web events > your pixel > Pixel ID
//   Google:  Google Ads > Goals > Conversions > a "Contact" conversion action for
//            WhatsApp clicks > Tag setup > Install the tag yourself: the conversion
//            ID (AW-...) and the conversion label (the part after the slash in send_to)
export const META_PIXEL_ID = '';
export const TIKTOK_PIXEL_ID = '';
export const GOOGLE_ADS_ID = '';
export const GOOGLE_ADS_LEAD_LABEL = '';

let loaded = false;

function loadMeta(id) {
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
  window.fbq('init', id);
  window.fbq('track', 'PageView');
}

function loadTikTok(id) {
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
    ttq.load(id);
    ttq.page();
  })(window, document, 'ttq');
}

// Load whichever tags have an ID, once, after the page's own loading is done.
export function loadAdPixels() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  const run = () => {
    try {
      if (META_PIXEL_ID) loadMeta(META_PIXEL_ID);
      if (TIKTOK_PIXEL_ID) loadTikTok(TIKTOK_PIXEL_ID);
      if (GOOGLE_ADS_ID && typeof window.gtag === 'function') window.gtag('config', GOOGLE_ADS_ID);
    } catch {
      // ignore: an ad tag must never break the page
    }
  };
  const later = () => (window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 4000 }) : setTimeout(run, 1500));
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}

// An enquiry click, as each platform's lead event ("Contact": the visitor reached
// out). Calls made before a tag has finished loading are queued by its snippet.
export function trackAdLead({ placement, pkg, method } = {}) {
  try {
    const name = `UGC ${pkg || 'general'}`;
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', { content_name: name, content_category: 'UGC landing' });
    }
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track('Contact', { content_name: name, description: `${method || 'whatsapp'} / ${placement || 'unknown'}` });
    }
    if (GOOGLE_ADS_ID && GOOGLE_ADS_LEAD_LABEL && typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}` });
    }
  } catch {
    // ignore
  }
}
