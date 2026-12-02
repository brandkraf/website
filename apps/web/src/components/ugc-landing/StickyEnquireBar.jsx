import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { UGC_PACKAGES, formatRM } from '@/data/ugcPackages.js';
import EnquireButton from './EnquireButton.jsx';

const FROM_PRICE = Math.min(...UGC_PACKAGES.map((p) => p.price));

// Mobile-only bar that keeps "Enquire Now" one tap away. It slides in once the hero's
// button has scrolled off-screen and steps aside while the closing CTA is visible,
// so there is never a second button stacked on top of a visible one.
export default function StickyEnquireBar({ heroId, finalId }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const [visible, setVisible] = useState(false);
  const state = useRef({ heroPassed: false, finalShown: false });

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const final = document.getElementById(finalId);
    if (!hero || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) state.current.heroPassed = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === final) state.current.finalShown = e.isIntersecting;
      }
      setVisible(state.current.heroPassed && !state.current.finalShown);
    });
    io.observe(hero);
    if (final) io.observe(final);
    return () => io.disconnect();
  }, [heroId, finalId]);

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/90 px-4 pt-3 shadow-[0_-12px_30px_-16px_rgba(15,23,42,0.3)] backdrop-blur-xl transition-[transform,visibility] duration-300 md:hidden',
        visible ? 'visible translate-y-0' : 'invisible translate-y-full',
      )}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500">{T('Packages from', 'Pakej dari')}</p>
          <p className="truncate text-lg font-extrabold leading-tight text-slate-900">
            {formatRM(FROM_PRICE)}
            <span className="text-sm font-semibold text-slate-500">{T('/month', '/bulan')}</span>
          </p>
        </div>
        <EnquireButton size="md" placement="sticky-bar" tabIndex={visible ? undefined : -1} />
      </div>
    </div>
  );
}
