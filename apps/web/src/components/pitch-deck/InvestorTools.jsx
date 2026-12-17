import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, ChevronDown, ClipboardList, Copy, Printer, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { openNotesWindow } from '@/components/sales-kit/notes.jsx';
import { FIGURES, FOUNDER_FACTS, FUND_PLANS, MILESTONES, USE_OF_FUNDS } from '@/data/pitchDeck.js';

// The presenter's own controls in the investor deck, under the agenda: the notes window,
// a personal link for one investor, and the PDF. A personal link carries the investor's
// name (?for=Name: on the cover and in their WhatsApp message) and can leave out the
// figures still to come (?figures=hide). The name stays in the browser: Google
// Analytics is off on this page (index.html) and the deck loads no ad tags.

const NAME = 'for';
const FIGURES_PARAM = 'figures';
const NOTES_PARAM = 'notes';

// A name as it may appear on the cover: printable characters, single spaces, 60 at most.
export function cleanName(raw) {
  return String(raw || '')
    // eslint-disable-next-line no-control-regex -- control characters are what it removes
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
}

export function readInvestor(search) {
  const p = new URLSearchParams(search || '');
  return { name: cleanName(p.get(NAME)), hideFigures: p.get(FIGURES_PARAM) === 'hide' };
}

// The address for an investor: their name and the figures setting, nothing else of ours
// (never the notes switch).
export function investorSearch(search, { name, hideFigures }) {
  const p = new URLSearchParams(search || '');
  p.delete(NOTES_PARAM);
  const n = cleanName(name);
  if (n) p.set(NAME, n);
  else p.delete(NAME);
  if (hideFigures) p.set(FIGURES_PARAM, 'hide');
  else p.delete(FIGURES_PARAM);
  const s = p.toString();
  return s ? `?${s}` : '';
}

export function useInvestor() {
  const { search } = useLocation();
  return useMemo(() => readInvestor(search), [search]);
}

// How many figures the founder still has to send (src/data/pitchDeck.js).
export function missingCount() {
  const empty = (v) => v === null || v === undefined || v === '';
  let n = 0;
  for (const [key, v] of Object.entries(FIGURES)) {
    if (key === 'netProfitYear') continue; // goes with netProfit
    if (key === 'revenue') n += v.filter((y) => empty(y.value)).length;
    else if (empty(v)) n += 1;
  }
  for (const plan of FUND_PLANS) n += [...USE_OF_FUNDS.map((u) => plan[u.id]), plan.buys].filter(empty).length;
  n += MILESTONES.filter((m) => 'target' in m && empty(m.target)).length;
  n += FOUNDER_FACTS.filter((f) => empty(f.value)).length;
  return n;
}

// Print the deck (Save as PDF): images that load lazily load first, then the browser's
// print dialog. The page's print styles (PitchStyles.jsx) make one slide a page.
export async function printDeck() {
  const imgs = Array.from(document.querySelectorAll('.pd-root img'));
  imgs.forEach((img) => {
    if (img.loading === 'lazy') img.loading = 'eager';
  });
  const pending = imgs.filter((img) => !img.complete);
  if (pending.length) {
    await Promise.race([
      Promise.all(
        pending.map(
          (img) =>
            new Promise((res) => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
            }),
        ),
      ),
      new Promise((res) => setTimeout(res, 5000)),
    ]);
  }
  window.print();
}

const field =
  'h-11 w-full rounded-xl border border-white/10 bg-white/[0.05] px-3 text-sm text-white placeholder:text-white/55 focus:outline-none focus:ring-2 focus:ring-teal-300/50';
const smallBtn =
  'inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40';
const toolBtn =
  'flex w-full cursor-pointer items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-left transition-colors hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40';

function PreparePanel({ onDone }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => readInvestor(search));
  const [copied, setCopied] = useState(false);
  const missing = missingCount();

  const nextSearch = investorSearch(search, form);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const link = `${origin}${pathname}${nextSearch}`;

  const apply = () => {
    navigate({ pathname, search: nextSearch, hash: typeof window !== 'undefined' ? window.location.hash : '' }, { replace: true });
    if (onDone) onDone();
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // the field below can be copied by hand
    }
  };

  return (
    <form
      className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5"
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
    >
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-white/80">Investor&rsquo;s name</span>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          maxLength={60}
          placeholder="e.g. Encik Ahmad"
          autoComplete="off"
          className={field}
        />
      </label>
      {missing > 0 && (
        <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-white/80">
          <input
            type="checkbox"
            checked={form.hideFigures}
            onChange={(e) => setForm((f) => ({ ...f, hideFigures: e.target.checked }))}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-teal-400"
          />
          <span>
            Hide the figures still to come
            <span className="block text-xs leading-relaxed text-white/60">
              {missing} {missing === 1 ? 'figure is' : 'figures are'} not in the deck yet. Ticked, the investor sees no empty spaces: those tiles and lines are left out.
            </span>
          </span>
        </label>
      )}
      <p className="mt-3 text-xs leading-relaxed text-white/60">
        The cover greets them by name and their WhatsApp message carries it. The deck is not on Google or linked from the website, but anyone who has the link can open it.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="submit" className={cn(smallBtn, 'bg-white text-slate-950 hover:bg-white/90')}>
          <Sparkles className="h-4 w-4" />
          Use it now
        </button>
        <button type="button" onClick={copy} className={cn(smallBtn, 'border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]')}>
          {copied ? <Check className="h-4 w-4 text-teal-300" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy the link'}
        </button>
        {(form.name || form.hideFigures) && (
          <button type="button" onClick={() => setForm({ name: '', hideFigures: false })} className={cn(smallBtn, 'text-white/60 hover:text-white')}>
            Clear
          </button>
        )}
      </div>
      <label className="mt-3 block text-xs text-white/60">
        <span className="sr-only">The investor&rsquo;s link</span>
        <input type="text" readOnly value={link} onFocus={(e) => e.target.select()} className="h-9 w-full rounded-lg border border-white/10 bg-black/30 px-3 font-mono text-[11px] text-white/60" />
      </label>
    </form>
  );
}

export default function InvestorTools({ onDone }) {
  const { pathname, search } = useLocation();
  const investor = useInvestor();
  const [open, setOpen] = useState(() => Boolean(investor.name || investor.hideFigures));

  const toPdf = () => {
    if (onDone) onDone();
    // Once the agenda has closed.
    setTimeout(() => printDeck(), 200);
  };

  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300/90">For the presenter</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <button type="button" onClick={() => openNotesWindow(pathname, search, 'brandkraf-pitch-notes')} className={toolBtn}>
          <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
          <span className="min-w-0">
            <span className="block font-semibold text-white">Presenter notes</span>
            <span className="block text-xs leading-relaxed text-white/60">What to say on each slide and the questions to expect, in a window that follows the deck.</span>
          </span>
        </button>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className={toolBtn}>
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-purple-300" />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-white">Prepare for an investor</span>
            <span className="block text-xs leading-relaxed text-white/60">
              {investor.name ? `Prepared for ${investor.name}.` : 'A personal link: their name on the cover and in their message.'}
            </span>
          </span>
          <ChevronDown className={cn('mt-0.5 h-4 w-4 shrink-0 text-white/60 transition-transform', open && 'rotate-180')} />
        </button>
        <button type="button" onClick={toPdf} className={toolBtn}>
          <Printer className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <span className="min-w-0">
            <span className="block font-semibold text-white">Save as PDF</span>
            <span className="block text-xs leading-relaxed text-white/60">One slide a page, numbered, to attach to an email. Best from Chrome or Edge on a laptop.</span>
          </span>
        </button>
      </div>
      {open && <PreparePanel onDone={onDone} />}
    </div>
  );
}
