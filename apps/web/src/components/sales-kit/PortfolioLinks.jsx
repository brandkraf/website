import React from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { SOCIAL_ICONS } from '@/components/BrandIcons.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { SOCIAL_LINKS } from '@/data/office.js';
import { PORTFOLIO_LINKS } from '@/data/salesKit.js';
import { Reveal, SpotlightCard } from '@/components/ugc-landing/primitives.jsx';
import { kitIcon } from './ServicesGrid.jsx';

// More of our work: the portfolio pages on the website and our social accounts, each in
// a new tab so the presentation stays where it is.
export default function PortfolioLinks() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {PORTFOLIO_LINKS.map((l, i) => {
          const Icon = kitIcon(l.icon);
          return (
            <Reveal key={l.id} delay={(i % 3) * 0.05} className="h-full">
              <SpotlightCard
                as="a"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 sm:p-6"
              >
                <span className="relative z-[3] flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-300/10 text-teal-300 ring-1 ring-teal-300/20">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="relative z-[3] min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-bold text-white">
                    {l.title[lang]}
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300" />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/55">{l.desc[lang]}</span>
                  <span className="mt-2 block truncate text-xs font-medium text-white/30">brandkraf.com{l.href}</span>
                </span>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <a
          href="https://www.brandkraf.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/[0.09] hover:text-white"
        >
          <Globe className="h-4 w-4 text-teal-300" />
          www.brandkraf.com
        </a>
        {SOCIAL_LINKS.map((s) => {
          const Icon = SOCIAL_ICONS[s.id];
          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`BrandKraf ${s.label}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/[0.09] hover:text-white"
            >
              {Icon && <Icon className="h-4 w-4" />}
              {s.label}
            </a>
          );
        })}
      </Reveal>
      <p className="mx-auto mt-4 text-center text-xs text-white/35">{T('Links open in a new tab.', 'Pautan dibuka di tab baru.')}</p>
    </>
  );
}
