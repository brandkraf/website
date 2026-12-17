import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, HelpCircle, Lightbulb, ListChecks, MessageCircleQuestion, Mic, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { SLIDES } from '@/data/salesKit.js';
import { BEFORE_YOU_START, SALES_NOTES } from '@/data/salesKitNotes.js';
import { prepSummary, readPrep } from '@/lib/salesKitPrep.js';

// The presenter notes: the sales kit opened with ?notes=1, in a window of its own
// (Agenda > Presenter notes), showing the script for the slide the presentation is on
// (src/data/salesKitNotes.js). The two windows talk over a BroadcastChannel: the
// presentation says which slide it is on, the notes window can send it next, back or
// a slide to go to. Same browser, same site: nothing leaves the computer.
// The investor deck (src/pages/PitchDeckPage.jsx) uses the same window with its own
// slides, notes and channel (NotesView's props); without props it is the sales kit's.

const CHANNEL = 'brandkraf-sales-kit';
const NOTES_PARAM = 'notes';

export const isNotesView = (search) => new URLSearchParams(search || '').get(NOTES_PARAM) === '1';

export function openNotesWindow(pathname, search, name = 'brandkraf-sales-kit-notes') {
  const p = new URLSearchParams(search || '');
  p.set(NOTES_PARAM, '1');
  window.open(`${pathname}?${p}`, name, 'popup=yes,width=560,height=820');
}

// The presentation's side. `channel`: the BroadcastChannel name its notes window uses.
export function usePresenterSync({ index, count, next, prev, goTo, channel: channelName = CHANNEL }) {
  const channel = useRef(null);
  const live = useRef({});
  live.current = { index, count, next, prev, goTo };

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return undefined;
    const ch = new BroadcastChannel(channelName);
    channel.current = ch;
    const say = () => ch.postMessage({ type: 'slide', index: live.current.index, count: live.current.count });
    ch.onmessage = (e) => {
      const m = e.data || {};
      if (m.type === 'hello') say();
      else if (m.type === 'next') live.current.next();
      else if (m.type === 'prev') live.current.prev();
      else if (m.type === 'go' && Number.isInteger(m.index)) live.current.goTo(m.index, { instant: true });
    };
    return () => {
      ch.close();
      channel.current = null;
    };
  }, [channelName]);

  useEffect(() => {
    if (channel.current) channel.current.postMessage({ type: 'slide', index, count });
  }, [index, count]);
}

const pad = (n) => String(n).padStart(2, '0');
const clock = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
};

const navBtn =
  'inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 text-sm font-bold text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 disabled:cursor-default disabled:opacity-30';

function Lines({ icon: Icon, label, lines, tone }) {
  if (!lines || !lines.length) return null;
  return (
    <section className="mt-5">
      <h2 className={cn('flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]', tone)}>
        <Icon className="h-4 w-4" /> {label}
      </h2>
      <ul className="mt-2 space-y-2.5">
        {lines.map((l) => (
          <li key={l} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-[17px] leading-snug text-white">
            {l}
          </li>
        ))}
      </ul>
    </section>
  );
}

// Props (all optional; without them, the sales kit's): `slides` [{ id, title }] in
// order, `notes` keyed by slide id ({ say, ask, tip, qa }: say/ask/tip as { en, ms },
// qa as [{ q, a }]), `before` the checklist on the first slide ({ en, ms }), `channel`,
// `summary` lines under the header, `title` for the window, `waitingText`.
export function NotesView({ slides: slidesProp, notes = SALES_NOTES, before = BEFORE_YOU_START, channel: channelName = CHANNEL, summary: summaryProp, title, waitingText }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { search } = useLocation();
  const SLIDES_LIST = slidesProp || SLIDES.map((s) => ({ id: s.id, title: T(s.en, s.ms) }));
  const [slide, setSlide] = useState({ index: null, count: SLIDES_LIST.length });
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const channel = useRef(null);
  const heard = useRef(false);

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#07070c';
    return () => {
      document.body.style.backgroundColor = prevBg;
    };
  }, []);

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return undefined;
    const ch = new BroadcastChannel(channelName);
    channel.current = ch;
    ch.onmessage = (e) => {
      const m = e.data || {};
      if (m.type === 'slide' && Number.isInteger(m.index)) {
        heard.current = true;
        setSlide({ index: m.index, count: m.count || SLIDES_LIST.length });
      }
    };
    ch.postMessage({ type: 'hello' });
    // Until the presentation answers (it may still be opening), ask again now and then.
    const again = setInterval(() => {
      if (!heard.current) ch.postMessage({ type: 'hello' });
    }, 1500);
    return () => {
      clearInterval(again);
      ch.close();
      channel.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the slide count only seeds the first message
  }, [channelName]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const send = (m) => channel.current && channel.current.postMessage(m);

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tag = (e.target && e.target.tagName) || '';
      if (e.key === ' ' && (tag === 'BUTTON' || tag === 'A')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        send({ type: 'next' });
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        send({ type: 'prev' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const waiting = slide.index == null;
  const i = waiting ? 0 : Math.min(slide.index, SLIDES_LIST.length - 1);
  const current = SLIDES_LIST[i];
  const after = SLIDES_LIST[i + 1];
  const note = notes[current.id] || {};
  const pick = (x) => (x ? x[lang] || x.en : null);
  const summary = summaryProp || prepSummary(readPrep(search), lang);

  return (
    <div className="min-h-screen bg-[#07070c] px-4 pb-10 pt-4 text-white antialiased sm:px-6">
      <Helmet defer={false}>
        <title>{title || T('Presenter notes | BrandKraf sales kit', 'Nota pembentang | Sales kit BrandKraf')}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300/90">{T('Presenter notes', 'Nota pembentang')}</p>
        <p className="flex items-center gap-2 text-sm tabular-nums text-white/60">
          <span>{clock(now - startedAt)}</span>
          <button
            type="button"
            onClick={() => setStartedAt(Date.now())}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40"
            aria-label={T('Restart the timer', 'Mula semula pemasa')}
            title={T('Restart the timer', 'Mula semula pemasa')}
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </p>
      </header>

      {summary.length > 0 && <p className="mt-3 text-sm text-purple-200/90">{summary.join(' · ')}</p>}

      {waiting && (
        <p className="mt-4 rounded-2xl border border-dashed border-white/15 px-4 py-3 text-sm leading-relaxed text-white/60">
          {waitingText ||
            T(
              'Waiting for the presentation. Open the sales kit in another window of this browser: these notes then follow it on their own.',
              'Menunggu presentation. Buka sales kit dalam tetingkap lain pada browser yang sama: nota ini akan ikut sendiri.',
            )}
        </p>
      )}

      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-3xl font-extrabold tabular-nums tracking-tight text-white">{pad(i + 1)}</span>
        <span className="text-sm tabular-nums text-white/40">/ {pad(SLIDES_LIST.length)}</span>
        <h1 className="text-2xl font-extrabold tracking-tight text-white">{current.title}</h1>
      </div>

      {i === 0 && before && <Lines icon={ListChecks} label={T('Before you start', 'Sebelum mula')} lines={before[lang] || before.en} tone="text-white/60" />}
      <Lines icon={Mic} label={T('Say', 'Cakap')} lines={pick(note.say)} tone="text-white/60" />
      <Lines icon={HelpCircle} label={T('Ask', 'Tanya')} lines={pick(note.ask)} tone="text-teal-300" />
      {note.qa && note.qa.length > 0 && (
        <section className="mt-5">
          <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-purple-200">
            <MessageCircleQuestion className="h-4 w-4" /> {T('If they ask', 'Kalau mereka tanya')}
          </h2>
          <ul className="mt-2 space-y-2.5">
            {note.qa.map((x) => (
              <li key={x.q} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                <p className="text-[15px] font-bold leading-snug text-white">{x.q}</p>
                <p className="mt-1 text-[15px] leading-snug text-white/75">{x.a}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {note.tip && (
        <section className="mt-5 rounded-2xl border border-purple-300/25 bg-purple-400/[0.08] px-4 py-3">
          <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-purple-200">
            <Lightbulb className="h-4 w-4" /> Tip
          </h2>
          <p className="mt-1.5 text-[15px] leading-relaxed text-white/85">{pick(note.tip)}</p>
        </section>
      )}

      <div className="sticky bottom-0 mt-6 border-t border-white/10 bg-[#07070c] pb-2 pt-3">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => send({ type: 'prev' })} disabled={waiting || i === 0} className={navBtn}>
            <ChevronLeft className="h-4 w-4" /> {T('Back', 'Kembali')}
          </button>
          <p className="min-w-0 flex-1 truncate text-center text-xs text-white/45">
            {after ? `${T('Next', 'Seterusnya')}: ${pad(i + 2)} · ${after.title}` : T('Last slide', 'Slaid terakhir')}
          </p>
          <button type="button" onClick={() => send({ type: 'next' })} disabled={waiting} className={navBtn}>
            {T('Next', 'Seterusnya')} <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <ol className="mt-3 flex flex-wrap gap-1.5" aria-label={T('Go to a slide', 'Pergi ke slaid')}>
          {SLIDES_LIST.map((s, k) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => send({ type: 'go', index: k })}
                disabled={waiting}
                aria-current={k === i && !waiting ? 'step' : undefined}
                title={s.title}
                className={cn(
                  'inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2 text-xs font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 disabled:cursor-default disabled:opacity-40',
                  k === i && !waiting ? 'bg-teal-300 text-slate-950' : 'bg-white/[0.06] text-white/70 hover:bg-white/[0.12]',
                )}
              >
                {pad(k + 1)}
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-[11px] text-white/35">{T('→ and ← here move the presentation too.', '→ dan ← di sini pun gerakkan presentation.')}</p>
      </div>
    </div>
  );
}
