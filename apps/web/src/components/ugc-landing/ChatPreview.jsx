import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { CheckCheck, Mic, Smile } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { enquiryMessage } from '@/data/ugcLanding.js';

// What happens when you tap "Enquire Now": the WhatsApp chat with BrandKraf, the
// pre-filled message typing itself out. Decorative — the real link is the button.
export default function ChatPreview() {
  const { lang } = useLanguage();
  const message = enquiryMessage(lang);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(reduce ? message.length : 0);

  useEffect(() => {
    if (reduce) {
      setTyped(message.length);
      return undefined;
    }
    if (!inView) return undefined;
    setTyped(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= message.length) clearInterval(id);
    }, 32);
    return () => clearInterval(id);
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
          <p className="text-xs text-[#8696a0]">WhatsApp</p>
        </div>
      </div>
      <div
        className="min-h-[13rem] px-4 py-6"
        style={{
          backgroundColor: '#0b141a',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-[#005c4b] px-3.5 py-2.5 text-[14px] leading-relaxed text-[#e9edef] shadow">
          {message.slice(0, typed)}
          {!done && <span className="lp-caret ml-px inline-block h-4 w-[2px] translate-y-[3px] bg-[#e9edef]" />}
          <span className={`mt-1 flex justify-end transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'}`}>
            <CheckCheck className="h-4 w-4 text-[#8696a0]" />
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-[#0b141a] px-3 pb-3">
        <div className="flex h-11 flex-1 items-center gap-2 rounded-full bg-[#202c33] px-4 text-sm text-[#8696a0]">
          <Smile className="h-5 w-5" /> {lang === 'ms' ? 'Mesej' : 'Message'}
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00a884] text-white">
          <Mic className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
