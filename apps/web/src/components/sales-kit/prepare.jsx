import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, ChevronDown, ClipboardList, Copy, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { CATEGORY_OPTIONS, PACKAGE_OPTIONS, isPrepared, prepSearch, readPrep } from '@/lib/salesKitPrep.js';
import { openNotesWindow } from './notes.jsx';

// The presenter's own controls, under the agenda (the client never needs them): the
// notes window, and preparing the presentation for one client. The preparation goes in
// the address (src/lib/salesKitPrep.js), so "use it now" changes this presentation and
// "copy the link" makes one to open in the meeting or to send afterwards.

export function usePrep() {
  const { search } = useLocation();
  return useMemo(() => readPrep(search), [search]);
}

const field =
  'h-11 w-full rounded-xl border border-white/10 bg-white/[0.05] px-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-teal-300/50';
const smallBtn =
  'inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40';
const toolBtn =
  'flex w-full cursor-pointer items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-left transition-colors hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40';

export function PreparePanel({ onDone }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => readPrep(search));
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const nextSearch = prepSearch(search, form);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const link = `${origin}${pathname}${nextSearch}`;

  const apply = () => {
    navigate({ pathname, search: nextSearch }, { replace: true });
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
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-white/80">{T("Client's brand", 'Brand client')}</span>
          <input type="text" value={form.client} onChange={set('client')} maxLength={60} placeholder={T('e.g. Kagumi', 'cth. Kagumi')} className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-white/80">{T('Your name', 'Nama anda')}</span>
          <input type="text" value={form.rep} onChange={set('rep')} maxLength={60} placeholder={T('e.g. Aiman', 'cth. Aiman')} className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-white/80">{T('Show these videos first', 'Tunjuk video ini dulu')}</span>
          <select value={form.cat} onChange={set('cat')} className={cn(field, 'appearance-none bg-[#0b0b13]')}>
            <option value="">{T('Usual order', 'Susunan biasa')}</option>
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c.id} value={c.id}>
                {lang === 'ms' ? c.ms : c.en}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-white/80">{T('Package to recommend', 'Pakej yang dicadangkan')}</span>
          <select value={form.pkg} onChange={set('pkg')} className={cn(field, 'appearance-none bg-[#0b0b13]')}>
            <option value="">{T('No single recommendation', 'Tiada cadangan khusus')}</option>
            {PACKAGE_OPTIONS.map((k) => (
              <option key={k.id} value={k.id}>
                {k.name[lang] || k.name.en}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-white/45">
        {T(
          'The cover greets the client, the portfolio opens on their videos, the packages slide names your recommendation, and their WhatsApp message (and the QR code) carries their brand and your name.',
          'Muka depan menyapa client, portfolio terus buka video mereka, slaid pakej sebut cadangan anda, dan mesej WhatsApp mereka (dan kod QR) bawa nama brand mereka dan nama anda.',
        )}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="submit" className={cn(smallBtn, 'bg-white text-slate-950 hover:bg-white/90')}>
          <Sparkles className="h-4 w-4" />
          {T('Use it now', 'Guna sekarang')}
        </button>
        <button type="button" onClick={copy} className={cn(smallBtn, 'border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]')}>
          {copied ? <Check className="h-4 w-4 text-teal-300" /> : <Copy className="h-4 w-4" />}
          {copied ? T('Copied', 'Disalin') : T('Copy the link', 'Salin link')}
        </button>
        {isPrepared(form) && (
          <button type="button" onClick={() => setForm({ client: '', cat: '', pkg: '', rep: '' })} className={cn(smallBtn, 'text-white/60 hover:text-white')}>
            {T('Clear', 'Kosongkan')}
          </button>
        )}
      </div>
      <label className="mt-3 block text-xs text-white/45">
        <span className="sr-only">{T('The prepared link', 'Link yang disediakan')}</span>
        <input type="text" readOnly value={link} onFocus={(e) => e.target.select()} className="h-9 w-full rounded-lg border border-white/10 bg-black/30 px-3 font-mono text-[11px] text-white/60" />
      </label>
    </form>
  );
}

export function PresenterTools({ onDone }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { pathname, search } = useLocation();
  const prep = usePrep();
  const [open, setOpen] = useState(() => isPrepared(prep));

  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300/90">{T('For the presenter', 'Untuk pembentang')}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <button type="button" onClick={() => openNotesWindow(pathname, search)} className={toolBtn}>
          <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
          <span className="min-w-0">
            <span className="block font-semibold text-white">{T('Presenter notes', 'Nota pembentang')}</span>
            <span className="block text-xs leading-relaxed text-white/50">
              {T('What to say and ask on each slide, in a window of its own that follows the presentation.', 'Apa nak cakap dan tanya pada setiap slaid, dalam tetingkap sendiri yang ikut presentation.')}
            </span>
          </span>
        </button>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className={toolBtn}>
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-purple-300" />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-white">{T('Prepare for a client', 'Sediakan untuk client')}</span>
            <span className="block text-xs leading-relaxed text-white/50">
              {prep.client
                ? T(`Prepared for ${prep.client}.`, `Disediakan untuk ${prep.client}.`)
                : T('Their name on the cover, their videos first, your recommendation.', 'Nama mereka di muka depan, video mereka dulu, cadangan anda.')}
            </span>
          </span>
          <ChevronDown className={cn('mt-0.5 h-4 w-4 shrink-0 text-white/50 transition-transform', open && 'rotate-180')} />
        </button>
      </div>
      {open && <PreparePanel onDone={onDone} />}
    </div>
  );
}
