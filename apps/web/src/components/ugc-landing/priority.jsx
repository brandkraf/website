import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PRIORITY_WINDOW } from '@/data/ugcLanding.js';

// The ads page's priority window (see PRIORITY_WINDOW in src/data/ugcLanding.js): a
// countdown that starts the first time a visitor sees it, is kept on their device and
// never starts again. While it runs, every WhatsApp message from the page asks for the
// priority slot, so sales can see who to put first.
//
// Honesty rules, the reason this is not a plain looping timer: the end time is stored
// once and only read after that (a reload or a visit next week shows the same end),
// the countdown disappears for good when it reaches zero, and a browser that can't
// store it gets no countdown at all, since it would restart on every visit there.

const KEY = 'bk-priority-until';
const WINDOW_MS = PRIORITY_WINDOW ? PRIORITY_WINDOW.hours * 3600000 : 0;
const pad = (n) => String(n).padStart(2, '0');

// The end of this visitor's window: 0 while it hasn't started, null when there is none
// (switched off, no storage, or a stored value that can't be right).
function readUntil() {
  if (!WINDOW_MS || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === null) {
      window.localStorage.setItem(KEY, '0');
      return window.localStorage.getItem(KEY) === '0' ? 0 : null;
    }
    const until = Number(raw);
    return Number.isFinite(until) && until >= 0 ? until : null;
  } catch {
    return null;
  }
}

// 'off' (nothing to show), 'fresh' (not seen yet), 'open' (counting down) or 'over'.
// A stored end further away than the window means the device clock moved back: treat
// it as over rather than show more time than was offered.
function phaseOf(until, now) {
  if (until === null) return 'off';
  if (until === 0) return 'fresh';
  return until > now && until - now <= WINDOW_MS + 60000 ? 'open' : 'over';
}

const PriorityContext = createContext({ phase: 'off', until: 0, start: () => {} });

export function PriorityProvider({ children }) {
  const [until, setUntil] = useState(readUntil);
  const [checkedAt, setCheckedAt] = useState(() => Date.now());
  const untilRef = useRef(until);
  untilRef.current = until;
  const phase = phaseOf(until, checkedAt);

  // First sight starts the window (another tab may have started it already).
  const start = useCallback(() => {
    if (untilRef.current !== 0) return;
    let next = Date.now() + WINDOW_MS;
    try {
      const stored = Number(window.localStorage.getItem(KEY));
      if (stored > 0) next = stored;
      else window.localStorage.setItem(KEY, String(next));
    } catch {
      // keep it for this visit
    }
    untilRef.current = next;
    setCheckedAt(Date.now());
    setUntil(next);
  }, []);

  // Close it at the end, even with the page left open.
  useEffect(() => {
    if (phase !== 'open') return undefined;
    const id = setTimeout(() => setCheckedAt(Date.now()), Math.min(until - Date.now() + 250, 2 ** 31 - 1));
    return () => clearTimeout(id);
  }, [phase, until, checkedAt]);

  const value = useMemo(() => ({ phase, until, start }), [phase, until, start]);
  return <PriorityContext.Provider value={value}>{children}</PriorityContext.Provider>;
}

export const usePriority = () => useContext(PriorityContext);

// The window's end in Malaysia time: "7 Disember" / "7 December", or with the time,
// "7 Dis, 3:15 petang" / "7 Dec, 3:15 pm".
function endLabel(lang, until, withTime) {
  const tz = 'Asia/Kuala_Lumpur';
  try {
    const at = new Date(until);
    const date = new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-MY', { day: 'numeric', month: withTime ? 'short' : 'long', timeZone: tz }).format(at);
    if (!withTime) return date;
    const [h, m] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz }).format(at).split(':').map(Number);
    const clock = `${h % 12 || 12}:${pad(m)}`;
    if (lang !== 'ms') return `${date}, ${clock} ${h < 12 ? 'am' : 'pm'}`;
    return `${date}, ${clock} ${h < 12 ? 'pagi' : h < 19 ? 'petang' : 'malam'}`;
  } catch {
    return '';
  }
}

// Added to the end of the page's WhatsApp messages while the window is open.
export function priorityNote(lang, priority) {
  if (!priority || priority.phase !== 'open') return '';
  const date = endLabel(lang, priority.until, false);
  return lang === 'ms'
    ? ` Saya nak guna slot keutamaan saya (sah sampai ${date}).`
    : ` I'd like to use my priority slot (valid until ${date}).`;
}

// The current time for a countdown, ticking each second only while it is on screen.
// Being at least half in view also starts the window.
function useCountdownNow(ref, { phase, until, start }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const el = ref.current;
    if (!el || (phase !== 'fresh' && phase !== 'open')) return undefined;
    let timer = 0;
    const tick = () => {
      const n = Date.now();
      setNow(n);
      // Step just after the second the display changes, so none is skipped or doubled.
      timer = setTimeout(tick, phase === 'open' && until > n ? ((until - n) % 1000) + 20 : 1000);
    };
    const stop = () => {
      clearTimeout(timer);
      timer = 0;
    };
    if (typeof IntersectionObserver === 'undefined') {
      start();
      tick();
      return stop;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          stop();
          return;
        }
        if (e.intersectionRatio >= 0.5) start();
        if (!timer) tick();
      },
      { threshold: [0, 0.5] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [ref, phase, until, start]);
  return now;
}


function splitTime(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

function useCountdown() {
  const priority = usePriority();
  const ref = useRef(null);
  const now = useCountdownNow(ref, priority);
  const shown = priority.phase === 'fresh' || priority.phase === 'open';
  // Capped at the full window: right after the window starts, `now` is from the last tick.
  const left = priority.phase === 'open' ? Math.min(WINDOW_MS, priority.until - now) : WINDOW_MS;
  return { ref, shown, priority, time: splitTime(left) };
}

// Beside the packages: what the slot gets you, and the time left.
export function PriorityBanner({ className }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { ref, shown, priority, time } = useCountdown();
  if (!shown) return null;

  const units = [
    [time.d, T('Days', 'Hari')],
    [time.h, T('Hrs', 'Jam')],
    [time.m, T('Min', 'Min')],
    [time.s, T('Sec', 'Saat')],
  ];
  const ends =
    priority.phase === 'open'
      ? T(`Ends ${endLabel(lang, priority.until, true)}`, `Tamat ${endLabel(lang, priority.until, true)}`)
      : T(`${PRIORITY_WINDOW.hours / 24} days left`, `Tinggal ${PRIORITY_WINDOW.hours / 24} hari`);

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center gap-4 rounded-[24px] border border-purple-300/25 bg-gradient-to-r from-teal-400/[0.08] via-purple-500/[0.10] to-purple-500/[0.06] px-5 py-5 text-center sm:flex-row sm:gap-5 sm:px-6 sm:text-left',
        className,
      )}
    >
      <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-400/15 ring-1 ring-purple-300/30 sm:flex">
        <Timer className="h-6 w-6 text-purple-200" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-purple-200 sm:justify-start">
          <Timer className="h-4 w-4 shrink-0 sm:hidden" />
          {T('Your priority slot', 'Slot keutamaan anda')}
        </p>
        <p className="mt-1.5 text-[15px] leading-snug text-white/80">
          {T(
            "Message us before the time runs out and we'll put your brand first in our shoot schedule.",
            'Mesej kami sebelum masa tamat, kami dahulukan brand anda dalam jadual shooting.',
          )}
        </p>
      </div>
      <div role="timer" className="flex shrink-0 flex-col items-center gap-2 sm:items-end">
        <div aria-hidden="true" className="flex gap-2">
          {units.map(([value, label]) => (
            <span key={label} className="flex w-[3.6rem] flex-col items-center rounded-xl bg-white/[0.06] py-2 ring-1 ring-white/10">
              <span className="text-2xl font-extrabold leading-none tracking-tight text-white tabular-nums">{pad(value)}</span>
              <span className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50">{label}</span>
            </span>
          ))}
        </div>
        <p className="text-xs font-medium text-white/50">{ends}</p>
      </div>
    </div>
  );
}

// One line under the closing button.
export function PriorityLine({ className }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { ref, shown, priority, time } = useCountdown();
  if (!shown) return null;

  const clock = `${pad(time.h)}:${pad(time.m)}:${pad(time.s)}`;
  const left = time.d > 0 ? T(`${time.d} day${time.d > 1 ? 's' : ''} ${clock}`, `${time.d} hari ${clock}`) : clock;
  const days = PRIORITY_WINDOW.hours / 24;
  const spoken =
    priority.phase === 'open'
      ? T(`Priority slot ends ${endLabel(lang, priority.until, true)}`, `Slot keutamaan tamat ${endLabel(lang, priority.until, true)}`)
      : T(`Priority slot: ${days} days`, `Slot keutamaan: ${days} hari`);

  return (
    <p ref={ref} role="timer" className={cn('text-sm font-semibold text-purple-200', className)}>
      <Timer className="mr-2 inline-block h-4 w-4 align-[-3px]" aria-hidden="true" />
      <span aria-hidden="true">
        {T('Priority slot ends in', 'Slot keutamaan tamat dalam')} <span className="whitespace-nowrap tabular-nums">{left}</span>
      </span>
      <span className="sr-only">{spoken}</span>
    </p>
  );
}
