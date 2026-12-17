import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { BadgeCheck, Ban, CircleCheck, CircleMinus, Download, FlaskConical, Loader2, RotateCcw, Search, Trash2, TriangleAlert, Wallet } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog.jsx';

// Ad enquiries: every WhatsApp tap on the ads landing page, under the reference its
// message carries ("Ref: 7KQ2XM"), with the ad it came from. Staff mark a reference as
// a verified lead once the WhatsApp message has really arrived, and as paid once the
// customer has paid; the bk-signal function then sends Meta (and GA4) a Lead /
// Purchase. The report groups the period's enquiries by ad, and with the spend typed in
// from Ads Manager shows the cost per lead and per customer (customer acquisition cost).
// Setup and the daily routine: AD-TRACKING.md.

const FUNCTION = 'bk-signal';
const COLUMNS =
  'id,ref,status,clicks,first_click_at,last_click_at,page_url,language,placement,package,video_category,utm_source,utm_medium,utm_campaign,utm_content,utm_term,ad_id,lead_at,purchased_at,purchase_value,currency,note,send_log';
const RANGES = [
  { id: '7', label: '7 days', days: 7 },
  { id: '30', label: '30 days', days: 30 },
  { id: '90', label: '90 days', days: 90 },
  { id: 'all', label: 'All time', days: null },
];
const STATUS = {
  clicked: { label: 'Tapped', className: 'bg-gray-100 text-gray-700' },
  lead: { label: 'Verified lead', className: 'bg-teal-100 text-teal-800' },
  customer: { label: 'Customer', className: 'bg-purple-100 text-purple-800' },
  not_lead: { label: 'Not a lead', className: 'bg-amber-100 text-amber-800' },
};

const rm = (n) => `RM${Number(n || 0).toLocaleString('en-MY', { maximumFractionDigits: 2 })}`;
const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : '–');
const isLead = (r) => r.status === 'lead' || r.status === 'customer';
const asObject = (v) => (v && typeof v === 'object' ? v : {});

// What Meta answered when the Lead or Purchase was sent. bk-signal keeps each answer in
// send_log ({ meta, ga4, at }), so every row shows it for good, not only in the pop-up.
function metaAnswer(kind, entry, done) {
  const noun = kind === 'purchase' ? 'Purchase' : 'Lead';
  const m = entry && typeof entry === 'object' && entry.meta && typeof entry.meta === 'object' ? entry.meta : null;
  if (!m) return done ? { tone: 'muted', text: `${noun}: no record of sending to Meta` } : null;
  if (m.ok && m.received === 0) return { tone: 'warn', text: `${noun} sent, but Meta counted 0 events` };
  if (m.ok) return { tone: 'ok', text: `${noun} sent to Meta${m.test ? ' (test code)' : ''}` };
  if (m.skipped) return { tone: 'warn', text: `${noun} not sent: Meta was not connected` };
  if (m.error === 'unreachable') return { tone: 'bad', text: `${noun} not sent: Meta could not be reached` };
  return { tone: 'bad', text: `Meta refused the ${noun.toLowerCase()}`, reason: m.error || 'no reason given' };
}

function metaDetails(entry, at) {
  const m = asObject(entry && entry.meta);
  const g = entry && entry.ga4 && typeof entry.ga4 === 'object' ? entry.ga4 : null;
  const parts = [];
  if (at) parts.push(`Marked ${format(at, 'd MMM yyyy, HH:mm')}.`);
  if (m.ok) parts.push(`Meta accepted it (events received: ${m.received ?? 'not given'}).`);
  else if (m.skipped) parts.push(`Not sent: ${m.skipped}.`);
  else if (m.error) parts.push(`Meta's answer: ${m.error}${m.status ? ` (HTTP ${m.status})` : ''}.`);
  if (m.trace) parts.push(`Meta reference: ${m.trace}.`);
  if (g) parts.push(g.ok ? 'GA4: sent.' : g.skipped ? `GA4: not sent (${g.skipped}).` : `GA4: failed (${g.error || `HTTP ${g.status}`}).`);
  return parts.join(' ');
}

const MARK_TONES = {
  ok: { Icon: CircleCheck, className: 'text-teal-700' },
  warn: { Icon: TriangleAlert, className: 'text-amber-700' },
  bad: { Icon: TriangleAlert, className: 'text-red-700' },
  muted: { Icon: CircleMinus, className: 'text-gray-500' },
};

function MetaMark({ kind, entry, done }) {
  const answer = metaAnswer(kind, entry, done);
  if (!answer) return null;
  const { Icon, className } = MARK_TONES[answer.tone];
  const when = entry && entry.at ? new Date(entry.at) : null;
  const at = when && !Number.isNaN(when.getTime()) ? when : null;
  return (
    <div className={`mt-1 flex min-w-[11rem] max-w-[15rem] items-start gap-1 text-xs ${className}`} title={metaDetails(entry, at) || undefined}>
      <Icon className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        <span className="font-medium">{answer.text}</span>
        {at && <span className="text-gray-400"> · {format(at, 'd MMM, HH:mm')}</span>}
        {answer.reason && <span className="mt-0.5 block break-words text-gray-600">{answer.reason}</span>}
      </span>
    </div>
  );
}

function readStore(storage, key) {
  try {
    return window[storage].getItem(key) || '';
  } catch {
    return '';
  }
}

function writeStore(storage, key, value) {
  try {
    if (value) window[storage].setItem(key, value);
    else window[storage].removeItem(key);
  } catch {
    // ignore
  }
}

async function callFunction(body) {
  const { data, error } = await supabase.functions.invoke(FUNCTION, { body: { kind: 'conversion', ...body } });
  if (error) {
    let message = error.message || 'Request failed';
    try {
      const j = await error.context.json();
      if (j && j.error) message = j.error;
    } catch {
      // keep the generic message
    }
    throw new Error(message);
  }
  return data;
}

function adKey(r) {
  return [r.utm_source || '', r.utm_campaign || '', r.utm_content || ''].join('|');
}

function SpendInput({ storageKey, value, onChange }) {
  return (
    <Input
      inputMode="decimal"
      placeholder="0"
      value={value}
      onChange={(e) => {
        const v = e.target.value.replace(/[^\d.]/g, '');
        writeStore('localStorage', storageKey, v);
        onChange(v);
      }}
      className="h-8 w-24 bg-white text-right text-gray-900"
      aria-label="Ad spend in RM"
    />
  );
}

function AdminAdEnquiriesPage() {
  const [range, setRange] = useState('30');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [health, setHealth] = useState(null);
  const [testCode, setTestCode] = useState(() => readStore('sessionStorage', 'bk_admin_meta_test'));
  const [spend, setSpend] = useState({});
  const [dialog, setDialog] = useState(null); // { kind: 'lead' | 'purchase', row }
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = RANGES.find((x) => x.id === range);
      let q = supabase.from('ad_enquiries').select(COLUMNS).order('first_click_at', { ascending: false }).limit(5000);
      if (r && r.days) q = q.gte('first_click_at', new Date(Date.now() - r.days * 86400000).toISOString());
      const { data, error } = await q;
      if (error) throw error;
      setRows(data || []);
    } catch (e) {
      console.error('Failed to load ad enquiries:', e);
      toast.error('Could not load the ad enquiries. Has supabase/ad-tracking.sql been run?');
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    load();
  }, [load]);

  // Is the function deployed, and is Meta set up?
  useEffect(() => {
    let alive = true;
    supabase.functions
      .invoke(FUNCTION, { method: 'GET' })
      .then(({ data, error }) => alive && setHealth(error ? { down: true } : data))
      .catch(() => alive && setHealth({ down: true }));
    return () => {
      alive = false;
    };
  }, []);

  // Spend per ad for this period, kept in this browser.
  const groups = useMemo(() => {
    const map = new Map();
    for (const r of rows) {
      const k = adKey(r);
      if (!map.has(k)) map.set(k, { key: k, source: r.utm_source, campaign: r.utm_campaign, ad: r.utm_content, taps: 0, leads: 0, customers: 0, revenue: 0 });
      const g = map.get(k);
      g.taps += 1;
      if (isLead(r)) g.leads += 1;
      if (r.status === 'customer') {
        g.customers += 1;
        g.revenue += Number(r.purchase_value || 0);
      }
    }
    return [...map.values()].sort((a, b) => b.customers - a.customers || b.leads - a.leads || b.taps - a.taps);
  }, [rows]);

  useEffect(() => {
    const next = {};
    for (const g of groups) next[g.key] = readStore('localStorage', `bk_ad_spend:${range}:${g.key}`);
    setSpend(next);
  }, [groups, range]);

  const totals = useMemo(() => {
    const t = { taps: 0, leads: 0, customers: 0, revenue: 0, spend: 0 };
    for (const g of groups) {
      t.taps += g.taps;
      t.leads += g.leads;
      t.customers += g.customers;
      t.revenue += g.revenue;
      t.spend += Number(spend[g.key] || 0);
    }
    return t;
  }, [groups, spend]);

  const visible = useMemo(() => {
    const q = query.trim().toUpperCase();
    return rows.filter((r) => (statusFilter === 'all' || r.status === statusFilter) && (!q || r.ref.includes(q) || (r.utm_content || '').toUpperCase().includes(q) || (r.utm_campaign || '').toUpperCase().includes(q)));
  }, [rows, query, statusFilter]);

  const replaceRow = (row) => setRows((list) => list.map((r) => (r.ref === row.ref ? { ...r, ...row } : r)));

  async function act(action, row, extra = {}) {
    setBusy(true);
    try {
      const out = await callFunction({ action, ref: row.ref, test_code: testCode || undefined, ...extra });
      if (out && out.row) replaceRow(out.row);
      const meta = out && out.sent && out.sent.meta;
      if (out && out.note) toast.info(out.note);
      else if (meta && meta.ok) toast.success(meta.test ? 'Done. Sent to Meta, and it shows in Test events.' : 'Done. Sent to Meta.');
      else if (meta && meta.skipped) toast.success('Saved. (Meta is not connected yet, so nothing was sent.)');
      else if (meta) toast.error(`Saved, but Meta refused it: ${meta.error || 'unknown error'}`);
      else toast.success('Saved.');
      setDialog(null);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  }

  // Test taps and spam can be removed from the log (what was sent to Meta stays there).
  async function remove(row) {
    if (!window.confirm(`Delete ${row.ref} from the log? Use this for test taps and spam.`)) return;
    setBusy(true);
    try {
      const { error } = await supabase.from('ad_enquiries').delete().eq('ref', row.ref);
      if (error) throw error;
      setRows((list) => list.filter((r) => r.ref !== row.ref));
      toast.success(`${row.ref} deleted.`);
    } catch (e) {
      toast.error(e.message || 'Could not delete it.');
    } finally {
      setBusy(false);
    }
  }

  function openDialog(kind, row) {
    setPhone('');
    setAmount(kind === 'purchase' && row.purchase_value ? String(row.purchase_value) : '');
    setDialog({ kind, row });
  }

  function exportCsv() {
    const head = ['Tapped', 'Ref', 'Status', 'Taps', 'Source', 'Medium', 'Campaign', 'Ad', 'Ad set', 'Package', 'Button', 'Language', 'Lead at', 'Paid at', 'Paid (RM)', 'Note'];
    const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = rows.map((r) =>
      [
        r.first_click_at && format(new Date(r.first_click_at), 'yyyy-MM-dd HH:mm'),
        r.ref,
        (STATUS[r.status] || {}).label || r.status,
        r.clicks,
        r.utm_source,
        r.utm_medium,
        r.utm_campaign,
        r.utm_content,
        r.utm_term,
        r.package,
        r.placement,
        r.language,
        r.lead_at && format(new Date(r.lead_at), 'yyyy-MM-dd HH:mm'),
        r.purchased_at && format(new Date(r.purchased_at), 'yyyy-MM-dd HH:mm'),
        r.purchase_value,
        r.note,
      ]
        .map(cell)
        .join(','),
    );
    const blob = new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ad_enquiries_${range}_${format(new Date(), 'yyyyMMdd_HHmm')}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const kpis = [
    { label: 'WhatsApp taps', value: totals.taps, hint: 'people who tapped (one per visitor)' },
    { label: 'Verified leads', value: totals.leads, hint: `${pct(totals.leads, totals.taps)} of taps` },
    { label: 'Customers', value: totals.customers, hint: `${pct(totals.customers, totals.leads)} of leads` },
    { label: 'Revenue', value: rm(totals.revenue), hint: 'from these enquiries' },
    { label: 'Cost per lead', value: totals.spend && totals.leads ? rm(totals.spend / totals.leads) : '–', hint: totals.spend ? `spend ${rm(totals.spend)}` : 'type the spend per ad below' },
    { label: 'Cost per customer (CAC)', value: totals.spend && totals.customers ? rm(totals.spend / totals.customers) : '–', hint: totals.spend && totals.revenue ? `return ${(totals.revenue / totals.spend).toFixed(1)}x spend` : 'spend ÷ customers' },
  ];

  return (
    <div className="mx-auto flex max-w-7xl flex-col" data-clarity-mask="true">
      <Helmet defer={false}>
        <title>Ad Enquiries - Admin Portal</title>
      </Helmet>

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Ad enquiries</h1>
          <p className="mt-1 text-muted-foreground">
            WhatsApp taps from the ads landing page. Each WhatsApp message ends with a reference such as <span className="font-mono font-semibold text-gray-800">Ref: 7KQ2XM</span>. When that message arrives, mark the reference as a <strong>verified lead</strong>; when the customer pays, mark it <strong>paid</strong>. A tap on its own is never counted as a lead.
          </p>
        </div>
        <Button onClick={exportCsv} variant="outline" className="shrink-0 gap-2" disabled={!rows.length}>
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Setup status */}
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="text-gray-600">
          {!health ? (
            <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Checking the connection…</span>
          ) : health.down ? (
            <span className="text-amber-700">The bk-signal function isn&apos;t deployed yet, so nothing can be sent to Meta (see AD-TRACKING.md).</span>
          ) : (
            <span>
              Meta Conversions API: <strong className={health.meta ? 'text-teal-700' : 'text-amber-700'}>{health.meta ? 'connected' : 'not set up'}</strong>
              {health.test_mode && <span className="text-amber-700"> (test mode: everything goes to Test events)</span>}
              {' · '}GA4 leads and sales: <strong className={health.ga4 ? 'text-teal-700' : 'text-gray-500'}>{health.ga4 ? 'on' : 'off'}</strong>
            </span>
          )}
        </div>
        <label className="flex items-center gap-2 text-gray-600">
          <FlaskConical className="h-4 w-4 text-gray-400" />
          <span className="whitespace-nowrap">Meta test code</span>
          <Input
            value={testCode}
            onChange={(e) => {
              const v = e.target.value.trim();
              setTestCode(v);
              writeStore('sessionStorage', 'bk_admin_meta_test', v);
            }}
            placeholder="TEST12345 (only while testing)"
            className="h-8 w-56 bg-white text-gray-900"
          />
        </label>
      </div>

      {/* Period */}
      <div className="mb-4 flex flex-wrap gap-2">
        {RANGES.map((r) => (
          <Button key={r.id} size="sm" variant={range === r.id ? 'default' : 'outline'} onClick={() => setRange(r.id)}>
            {r.label}
          </Button>
        ))}
      </div>

      {/* KPIs */}
      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs font-medium text-gray-500">{k.label}</p>
            <div className="mt-1 text-2xl font-bold text-gray-900">{loading ? <Skeleton className="h-7 w-16" /> : k.value}</div>
            <p className="mt-1 text-xs text-gray-400">{k.hint}</p>
          </div>
        ))}
      </div>

      {/* By ad */}
      <h2 className="mb-2 text-lg font-semibold text-gray-900">By ad</h2>
      <p className="mb-3 text-sm text-muted-foreground">Grouped by the ad's UTM tags (campaign and ad name). Type each ad's spend for the same dates from Ads Manager to get its cost per lead and per customer; it is kept in this browser only.</p>
      <div className="mb-10 overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <Table>
          <TableHeader className="bg-gray-50/80">
            <TableRow>
              <TableHead>Campaign / ad</TableHead>
              <TableHead className="text-right">Taps</TableHead>
              <TableHead className="text-right">Leads</TableHead>
              <TableHead className="text-right">Customers</TableHead>
              <TableHead className="text-right">Revenue</TableHead>
              <TableHead className="text-right">Spend (RM)</TableHead>
              <TableHead className="text-right">Per lead</TableHead>
              <TableHead className="text-right">CAC</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8}><Skeleton className="h-8 w-full" /></TableCell>
              </TableRow>
            ) : !groups.length ? (
              <TableRow>
                <TableCell colSpan={8} className="py-10 text-center text-gray-500">No WhatsApp taps in this period yet.</TableCell>
              </TableRow>
            ) : (
              groups.map((g) => {
                const s = Number(spend[g.key] || 0);
                return (
                  <TableRow key={g.key}>
                    <TableCell>
                      <div className="font-medium text-gray-900">{g.campaign || (g.source ? '(no campaign tag)' : 'No ad tags (direct, organic or untagged ad)')}</div>
                      <div className="text-xs text-gray-500">{[g.source, g.ad].filter(Boolean).join(' · ') || '–'}</div>
                    </TableCell>
                    <TableCell className="text-right">{g.taps}</TableCell>
                    <TableCell className="text-right">{g.leads}</TableCell>
                    <TableCell className="text-right">{g.customers}</TableCell>
                    <TableCell className="text-right">{g.revenue ? rm(g.revenue) : '–'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end">
                        <SpendInput storageKey={`bk_ad_spend:${range}:${g.key}`} value={spend[g.key] || ''} onChange={(v) => setSpend((m) => ({ ...m, [g.key]: v }))} />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{s && g.leads ? rm(s / g.leads) : '–'}</TableCell>
                    <TableCell className="text-right font-semibold">{s && g.customers ? rm(s / g.customers) : '–'}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Enquiries */}
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Enquiries</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a reference or ad" className="w-60 bg-white pl-9 text-gray-900" />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-900"
            aria-label="Filter by status"
          >
            <option value="all">All</option>
            {Object.entries(STATUS).map(([id, s]) => (
              <option key={id} value={id}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <Table>
          <TableHeader className="bg-gray-50/80">
            <TableRow>
              <TableHead>Tapped</TableHead>
              <TableHead>Ref</TableHead>
              <TableHead>Ad</TableHead>
              <TableHead>Package · button</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={6}><Skeleton className="h-8 w-full" /></TableCell>
                </TableRow>
              ))
            ) : !visible.length ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-gray-500">Nothing here.</TableCell>
              </TableRow>
            ) : (
              visible.map((r) => {
                const st = STATUS[r.status] || STATUS.clicked;
                const sentLog = asObject(r.send_log);
                return (
                  <TableRow key={r.ref} className="align-top">
                    <TableCell className="whitespace-nowrap text-sm text-gray-600">
                      {r.first_click_at ? format(new Date(r.first_click_at), 'd MMM, HH:mm') : '–'}
                      {r.clicks > 1 && <div className="text-xs text-gray-400">{r.clicks} taps, last {format(new Date(r.last_click_at), 'd MMM HH:mm')}</div>}
                    </TableCell>
                    <TableCell className="font-mono font-semibold text-gray-900">{r.ref}</TableCell>
                    <TableCell className="max-w-[260px] text-sm">
                      <div className="truncate text-gray-900" title={r.utm_campaign || ''}>{r.utm_campaign || (r.utm_source ? '(no campaign tag)' : 'No ad tags')}</div>
                      <div className="truncate text-xs text-gray-500" title={r.utm_content || ''}>{[r.utm_source, r.utm_content].filter(Boolean).join(' · ')}</div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {r.package || 'general'} · {r.placement || '–'}
                      {r.language && <span className="text-gray-400"> · {r.language.toUpperCase()}</span>}
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex rounded px-2 py-0.5 text-xs font-medium ${st.className}`}>{st.label}</span>
                      {r.purchase_value && <div className="mt-1 text-xs font-semibold text-gray-700">{rm(r.purchase_value)}</div>}
                      <MetaMark kind="lead" entry={sentLog.lead} done={r.lead_at} />
                      <MetaMark kind="purchase" entry={sentLog.purchase} done={r.purchased_at} />
                      {r.note && <div className="mt-1 max-w-[180px] text-xs text-gray-500">{r.note}</div>}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {r.status === 'clicked' && (
                          <Button size="sm" variant="outline" className="gap-1.5" disabled={busy} onClick={() => openDialog('lead', r)}>
                            <BadgeCheck className="h-4 w-4 text-teal-600" /> Verified lead
                          </Button>
                        )}
                        {r.status !== 'not_lead' && (
                          <Button size="sm" variant="outline" className="gap-1.5" disabled={busy} onClick={() => openDialog('purchase', r)}>
                            <Wallet className="h-4 w-4 text-purple-600" /> {r.status === 'customer' ? 'Edit amount' : 'Paid'}
                          </Button>
                        )}
                        {(r.status === 'clicked' || r.status === 'lead') && (
                          <Button size="sm" variant="ghost" className="gap-1.5 text-gray-500" disabled={busy} onClick={() => act('not_lead', r)} title="Spam, wrong number or not interested">
                            <Ban className="h-4 w-4" /> Not a lead
                          </Button>
                        )}
                        {r.status === 'not_lead' && (
                          <Button size="sm" variant="ghost" className="gap-1.5 text-gray-500" disabled={busy} onClick={() => act('reopen', r)}>
                            <RotateCcw className="h-4 w-4" /> Undo
                          </Button>
                        )}
                        <Button size="icon" variant="ghost" className="h-9 w-9 text-gray-400 hover:bg-red-50 hover:text-red-600" disabled={busy} onClick={() => remove(r)} title="Delete (test taps and spam)" aria-label={`Delete ${r.ref}`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        &ldquo;Lead sent to Meta&rdquo; under a status means Meta accepted the lead at the time shown. Whether Meta linked it to an ad shows in the Leads column in Ads Manager, usually within a few hours. A red or orange mark means Meta did not take it, and says why.
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        No reference in the message? The visitor may have deleted it: match it here by the time of the tap and the package, or leave it out of the ad figures.
      </p>

      <Dialog open={Boolean(dialog)} onOpenChange={(open) => !open && !busy && setDialog(null)}>
        <DialogContent className="bg-white text-gray-900 sm:max-w-md">
          {dialog && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (dialog.kind === 'purchase') act('purchase', dialog.row, { value: Number(amount.replace(/[^\d.]/g, '')), phone: phone || undefined });
                else act('lead', dialog.row, { phone: phone || undefined });
              }}
            >
              <DialogHeader>
                <DialogTitle>
                  {dialog.kind === 'purchase' ? (dialog.row.status === 'customer' ? 'Change the amount paid' : 'Mark as paid') : 'Mark as a verified lead'} · <span className="font-mono">{dialog.row.ref}</span>
                </DialogTitle>
                <DialogDescription>
                  {dialog.kind === 'purchase'
                    ? dialog.row.status === 'customer'
                      ? 'Corrects the amount here. Meta keeps the purchase it was first sent.'
                      : 'Only once the customer has actually paid. Meta gets a Purchase with this amount (and a Lead first, if it was not marked as one).'
                    : 'Only once their WhatsApp message with this reference has actually arrived. Meta gets a Lead.'}
                </DialogDescription>
              </DialogHeader>
              <div className="my-5 space-y-4">
                {dialog.kind === 'purchase' && (
                  <div className="space-y-1.5">
                    <Label htmlFor="bk-amount">Amount paid (RM)</Label>
                    <Input id="bk-amount" inputMode="decimal" required autoFocus value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1799" className="bg-white" />
                  </div>
                )}
                {dialog.row.status !== 'customer' && (
                  <div className="space-y-1.5">
                    <Label htmlFor="bk-phone">Their WhatsApp number (optional)</Label>
                    <Input id="bk-phone" inputMode="tel" autoFocus={dialog.kind === 'lead'} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="012-345 6789" className="bg-white" />
                    <p className="text-xs text-gray-500">Helps Meta match the enquiry to the ad. Sent and kept only in scrambled (hashed) form, never as the number.</p>
                  </div>
                )}
                {testCode && (
                  <p className="rounded-md bg-amber-50 p-2 text-xs text-amber-800">
                    Test code {testCode} is on, so this also shows in Meta&apos;s Test events. Meta still counts it like a real event, so test only once{dialog.kind === 'purchase' ? ', with a small amount such as 1' : ''}.
                  </p>
                )}
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" disabled={busy} onClick={() => setDialog(null)}>Cancel</Button>
                <Button type="submit" disabled={busy} className="gap-2">
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                  {dialog.kind === 'purchase' ? 'Save payment' : 'Confirm lead'}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AdminAdEnquiriesPage;
