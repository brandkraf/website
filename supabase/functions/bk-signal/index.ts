// Supabase Edge Function: bk-signal
//
// The ads landing page's link to Meta's Conversions API, and its enquiry log.
//  1. Browser events (public): PageView, ViewContent and WhatsAppClick from
//     www.brandkraf.com/ugc-landing-page (src/lib/adTracking.js) go to Meta with the
//     same event_id as the browser pixel, so Meta counts each once. A WhatsAppClick is
//     also logged in the ad_enquiries table, with its enquiry reference and ad source.
//  2. Conversions (signed-in admins only): on the admin's Ad enquiries page, staff mark
//     an enquiry as a verified Lead (the WhatsApp message really arrived) or as paid
//     (Purchase, in RM). That sends Lead / Purchase to Meta, and to GA4 if it is set up,
//     with the original visit's identifiers, so the ads can be judged on real leads and
//     customers. A WhatsApp tap on its own is never sent as a Lead.
//
// Setup: run supabase/ad-tracking.sql first, then deploy this function with JWT
// verification OFF (the admin actions check the login themselves):
//   supabase functions deploy bk-signal --no-verify-jwt
//   (or Dashboard > Edge Functions > Deploy a new function > Via editor: name it
//    bk-signal, paste this file, and turn "Verify JWT" off in its settings)
// Secrets (Dashboard > Edge Functions > Secrets, or `supabase secrets set NAME=value`):
//   META_PIXEL_ID          the dataset (pixel) ID from Meta Events Manager
//   META_CAPI_TOKEN        Events Manager > the dataset > Settings > Conversions API >
//                          Generate access token. Secret: it is only ever stored here.
//   META_TEST_EVENT_CODE   optional, while testing: every server event goes to Events
//                          Manager > Test events instead (remove it afterwards)
//   GA4_API_SECRET         optional: GA4 Admin > Data streams > the website stream >
//                          Measurement Protocol API secrets; verified leads and sales
//                          then reach GA4 too (GA4_MEASUREMENT_ID defaults to the site's)
//   ADMIN_EMAILS           optional: only these logins (comma-separated) may mark leads
//                          and payments; without it, any signed-in admin account may
//   ALLOWED_ORIGINS        optional: defaults to https://www.brandkraf.com,https://brandkraf.com
//   META_CONVERSION_ACTION_SOURCE  optional: how Lead and Purchase are labelled for Meta;
//                          "website" by default (the enquiry started with a tap on the
//                          website, and they carry that visit's details), or "chat"
// SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are set by Supabase.

type Env = { get(name: string): string | undefined };
// deno-lint-ignore no-explicit-any
type Dict = Record<string, any>;
type Fetch = (input: string, init?: RequestInit) => Promise<Response>;

const GRAPH_VERSION = 'v26.0';
const BROWSER_EVENTS = ['PageView', 'ViewContent', 'WhatsAppClick'];
const REF_RE = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$/;
const EVENT_ID_RE = /^[\w.:-]{8,64}$/;
const HEX64_RE = /^[a-f0-9]{64}$/;
const FBP_RE = /^fb\.\d\.\d{9,13}\.\d{1,20}$/;
const FBC_RE = /^fb\.\d\.\d{9,13}\.[\w.-]{1,500}$/;
const TEST_CODE_RE = /^TEST[A-Za-z0-9]{1,20}$/;
const CUSTOM_KEYS = ['content_name', 'content_category', 'placement', 'package', 'language', 'video_category', 'enquiry_ref'];
const SOURCE_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'ad_id', 'placement', 'fbclid', 'gclid', 'gbraid', 'wbraid', 'ttclid', 'msclkid', 'referrer', 'landing'];

const str = (v: unknown, max = 200): string => (typeof v === 'string' ? v.trim().slice(0, max) : typeof v === 'number' ? String(v) : '');
const obj = (v: unknown): Dict => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Dict) : {});

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Meta wants phone numbers as digits with the country code: 012-345 6789 -> 60123456789.
export function normalisePhone(raw: string): string {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  else if (d.startsWith('0')) d = `6${d}`; // Malaysian local format
  return d.length >= 8 && d.length <= 15 ? d : '';
}

function clientIp(req: Request): string {
  const forwarded = (req.headers.get('x-forwarded-for') || '').split(',')[0];
  const ip = (forwarded || req.headers.get('cf-connecting-ip') || req.headers.get('x-real-ip') || '').trim();
  return /^[0-9a-fA-F:.]{3,45}$/.test(ip) ? ip : '';
}

function cleanCustom(v: unknown): Dict {
  const src = obj(v);
  const out: Dict = {};
  for (const k of CUSTOM_KEYS) {
    const s = str(src[k], 100);
    if (s) out[k] = s;
  }
  return out;
}

function cleanTouch(v: unknown): Dict | null {
  const src = obj(v);
  const out: Dict = {};
  for (const k of SOURCE_KEYS) {
    const s = str(src[k], 200);
    if (s) out[k] = s;
  }
  if (!Object.keys(out).length) return null;
  const at = Number(src.at);
  if (Number.isFinite(at) && at > 0) out.at = Math.round(at);
  return out;
}

function json(data: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(data), { status, headers: { ...headers, 'Content-Type': 'application/json' } });
}

// The service key for the database: the classic service_role key, or a new-style secret key.
function serviceKeyFrom(env: Env): string {
  const classic = env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (classic) return classic;
  const keys = env.get('SUPABASE_SECRET_KEYS') || '';
  try {
    const parsed = JSON.parse(keys);
    const first = Object.values(obj(parsed)).find((k) => typeof k === 'string');
    if (first) return first as string;
  } catch {
    // not JSON
  }
  return keys.startsWith('sb_secret_') ? keys : '';
}

export function createHandler(env: Env, fetchImpl: Fetch = fetch) {
  const origins = (env.get('ALLOWED_ORIGINS') || 'https://www.brandkraf.com,https://brandkraf.com')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  const pixelId = (env.get('META_PIXEL_ID') || '').trim();
  const capiToken = (env.get('META_CAPI_TOKEN') || '').trim();
  const metaReady = /^\d{5,20}$/.test(pixelId) && capiToken.length > 20;
  const envTestCode = (env.get('META_TEST_EVENT_CODE') || '').trim();
  const graph = (env.get('META_GRAPH_VERSION') || GRAPH_VERSION).trim();
  const conversionSource = (env.get('META_CONVERSION_ACTION_SOURCE') || 'website').trim();
  const ga4Id = (env.get('GA4_MEASUREMENT_ID') || 'G-PYXG7BHCNC').trim();
  const ga4Secret = (env.get('GA4_API_SECRET') || '').trim();
  const supabaseUrl = (env.get('SUPABASE_URL') || '').replace(/\/+$/, '');
  const serviceKey = serviceKeyFrom(env);
  const anonKey = env.get('SUPABASE_ANON_KEY') || serviceKey;
  const admins = (env.get('ADMIN_EMAILS') || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const dbHeaders = (): Record<string, string> => {
    const h: Record<string, string> = { apikey: serviceKey, 'Content-Type': 'application/json' };
    if (serviceKey.startsWith('eyJ')) h.Authorization = `Bearer ${serviceKey}`;
    return h;
  };

  async function sendToMeta(event: Dict, testCode: string): Promise<Dict> {
    if (!metaReady) return { ok: false, skipped: 'Meta pixel ID or token not set' };
    const body: Dict = { data: [event], access_token: capiToken };
    if (testCode) body.test_event_code = testCode;
    try {
      const res = await fetchImpl(`https://graph.facebook.com/${graph}/${pixelId}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const out = obj(await res.json().catch(() => ({})));
      if (!res.ok) {
        const err = obj(out.error);
        console.error('Meta Conversions API error', res.status, err.message, err.fbtrace_id);
        return { ok: false, status: res.status, error: str(err.message, 300) || 'error', trace: str(err.fbtrace_id, 60) };
      }
      return { ok: true, received: out.events_received, trace: str(out.fbtrace_id, 60), test: Boolean(testCode) };
    } catch (e) {
      console.error('Meta Conversions API unreachable', String(e));
      return { ok: false, error: 'unreachable' };
    }
  }

  async function sendToGa4(row: Dict, name: string, params: Dict): Promise<Dict> {
    if (!ga4Secret) return { ok: false, skipped: 'GA4 API secret not set' };
    if (!row.ga_client_id) return { ok: false, skipped: 'no GA4 visitor ID for this tap' };
    const p: Dict = { ...params, engagement_time_msec: 1 };
    if (row.ga_session_id) p.session_id = row.ga_session_id;
    try {
      const res = await fetchImpl(
        `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(ga4Id)}&api_secret=${encodeURIComponent(ga4Secret)}`,
        { method: 'POST', body: JSON.stringify({ client_id: row.ga_client_id, events: [{ name, params: p }] }) },
      );
      return { ok: res.status >= 200 && res.status < 300, status: res.status };
    } catch {
      return { ok: false, error: 'unreachable' };
    }
  }

  // ── 1. Browser events ───────────────────────────────────────────────────────────
  async function logClick(body: Dict, ctx: Dict): Promise<boolean> {
    const enquiry = obj(body.enquiry);
    const ref = str(enquiry.ref, 6);
    if (!REF_RE.test(ref) || !supabaseUrl || !serviceKey) return false;
    const source = obj(body.source);
    const gaIds = obj(body.ga);
    const gaClient = str(gaIds.client_id, 60);
    const gaSession = str(gaIds.session_id, 30);
    const p = {
      ref,
      page_url: ctx.url,
      language: str(enquiry.language, 10) || null,
      placement: str(enquiry.placement, 60) || null,
      package: str(enquiry.package, 60) || null,
      video_category: str(enquiry.video_category, 60) || null,
      first_touch: cleanTouch(source.first),
      last_touch: cleanTouch(source.last),
      fbp: ctx.fbp || null,
      fbc: ctx.fbc || null,
      external_id: ctx.externalId || null,
      client_ip: ctx.ip || null,
      user_agent: ctx.ua || null,
      ga_client_id: /^\d+\.\d+$/.test(gaClient) ? gaClient : null,
      ga_session_id: /^\d{1,20}$/.test(gaSession) ? gaSession : null,
    };
    try {
      const res = await fetchImpl(`${supabaseUrl}/rest/v1/rpc/record_ad_click`, {
        method: 'POST',
        headers: dbHeaders(),
        body: JSON.stringify({ p }),
      });
      if (!res.ok) console.error('record_ad_click failed', res.status, await res.text().catch(() => ''));
      return res.ok;
    } catch (e) {
      console.error('record_ad_click unreachable', String(e));
      return false;
    }
  }

  async function browserEvent(req: Request, body: Dict, cors: Record<string, string>): Promise<Response> {
    const name = str(body.event_name, 40);
    if (!BROWSER_EVENTS.includes(name)) return json({ error: 'unknown event' }, 400, cors);
    const eventId = str(body.event_id, 64);
    if (!EVENT_ID_RE.test(eventId)) return json({ error: 'event_id' }, 400, cors);
    const url = str(body.url, 1000);
    if (!origins.some((o) => url.startsWith(`${o}/`))) return json({ error: 'url' }, 400, cors);

    const now = Math.floor(Date.now() / 1000);
    let eventTime = Math.floor(Number(body.event_time));
    if (!Number.isFinite(eventTime) || eventTime > now + 60 || eventTime < now - 3600) eventTime = now;
    const fbp = str(body.fbp, 120);
    const fbc = str(body.fbc, 600);
    const externalId = str(body.external_id, 64);
    const ctx = {
      url,
      ip: clientIp(req),
      ua: str(req.headers.get('user-agent'), 500),
      fbp: FBP_RE.test(fbp) ? fbp : '',
      fbc: FBC_RE.test(fbc) ? fbc : '',
      externalId: HEX64_RE.test(externalId) ? externalId : '',
    };
    const bodyTest = str(body.test_code, 30);
    const testCode = TEST_CODE_RE.test(bodyTest) ? bodyTest : envTestCode;

    const userData: Dict = {};
    if (ctx.ip) userData.client_ip_address = ctx.ip;
    if (ctx.ua) userData.client_user_agent = ctx.ua;
    if (ctx.fbp) userData.fbp = ctx.fbp;
    if (ctx.fbc) userData.fbc = ctx.fbc;
    if (ctx.externalId) userData.external_id = [ctx.externalId];
    const event: Dict = {
      event_name: name,
      event_time: eventTime,
      event_id: eventId,
      event_source_url: url,
      action_source: 'website',
      user_data: userData,
    };
    const custom = cleanCustom(body.custom);
    if (Object.keys(custom).length) event.custom_data = custom;

    const [logged, meta] = await Promise.all([
      name === 'WhatsAppClick' ? logClick(body, ctx) : Promise.resolve(false),
      sendToMeta(event, testCode),
    ]);
    return json({ ok: true, logged, meta: meta.ok ? 'sent' : meta.skipped ? 'off' : 'failed' }, 200, cors);
  }

  // ── 2. Conversions (admin) ──────────────────────────────────────────────────────
  // The signed-in admin: { by } for a valid login, { denied } when ADMIN_EMAILS leaves it out.
  async function adminLogin(req: Request): Promise<{ by?: string; denied?: boolean }> {
    const auth = req.headers.get('authorization') || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    if (!token || !supabaseUrl || !anonKey) return {};
    try {
      const res = await fetchImpl(`${supabaseUrl}/auth/v1/user`, { headers: { Authorization: `Bearer ${token}`, apikey: anonKey } });
      if (!res.ok) return {};
      const user = obj(await res.json().catch(() => null));
      if (!user.id) return {};
      const email = str(user.email, 200).toLowerCase();
      if (admins.length && !admins.includes(email)) return { denied: true };
      return { by: email || String(user.id) };
    } catch {
      return {};
    }
  }

  async function getRow(ref: string): Promise<Dict | null> {
    const res = await fetchImpl(`${supabaseUrl}/rest/v1/ad_enquiries?ref=eq.${ref}&select=*`, { headers: dbHeaders() });
    if (!res.ok) throw new Error(`read failed: ${res.status}`);
    const rows = await res.json();
    return Array.isArray(rows) && rows.length ? rows[0] : null;
  }

  async function updateRow(ref: string, patch: Dict): Promise<Dict> {
    const res = await fetchImpl(`${supabaseUrl}/rest/v1/ad_enquiries?ref=eq.${ref}`, {
      method: 'PATCH',
      headers: { ...dbHeaders(), Prefer: 'return=representation' },
      body: JSON.stringify(patch),
    });
    if (!res.ok) throw new Error(`update failed: ${res.status} ${await res.text().catch(() => '')}`);
    const rows = await res.json();
    return Array.isArray(rows) && rows.length ? rows[0] : {};
  }

  function conversionEvent(row: Dict, name: string, eventId: string, custom: Dict, phoneHash: string): Dict {
    const userData: Dict = {};
    if (row.client_ip) userData.client_ip_address = row.client_ip;
    if (row.user_agent) userData.client_user_agent = row.user_agent;
    if (row.fbp) userData.fbp = row.fbp;
    if (row.fbc) userData.fbc = row.fbc;
    if (row.external_id) userData.external_id = [row.external_id];
    if (phoneHash) userData.ph = [phoneHash];
    // A website event needs the page and the browser; without them, label it a chat one.
    const source = conversionSource === 'website' && !(row.page_url && row.user_agent) ? 'chat' : conversionSource;
    const event: Dict = {
      event_name: name,
      event_time: Math.floor(Date.now() / 1000),
      event_id: eventId,
      action_source: source,
      user_data: userData,
      custom_data: custom,
    };
    if (row.page_url) event.event_source_url = row.page_url;
    return event;
  }

  async function sendLead(row: Dict, phoneHash: string, testCode: string): Promise<Dict> {
    const event = conversionEvent(row, 'Lead', `lead.${row.ref}`, {
      content_name: row.package || 'general',
      content_category: 'Video content packages',
      lead_source: 'whatsapp',
    }, phoneHash);
    const [meta, ga4] = await Promise.all([
      sendToMeta(event, testCode),
      sendToGa4(row, 'generate_lead', { currency: 'MYR', value: 0, lead_source: 'whatsapp', enquiry_ref: row.ref, package: row.package || 'general' }),
    ]);
    return { meta, ga4, at: new Date().toISOString() };
  }

  async function sendPurchase(row: Dict, value: number, phoneHash: string, testCode: string): Promise<Dict> {
    const pkg = row.package || 'general';
    const event = conversionEvent(row, 'Purchase', `purchase.${row.ref}`, {
      currency: 'MYR',
      value,
      content_name: pkg,
      content_type: 'product',
      order_id: row.ref,
    }, phoneHash);
    const [meta, ga4] = await Promise.all([
      sendToMeta(event, testCode),
      sendToGa4(row, 'purchase', {
        transaction_id: row.ref,
        currency: 'MYR',
        value,
        items: [{ item_id: pkg, item_name: pkg, price: value, quantity: 1 }],
      }),
    ]);
    return { meta, ga4, at: new Date().toISOString() };
  }

  async function conversion(req: Request, body: Dict, cors: Record<string, string>): Promise<Response> {
    const login = await adminLogin(req);
    if (login.denied) return json({ error: 'This login may not mark leads or payments (it is not in ADMIN_EMAILS).' }, 403, cors);
    const by = login.by;
    if (!by) return json({ error: 'Please sign in to the admin again.' }, 401, cors);
    if (!supabaseUrl || !serviceKey) return json({ error: 'The function has no database access.' }, 500, cors);
    const action = str(body.action, 20);
    const ref = str(body.ref, 10).toUpperCase();
    if (!REF_RE.test(ref)) return json({ error: 'A reference is 6 letters and digits, like 7KQ2XM.' }, 400, cors);
    const bodyTest = str(body.test_code, 30);
    const testCode = TEST_CODE_RE.test(bodyTest) ? bodyTest : envTestCode;

    try {
      const row = await getRow(ref);
      if (!row) return json({ error: `No WhatsApp tap with the reference ${ref}.` }, 404, cors);
      const log = obj(row.send_log);
      const phone = normalisePhone(str(body.phone, 40));
      const phoneHash = phone ? await sha256(phone) : row.phone_hash || '';
      const now = new Date().toISOString();

      if (action === 'lead') {
        if (row.lead_at) {
          const patch: Dict = {};
          if (phone && !row.phone_hash) patch.phone_hash = phoneHash;
          if (row.status === 'not_lead') patch.status = row.purchased_at ? 'customer' : 'lead';
          const updated = Object.keys(patch).length ? await updateRow(ref, patch) : row;
          return json({ row: updated, note: 'Already a verified lead: Meta has had it.' }, 200, cors);
        }
        const sent = await sendLead(row, phoneHash, testCode);
        const updated = await updateRow(ref, {
          status: row.purchased_at ? 'customer' : 'lead',
          lead_at: now,
          lead_by: by,
          phone_hash: phoneHash || null,
          send_log: { ...log, lead: sent },
          updated_at: now,
        });
        return json({ row: updated, sent }, 200, cors);
      }

      if (action === 'purchase') {
        const value = Math.round(Number(body.value) * 100) / 100;
        if (!Number.isFinite(value) || value <= 0 || value > 10000000) {
          return json({ error: 'Enter the amount paid in RM, e.g. 1799.' }, 400, cors);
        }
        if (row.purchased_at) {
          const updated = await updateRow(ref, { purchase_value: value, updated_at: now });
          return json({ row: updated, note: 'Already marked paid: the amount is updated here; Meta keeps the first one.' }, 200, cors);
        }
        const patch: Dict = {
          status: 'customer',
          purchased_at: now,
          purchase_value: value,
          purchase_by: by,
          phone_hash: phoneHash || null,
          updated_at: now,
        };
        const newLog: Dict = { ...log };
        // Paid without being marked as a lead first: they were one, so send that too.
        if (!row.lead_at) {
          newLog.lead = await sendLead(row, phoneHash, testCode);
          patch.lead_at = now;
          patch.lead_by = by;
        }
        newLog.purchase = await sendPurchase(row, value, phoneHash, testCode);
        patch.send_log = newLog;
        const updated = await updateRow(ref, patch);
        return json({ row: updated, sent: newLog.purchase }, 200, cors);
      }

      if (action === 'not_lead') {
        if (row.purchased_at) return json({ error: 'This one is marked paid.' }, 409, cors);
        const updated = await updateRow(ref, { status: 'not_lead', updated_at: now });
        return json({ row: updated, note: row.lead_at ? 'Marked not a lead here; the Lead already sent to Meta stays there.' : undefined }, 200, cors);
      }

      if (action === 'reopen') {
        if (row.status !== 'not_lead') return json({ row }, 200, cors);
        const updated = await updateRow(ref, { status: row.lead_at ? 'lead' : 'clicked', updated_at: now });
        return json({ row: updated }, 200, cors);
      }

      if (action === 'note') {
        const updated = await updateRow(ref, { note: str(body.note, 500) || null, updated_at: now });
        return json({ row: updated }, 200, cors);
      }

      return json({ error: 'unknown action' }, 400, cors);
    } catch (e) {
      console.error('conversion failed', String(e));
      return json({ error: 'Something went wrong; please try again.' }, 500, cors);
    }
  }

  return async function handle(req: Request): Promise<Response> {
    const origin = (req.headers.get('origin') || '').replace(/\/+$/, '');
    const allowed = origins.includes(origin);
    const cors: Record<string, string> = allowed ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : { Vary: 'Origin' };

    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: allowed ? 204 : 403,
        headers: {
          ...cors,
          'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
          'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
          'Access-Control-Max-Age': '86400',
        },
      });
    }
    // Setup check (no secrets, only whether each part is set).
    if (req.method === 'GET') {
      return json({ ok: true, meta: metaReady, test_mode: Boolean(envTestCode), ga4: Boolean(ga4Secret), log: Boolean(supabaseUrl && serviceKey) }, 200, cors);
    }
    if (req.method !== 'POST') return json({ error: 'method' }, 405, cors);

    const raw = await req.text();
    if (raw.length > 16000) return json({ error: 'too large' }, 413, cors);
    let body: Dict;
    try {
      body = obj(JSON.parse(raw));
    } catch {
      return json({ error: 'bad request' }, 400, cors);
    }
    if (body.kind === 'conversion') return conversion(req, body, cors);
    // Browser events only from the website itself.
    if (!allowed) return json({ error: 'origin' }, 403, cors);
    return browserEvent(req, body, cors);
  };
}

// Deno (Supabase) serves it; tests import createHandler instead.
// deno-lint-ignore no-explicit-any
const deno = (globalThis as any).Deno;
if (deno && typeof deno.serve === 'function') deno.serve(createHandler(deno.env));
