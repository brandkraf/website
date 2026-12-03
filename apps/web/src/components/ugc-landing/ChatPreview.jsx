import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { CheckCheck, Mic, Smile } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { enquiryMessage } from '@/data/ugcLanding.js';

// What happens when you tap "Enquire Now": the WhatsApp chat with BrandKraf. The
// pre-filled message types itself out, then the team "replies". Decorative only —
// the real link is the button next to it.
export default function ChatPreview() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const message = enquiryMessage(lang);
  const reply = T(
    "Hi! Thanks for reaching out to BrandKraf. Tell us a bit about your product and goals, and we'll suggest the package that fits best.",
    'Hai! Terima kasih hubungi BrandKraf. Boleh share sikit pasal produk & target anda? Nanti kami cadangkan pakej yang paling sesuai.',
  );
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(reduce ? message.length : 0);
  // 'idle' → 'typing' (BrandKraf is typing…) → 'replied'
  const [phase, setPhase] = useState(reduce ? 'replied' : 'idle');

  useEffect(() => {
    if (reduce) {
      setTyped(message.length);
      setPhase('replied');
      return undefined;
    }
    if (!inView) return undefined;
    setTyped(0);
    setPhase('idle');
    const timers = [];
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= message.length) {
        clearInterval(id);
        timers.push(setTimeout(() => setPhase('typing'), 700));
        timers.push(setTimeout(() => setPhase('replied'), 2500));
      }
    }, 30);
    return () => {
      clearInterval(id);
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce, message]);

  const done = typed >= message.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[22rem] overflow-hidden rounded-[30px] border border-white/10 bg-[#0b141a] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-3 bg-[#202c33] px-4 py-3.5">
        <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
          <img src="/brandkraf-icon.webp" alt="" width="128" height="128" className="h-8 w-8" />
        </span>
        <div>
          <p className="text-sm font-bold text-[#e9edef]">BrandKraf</p>
          <p className={cn('text-xs', phase === 'typing' ? 'text-[#00a884]' : 'text-[#8696a0]')}>
            {phase === 'typing' ? T('typing…', 'sedang menaip…') : 'WhatsApp'}
          </p>
        </div>
      </div>
      <div
        className="space-y-3 px-4 pb-6 pt-4"
        style={{
          backgroundColor: '#0b141a',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        <p className="mx-auto w-fit rounded-lg bg-[#182229] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#8696a0]">
          {T('Today', 'Hari ini')}
        </p>

        {/* The bubble grows as the message types out, inside the space of an invisible
            finished copy, so nothing below it moves. The caret has no net width, so it
            never wraps onto a line of its own. */}
        <div className="grid">
          <div className="invisible col-start-1 row-start-1 ml-auto w-full max-w-[88%] px-3.5 py-2.5 text-[14px] leading-relaxed">
            {message}
            <span className="mt-1 block h-4" />
          </div>
          <div className="col-start-1 row-start-1 ml-auto w-full max-w-[88%] self-start rounded-2xl rounded-tr-md bg-[#005c4b] px-3.5 py-2.5 text-[14px] leading-relaxed text-[#e9edef] shadow">
            {message.slice(0, typed)}
            {!done && <span className="lp-caret -mr-[3px] ml-px inline-block h-4 w-[2px] translate-y-[3px] bg-[#e9edef]" />}
            <span className={cn('mt-1 flex justify-end transition-opacity duration-300', done ? 'opacity-100' : 'opacity-0')}>
              <CheckCheck className={cn('h-4 w-4 transition-colors duration-500', phase === 'idle' ? 'text-[#8696a0]' : 'text-[#53bdeb]')} />
            </span>
          </div>
        </div>

        {/* The reply keeps its space from the start, so the card never changes height. */}
        <div className="relative max-w-[88%]">
          <div
            className={cn(
              'rounded-2xl rounded-tl-md bg-[#202c33] px-3.5 py-2.5 text-[14px] leading-relaxed text-[#e9edef] shadow transition-all duration-500',
              phase === 'replied' ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
            )}
          >
            {reply}
          </div>
          <span
            className={cn(
              'absolute left-0 top-0 flex items-center gap-1 rounded-2xl rounded-tl-md bg-[#202c33] px-4 py-3.5 shadow transition-opacity duration-300',
              phase === 'typing' ? 'opacity-100' : 'opacity-0',
            )}
          >
            {[0, 1, 2].map((d) => (
              <span key={d} className="lp-dot h-1.5 w-1.5 rounded-full bg-[#8696a0]" style={{ animationDelay: `${d * 0.15}s` }} />
            ))}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-[#0b141a] px-3 pb-3">
        <div className="flex h-11 flex-1 items-center gap-2 rounded-full bg-[#202c33] px-4 text-sm text-[#8696a0]">
          <Smile className="h-5 w-5" /> {T('Message', 'Mesej')}
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00a884] text-white">
          <Mic className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
