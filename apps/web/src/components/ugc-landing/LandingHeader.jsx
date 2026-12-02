import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import LanguageToggle from '@/components/LanguageToggle.jsx';
import EnquireButton from './EnquireButton.jsx';

// Minimal header for the ads landing page: logo, language switch and one action.
// No site navigation — the page has a single job.
export default function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
        scrolled
          ? 'border-b border-slate-200/70 bg-white/85 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-custom flex h-16 items-center justify-between gap-3 md:h-[4.5rem]">
        <a href="#top" className="shrink-0 rounded-lg" aria-label="BrandKraf">
          <img
            src="/brandkraf-wordmark.webp"
            alt="BrandKraf"
            width="488"
            height="96"
            className="h-7 w-auto md:h-8"
          />
        </a>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageToggle className="bg-white/70" />
          <EnquireButton size="sm" placement="header" className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
