import React from 'react';
import { MousePointer2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PROFILE } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';

// Website development, from the company profile: two full-page designs in browser
// frames. With a mouse, hovering scrolls the whole page slowly (CSS in
// SalesKitStyles.jsx, which reads --sk-site-h, the frame's height); on touch screens
// the frame scrolls by hand. The services slide links to the website portfolio.
export default function WebShowcase() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  return (
    <>
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:gap-8">
        {PROFILE.websites.map((w, i) => (
          <Reveal key={w.id} delay={i * 0.08}>
            <figure className="sk-site overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-40px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/[0.08] [--sk-site-h:300px]">
              <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="ml-2 truncate rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">{w.name}</span>
              </div>
              <div className="sk-site-view relative h-[300px] overflow-hidden" tabIndex={-1}>
                <img
                  src={w.src}
                  alt={w.alt[lang]}
                  width="768"
                  height={w.height}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="sk-site-img block w-full select-none"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-5 py-3">
                <span>
                  <span className="block font-bold text-slate-950">{w.name}</span>
                  <span className="block text-sm text-slate-500">{w.kind[lang]}</span>
                </span>
                <span className="hidden items-center gap-1.5 text-xs font-semibold text-slate-400 [@media(hover:hover)]:inline-flex">
                  <MousePointer2 className="h-3.5 w-3.5" />
                  {T('Hover to scroll the page', 'Hover untuk scroll page')}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 [@media(hover:hover)]:hidden">
                  {T('Scroll inside the frame', 'Scroll dalam bingkai')}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </>
  );
}
