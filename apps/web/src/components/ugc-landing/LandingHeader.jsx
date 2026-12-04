import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import LanguageToggle from '@/components/LanguageToggle.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PORTFOLIO_READY } from '@/data/ugcLanding.js';
import EnquireButton from './EnquireButton.jsx';

// Floating header for the ads landing page: logo, in-page links, language switch and
// one action — plus a thin brand-gradient reading-progress line. Near-opaque rather
// than frosted glass: backdrop blur is slow on iPhones, over a page that keeps moving.
export default function LandingHeader() {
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

  const links = [
    PORTFOLIO_READY && { href: '#portfolio', label: T('Portfolio', 'Portfolio') },
    { href: '#pakej', label: T('Packages', 'Pakej') },
    { href: '#faq', label: 'FAQ' },
  ].filter(Boolean);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-teal-300 via-cyan-300 to-purple-400"
      />
      <div
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-500 sm:h-16 sm:pl-6',
          scrolled
            ? 'border-white/10 bg-[#0b0b13]/95 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]'
            : 'border-transparent bg-transparent',
        )}
      >
        <a href="#top" className="shrink-0 rounded-full" aria-label="BrandKraf">
          <img src="/brandkraf-wordmark-light.webp" alt="BrandKraf" width="488" height="96" className="h-6 w-auto sm:h-7" />
        </a>

        <nav aria-label={T('Page sections', 'Bahagian halaman')} className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-white/65 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle variant="dark" />
          <EnquireButton size="sm" placement="header" className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
