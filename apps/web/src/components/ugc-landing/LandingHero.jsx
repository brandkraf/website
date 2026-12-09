import React from 'react';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { BEST_PER_VIDEO, PACKAGE_RANGE, formatNumber, perVideoPrice, shortName } from '@/data/ugcPackages.js';
import { BRAND_STATS } from '@/data/ugcLanding.js';
import { GLOW, GRID, Glow, Serif } from './primitives.jsx';
import EnquireButton from './EnquireButton.jsx';
import LogoStrip from './LogoStrip.jsx';

const FROM = `RM${formatNumber(PACKAGE_RANGE.minPrice)}`;
// The package with the lowest price per video (Scale).
const BEST_NAME = shortName(BEST_PER_VIDEO);

// Headline size. Each sentence keeps to one line: the Malay ones are longer, so on
// phones their size follows the screen width (the longest, "Lagi banyak content.", is
// about 9.5 times the font size), never above the English size. On a laptop the Malay
// headline takes three lines to the English two, so it is a little smaller there: the
// button stays above the fold of a 1366×768 screen.
const H1_SIZE = {
  en: 'text-[2.95rem] sm:text-[4.3rem] lg:text-[5.5rem]',
  ms: 'text-[length:min(2.95rem,calc((100vw_-_2rem)/9.5))] sm:text-[3.5rem] md:text-[4.3rem] lg:text-[4.6rem]',
};

// First screen of the ads landing page: the outcome, the price and one action, centred
// (from the hero mockup of 2026-12-09). It is also written into the page's HTML at
// build time (src/ssr/landingShell.jsx), so phones paint it before any JavaScript has
// loaded, and the live copy replaces it when the page mounts. Keep it free of entrance
// animations and count-ups: the static copy and the live one must look the same, or
// the swap would show.
//
// `shell` renders that static copy: no ids (the live copy owns them) and no logo
// strip (its logos size themselves once loaded, so static ones would jump).
export default function LandingHero({ shell = false }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  const stats = [
    { value: BRAND_STATS.videos, label: T('Videos produced', 'Video dihasilkan') },
    { value: BRAND_STATS.brands, label: T('Brands served', 'Brand kami bantu') },
    { value: `≈RM${perVideoPrice(BEST_PER_VIDEO)}`, label: T(`Per video (${BEST_NAME})`, `Sevideo (${BEST_NAME})`) },
  ];

  return (
    <section id={shell ? undefined : 'top'} className="relative overflow-hidden pb-14 pt-24 sm:pt-32 lg:pb-20">
      <Glow className="-left-48 -top-48" w={640} blur={130} rgb={GLOW.teal} alpha={0.2} />
      <Glow className="-right-48 top-0" w={704} rgb={GLOW.purple} alpha={0.25} />
      <div className={`${GRID} [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,#000_25%,transparent_80%)]`} />

      <div className="container-custom relative flex flex-col items-center text-center">
        <p className="flex items-center justify-center gap-3 text-[10.5px] font-bold uppercase tracking-[0.12em] text-teal-200/85 sm:text-xs sm:tracking-[0.22em]">
          <span aria-hidden="true" className="hidden h-px w-10 bg-gradient-to-r from-transparent to-teal-300/70 sm:block" />
          {T('Your all-in-one content production team', 'Team produksi content all-in-one anda')}
          <span aria-hidden="true" className="hidden h-px w-10 bg-gradient-to-l from-transparent to-purple-300/70 sm:block" />
        </p>

        <h1 className={`mt-5 font-extrabold leading-[0.95] tracking-[-0.05em] text-white sm:mt-6 ${H1_SIZE[lang === 'ms' ? 'ms' : 'en']}`}>
          {/* Side by side on a laptop when they fit (the English pair does). */}
          <span className="block lg:inline lg:whitespace-nowrap">{T('More content.', 'Lagi banyak content.')}</span>{' '}
          <span className="block lg:inline lg:whitespace-nowrap">{T('More visibility.', 'Lagi ramai nampak.')}</span>
          <Serif gradient className="mt-1 block text-[1.1em] leading-[1]">
            {T('Less work for you.', 'Kerja anda lagi ringan.')}
          </Serif>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65 sm:mt-7 sm:text-xl lg:mt-6">
          {T(
            'Get professionally produced video content for your business. From scripting and talent to filming and editing, we handle everything.',
            'Dapatkan video content profesional untuk bisnes anda. Dari skrip dan talent sampai shooting dan editing, semua kami handle.',
          )}
        </p>

        {/* The price, and a way down to the packages for those who compare first. */}
        <a
          href="#pakej"
          className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.05] px-5 py-2 text-base text-white/75 transition-colors hover:border-white/25 hover:bg-white/[0.09] sm:mt-9 sm:text-lg lg:mt-7"
        >
          {T('Packages from', 'Pakej dari')} <strong className="font-extrabold text-white">{FROM}</strong>
          <ArrowDown className="h-4 w-4 text-teal-300" aria-hidden="true" />
        </a>

        <div className="w-full">
          <div id={shell ? undefined : 'hero-cta'} className="mt-4 flex w-full justify-center sm:mt-5">
            <EnquireButton placement="hero" label={T('Get My Content Package', 'Dapatkan Pakej Content')} className="w-full sm:w-auto" />
          </div>
          <p className="mx-auto mt-4 text-sm text-white/55">
            <ShieldCheck className="mr-2 inline-block h-4 w-4 align-[-3px] text-teal-300" />
            {T('Approve your talent before filming.', 'Approve talent dulu sebelum shooting.')}{' '}
            <span className="whitespace-nowrap">{T('No complicated forms.', 'Takde borang leceh.')}</span>
          </p>
        </div>

        <dl className="mx-auto mt-12 grid w-full max-w-xl grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-7">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-2 text-center">
              <dt className="mt-1 text-xs text-white/50 sm:text-sm">{s.label}</dt>
              <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {!shell && (
        <div className="relative mt-16 lg:mt-24">
          <LogoStrip title={T('Brands that have worked with BrandKraf', 'Brand yang pernah bekerjasama dengan BrandKraf')} />
        </div>
      )}
    </section>
  );
}
