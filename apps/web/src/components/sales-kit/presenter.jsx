import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight, List, Maximize, Minimize, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import LanguageToggle from '@/components/LanguageToggle.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

// Presenter tools for the sales kit: the page's sections are its slides. Next and back
// (keys, a presentation clicker, the buttons) go from slide to slide; a slide taller
// than the screen is shown a screen at a time first, so nothing is skipped. Plus an
// agenda to jump anywhere, full screen, and controls that fade while the mouse rests.

const pad = (n) => String(n).padStart(2, '0');

// Where a new slide counts as the current one: its top has passed 40% of the screen.
const LINE = 0.4;

function currentAt(y, tops, vh) {
  let c = 0;
  for (let i = 0; i < tops.length; i += 1) if (tops[i] <= y + vh * LINE) c = i;
  return c;
}

// How far one press moves inside a tall slide at most: most of a screen, keeping a
// strip of what was already seen at the top.
const stepOf = (vh) => Math.max(vh * 0.8, vh - 200);

// Space kept under a slide's last line when its end is brought up the screen: clear of
// the floating back/next bar where it shows (tablets and bigger).
const airOf = () => (window.matchMedia('(min-width: 768px)').matches ? 104 : 40);

// Where a slide's content ends, as a page position: the bottom of its lowest text,
// picture or button (not its padding, nor its decorative background).
const CONTENT = 'h1,h2,h3,h4,p,li,dd,dt,img,video,button,a,blockquote,figure,span';
function contentEnd(el) {
  let bottom = 0;
  el.querySelectorAll(CONTENT).forEach((n) => {
    if (n.closest('[aria-hidden="true"]')) return;
    const r = n.getBoundingClientRect();
    if (r.width && r.height) bottom = Math.max(bottom, r.bottom);
  });
  return bottom ? bottom + window.scrollY : null;
}

// `ids`: the slides' element ids, in page order (a constant array). `snap`: after full
// screen goes on or off, return to the top of the slide that was showing (for a deck
// whose slides change shape in full screen), not to the same spot inside it.
export function usePresenter(ids, { snap = false } = {}) {
  const [index, setIndex] = useState(0);
  // While a smooth scroll is on its way, the next press counts from where it is going,
  // so pressing twice quickly moves two slides.
  const pending = useRef(null);
  // The slide the top of the screen is in, and how far into it: kept to put the page
  // back in the same place when full screen changes the slide heights.
  const anchor = useRef({ i: 0, offset: 0, current: 0 });

  const geometry = useCallback(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const tops = els.map((el) => el.getBoundingClientRect().top + window.scrollY);
    const vh = window.innerHeight;
    return { els, tops, vh, maxY: Math.max(0, document.documentElement.scrollHeight - vh) };
  }, [ids]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const { tops, vh } = geometry();
      if (!tops.length) return;
      const y = window.scrollY;
      const current = currentAt(y, tops, vh);
      setIndex(current);
      let i = 0;
      for (let k = 0; k < tops.length; k += 1) if (tops[k] <= y + 1) i = k;
      anchor.current = { i, offset: Math.max(0, y - tops[i]), current };
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [geometry]);

  const scrollToY = useCallback(
    (y, instant = false) => {
      const { maxY } = geometry();
      const top = Math.round(Math.max(0, Math.min(y, maxY)));
      const smooth = !instant && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      pending.current = smooth ? { y: top, until: performance.now() + 900 } : null;
      window.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
    },
    [geometry],
  );

  const fromY = () => (pending.current && performance.now() < pending.current.until ? pending.current.y : window.scrollY);

  // Next: a slide that sits lower than the top of the screen is lined up first. A slide
  // with content still below the screen is shown in equal steps, the last one ending
  // just under its last line (never partway into the next slide). Then the next slide;
  // after the last one, nothing.
  const next = useCallback(() => {
    const { els, tops, vh, maxY } = geometry();
    if (!tops.length) return;
    const y = fromY();
    const c = currentAt(y, tops, vh);
    const last = c + 1 >= tops.length;
    let target;
    if (tops[c] > y + 2) target = tops[c];
    else {
      const end = contentEnd(els[c]);
      const limit = last ? maxY + vh : tops[c + 1];
      const rest = end != null && end > y + vh ? Math.min(end + airOf(), limit) - vh - y : 0;
      if (rest > 2) target = y + rest / Math.ceil(rest / stepOf(vh));
      else if (last) return;
      else target = tops[c + 1];
    }
    if (Math.min(target, maxY) - y < 2) return;
    scrollToY(target);
  }, [geometry, scrollToY]);

  // Back: scrolled into a slide, back up through it in equal steps to its top; at its
  // top, the previous slide (from its top).
  const prev = useCallback(() => {
    const { tops, vh } = geometry();
    if (!tops.length) return;
    const y = fromY();
    const c = currentAt(y, tops, vh);
    let target;
    if (tops[c] < y - 2) {
      const rest = y - tops[c];
      target = y - rest / Math.ceil(rest / stepOf(vh));
    } else target = c > 0 ? tops[c - 1] : 0;
    if (Math.abs(y - target) < 2) return;
    scrollToY(target);
  }, [geometry, scrollToY]);

  const goTo = useCallback(
    (i, { instant = false } = {}) => {
      const { tops } = geometry();
      if (tops[i] == null) return;
      scrollToY(tops[i], instant);
    },
    [geometry, scrollToY],
  );

  // Back to the spot last scrolled to, after something has changed the slide heights
  // (full screen on or off, the other language).
  const restore = useCallback(() => {
    const { i, offset, current } = anchor.current;
    const { tops } = geometry();
    if (snap && tops[current] != null) scrollToY(tops[current], true);
    else if (tops[i] != null) scrollToY(tops[i] + offset, true);
  }, [geometry, scrollToY, snap]);

  useEffect(() => {
    let t = 0;
    const onChange = () => {
      const saved = anchor.current;
      clearTimeout(t);
      t = setTimeout(() => {
        anchor.current = saved;
        restore();
      }, 150);
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      clearTimeout(t);
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, [restore]);

  return { index, count: ids.length, next, prev, goTo, restore };
}

// Full screen for the whole page, where the browser allows it (not on iPhone).
export function useFullscreen() {
  const [state, setState] = useState({ supported: false, on: false });

  useEffect(() => {
    const d = document;
    const supported = Boolean(d.fullscreenEnabled || d.webkitFullscreenEnabled);
    const sync = () => setState({ supported, on: Boolean(d.fullscreenElement || d.webkitFullscreenElement) });
    sync();
    d.addEventListener('fullscreenchange', sync);
    d.addEventListener('webkitfullscreenchange', sync);
    return () => {
      d.removeEventListener('fullscreenchange', sync);
      d.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);

  const toggle = useCallback(() => {
    const d = document;
    const el = d.documentElement;
    try {
      const on = d.fullscreenElement || d.webkitFullscreenElement;
      const fn = on ? d.exitFullscreen || d.webkitExitFullscreen : el.requestFullscreen || el.webkitRequestFullscreen;
      const p = fn && fn.call(on ? d : el);
      if (p && p.catch) p.catch(() => {});
    } catch {
      // the browser said no: carry on in the window
    }
  }, []);

  return { ...state, toggle };
}

// True after the mouse has rested for a moment (laptops and desktops only: touch
// screens have no mouse to bring the controls back). Keys don't wake the controls, so
// presenting with the arrows or a clicker keeps the slides clear.
export function useIdle(delay = 2600) {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let t = 0;
    const wake = () => {
      setIdle(false);
      clearTimeout(t);
      t = setTimeout(() => setIdle(true), delay);
    };
    const events = ['mousemove', 'mousedown', 'wheel', 'touchstart'];
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    wake();
    return () => {
      clearTimeout(t);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, [delay]);

  return idle;
}

// Keys: → PageDown Space for next, ← PageUp Shift+Space for back (presentation clickers
// send PageDown/PageUp or the arrows), F for full screen. Left alone while the video
// player or the agenda is open, while typing, with a modifier held (Alt+← is the
// browser's Back) and for Space on a button or link (it presses them).
export function usePresenterKeys({ next, prev, toggleFullscreen }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target;
      const tag = (t && t.tagName) || '';
      if ((t && t.isContentEditable) || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;
      let act = null;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') act = next;
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') act = prev;
      else if (e.key === ' ') {
        if (tag === 'BUTTON' || tag === 'A' || (t && t.getAttribute && t.getAttribute('role') === 'button')) return;
        act = e.shiftKey ? prev : next;
      } else if ((e.key === 'f' || e.key === 'F') && toggleFullscreen) act = toggleFullscreen;
      if (!act) return;
      e.preventDefault();
      act();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, toggleFullscreen]);
}

const iconBtn =
  'inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent';

// The top bar: logo (back to the cover), where we are, language, agenda, full screen.
// `showLanguage`: false on a page with one language (the investor deck).
export function SalesKitHeader({ slides, index, goTo, onAgenda, fullscreen, showLanguage = true }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = slides[index];

  return (
    <header className="sk-chrome sk-top fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-teal-300 via-cyan-300 to-purple-400"
      />
      <div
        className={cn(
          'mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 rounded-full border pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-500 sm:h-16 sm:pl-6',
          scrolled ? 'border-white/10 bg-[#0b0b13] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]' : 'border-transparent bg-transparent',
        )}
      >
        <button type="button" onClick={() => goTo(0)} className="shrink-0 cursor-pointer rounded-full" aria-label={T('BrandKraf: back to the first slide', 'BrandKraf: kembali ke slaid pertama')}>
          <img src="/brandkraf-wordmark-light.webp" alt="BrandKraf" width="488" height="96" className="h-6 w-auto sm:h-7" />
        </button>

        {current && (
          <p className="hidden min-w-0 items-center gap-3 text-sm font-semibold text-white/55 md:flex" aria-live="polite">
            <span className="tabular-nums text-white/85">
              {pad(index + 1)} / {pad(slides.length)}
            </span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/30" />
            <span className="truncate">{current.title}</span>
          </p>
        )}

        <div className="flex items-center gap-1 sm:gap-2">
          {showLanguage && <LanguageToggle variant="dark" />}
          <button type="button" onClick={onAgenda} className={cn(iconBtn, 'px-3 sm:px-4')} aria-haspopup="dialog">
            <List className="h-5 w-5" />
            <span className="hidden sm:inline">Agenda</span>
          </button>
          {fullscreen.supported && (
            <button
              type="button"
              onClick={fullscreen.toggle}
              className={cn(iconBtn, 'w-10')}
              aria-label={fullscreen.on ? T('Exit full screen (F)', 'Keluar skrin penuh (F)') : T('Full screen (F)', 'Skrin penuh (F)')}
              title={fullscreen.on ? T('Exit full screen (F)', 'Keluar skrin penuh (F)') : T('Full screen (F)', 'Skrin penuh (F)')}
            >
              {fullscreen.on ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

// Back / slide number (opens the agenda) / next, floating at the bottom on tablets and
// bigger screens. Phones scroll.
export function PresenterBar({ index, count, next, prev, onAgenda }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 hidden justify-center md:flex">
      <div className="sk-chrome sk-bottom pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-[#0b0b13] p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
        <button type="button" onClick={prev} disabled={index === 0} className={cn(iconBtn, 'w-10')} aria-label={T('Previous slide', 'Slaid sebelum')} title={T('Back (←)', 'Kembali (←)')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={onAgenda} className={cn(iconBtn, 'px-3 tabular-nums')} aria-label={T('Open the agenda', 'Buka agenda')} aria-haspopup="dialog">
          {pad(index + 1)} <span className="text-white/35">/ {pad(count)}</span>
        </button>
        <button type="button" onClick={next} className={cn(iconBtn, 'w-10')} aria-label={T('Next slide', 'Slaid seterusnya')} title={T('Next (→)', 'Seterusnya (→)')}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

// Every slide, to jump straight to the one the client asks about. `tools`: the
// presenter's own controls (notes window, preparing the deck for a client), shown
// under the list.
export function AgendaDialog({ open, onOpenChange, slides, index, onSelect, tools }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/80 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed inset-0 z-[61] flex items-start justify-center overflow-y-auto p-3 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-6"
          onClick={(e) => e.target === e.currentTarget && onOpenChange(false)}
        >
          {/* Centred while it fits the screen, scrolling from the top once it doesn't. */}
          <div className="my-auto w-full max-w-3xl rounded-[28px] border border-white/10 bg-[#0b0b13] p-5 text-white shadow-[0_40px_120px_-30px_rgba(45,212,191,0.3)] sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <Dialog.Title className="text-2xl font-extrabold tracking-tight">Agenda</Dialog.Title>
              <Dialog.Close className={cn(iconBtn, 'w-10')} aria-label={T('Close', 'Tutup')}>
                <X className="h-5 w-5" />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-1 text-sm text-white/50">
              {T('Jump to any part of the presentation.', 'Lompat ke mana-mana bahagian presentation.')}
            </Dialog.Description>
            <ol className="mt-6 grid gap-2 sm:grid-cols-2">
              {slides.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    aria-current={i === index ? 'step' : undefined}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40',
                      i === index ? 'border-teal-300/40 bg-teal-300/[0.08]' : 'border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.07]',
                    )}
                  >
                    <span className={cn('w-7 shrink-0 text-sm font-bold tabular-nums', i === index ? 'text-teal-300' : 'text-white/35')}>{pad(i + 1)}</span>
                    <span className="font-semibold text-white/90">{s.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            {tools && <div className="mt-6 border-t border-white/10 pt-6">{tools}</div>}
            <p className="mt-6 hidden text-sm leading-relaxed text-white/45 [@media(hover:hover)]:block">
              {T(
                'Next: → or Page Down (presentation clickers work too). Back: ← or Page Up. Full screen: F.',
                'Seterusnya: → atau Page Down (clicker presentation pun boleh). Kembali: ← atau Page Up. Skrin penuh: F.',
              )}
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
