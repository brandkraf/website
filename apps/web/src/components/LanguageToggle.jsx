import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { matchAdLanding } from '@/data/adLandingPages.js';

// Toggles between the EN and BM versions of the CURRENT page by navigating
// to the same path with/without the /ms prefix.
export default function LanguageToggle({ className = '', variant = 'light' }) {
  const { pathname, search, hash } = useLocation();
  const { lang } = useLanguage();

  const base = pathname === '/ms' ? '/' : pathname.startsWith('/ms/') ? pathname.slice(3) : pathname;
  // Ads landing pages are BM-first: BM at the plain address, English under /en. A page
  // with one language (the investor deck) has nothing to toggle.
  const ad = matchAdLanding(pathname);
  if (ad && !ad.page.ms) return null;
  const enTo = `${ad ? ad.page.en : base}${search}${hash}`;
  const msTo = `${ad ? ad.page.ms : base === '/' ? '/ms' : `/ms${base}`}${search}${hash}`;

  // `dark` is for dark surfaces (the ads landing page header).
  const dark = variant === 'dark';
  const item = (active) =>
    dark
      ? `rounded-full px-3 py-1.5 transition-colors ${active ? 'bg-white text-slate-950' : 'text-white/60 hover:text-white'}`
      : `px-2.5 py-1 transition-colors ${active ? 'bg-brandkraf-teal text-white' : 'text-gray-600 hover:text-brandkraf-teal'}`;

  return (
    <div
      className={`inline-flex items-center overflow-hidden text-xs font-bold ${dark ? 'gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-0.5' : 'rounded-lg border border-border'} ${className}`}
      role="group"
      aria-label="Language"
    >
      <Link to={enTo} className={item(lang === 'en')} aria-current={lang === 'en' ? 'true' : undefined}>EN</Link>
      <Link to={msTo} className={item(lang === 'ms')} aria-current={lang === 'ms' ? 'true' : undefined}>BM</Link>
    </div>
  );
}
