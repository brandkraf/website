import React from 'react';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { BEST_PER_VIDEO, PACKAGE_RANGE, formatNumber, perVideoPrice, shortName } from '@/data/ugcPackages.js';
import { BRAND_STATS } from '@/data/ugcLanding.js';
import { GLOW, GRID, Glow, Serif } from './primitives.jsx';
import EnquireButton from './EnquireButton.jsx';
import LogoStrip from './LogoStrip.jsx';

const FROM = `RM${formatNumber(PACKAGE_RANGE.minPrice)}`;
// The package with the lowest price per video (Scale).
const BEST_NAME = shortName(BEST_PER_VIDEO);

// First screen of the ads landing page: the offer, centred, and one action. It is also
// written into the page's HTML at build time (src/ssr/landingShell.jsx), so phones
// paint it before any JavaScript has loaded, and the live copy replaces it when the
// page mounts. Keep it free of entrance animations and count-ups: the static copy and
// the live one must look the same, or the swap would show.
//
// `shell` renders that static copy: no ids (the live copy owns them) and no logo
// strip (its logos size themselves once loaded, so static ones would jump).
export default function LandingHero({ shell = false }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  const stats = [
    { value: BRAND_STATS.videos, label: T('videos produced', 'video dihasilkan') },
    { value: BRAND_STATS.brands, label: T('brands', 'brand') },
    { value: `≈RM${perVideoPrice(BEST_PER_VIDEO)}`, label: T(`per video (${BEST_NAME})`, `sevideo (${BEST_NAME})`) },
  ];

  return (
    <section id={shell ? undefined : 'top'} className="relative overflow-hidden pb-14 pt-24 sm:pt-32 lg:pb-20 lg:pt-40">
      <Glow className="-left-48 -top-48" w={640} blur={130} rgb={GLOW.teal} alpha={0.2} />
      <Glow className="-right-48 top-0" w={704} rgb={GLOW.purple} alpha={0.25} />
      <div className={`${GRID} [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,#000_25%,transparent_80%)]`} />

      <div className="container-custom relative flex flex-col items-center text-center">
        {/* No eyebrow above the headline: the headline is what must match the ad. */}
        <h1 className="text-[2.95rem] font-extrabold leading-[0.95] tracking-[-0.05em] text-white sm:text-[4.3rem] lg:text-[5.5rem]">
          <span className="block lg:inline lg:whitespace-nowrap">{T('Video content', 'Video content')}</span>{' '}
          <span className="block lg:inline lg:whitespace-nowrap">{T(`from ${FROM}.`, `dari ${FROM}.`)}</span>
          <Serif gradient className="mt-1 block text-[1.1em] leading-[1]">
            {T('We handle everything.', 'Semua kami handle.')}
          </Serif>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65 sm:mt-7 sm:text-xl">
          {T(
            <>
              Talking head, product videos, skits and more. Our <span className="whitespace-nowrap">in-house</span> team in Kuala Lumpur
              handles the scripts, creators, filming and editing. You just send the product.
            </>,
            <>
              Talking head, video produk, skit dan macam-macam lagi. Team <span className="whitespace-nowrap">in-house</span> kami di KL
              uruskan skrip, creator, shooting sampai editing. Anda cuma hantar produk.
            </>,
          )}
        </p>

        <div className="w-full">
          <div id={shell ? undefined : 'hero-cta'} className="mt-7 flex w-full flex-col items-center gap-3 sm:mt-9 sm:flex-row sm:justify-center">
            <EnquireButton placement="hero" className="w-full sm:w-auto" />
            <a
              href="#pakej"
              className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-8 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/[0.09] sm:w-auto sm:text-[17px]"
            >
              {T('See packages', 'Tengok pakej')}
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
          <div className="mx-auto mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/55">
            {/* Icons sit in the text, so a line that wraps on a small phone stays centred. */}
            <span>
              <WhatsAppIcon className="mr-2 inline-block h-4 w-4 align-[-3px] text-[#25D366]" />
              {T('Opens WhatsApp straight away. No forms.', 'Terus chat di WhatsApp. Takde borang.')}
            </span>
            <span>
              <ShieldCheck className="mr-2 inline-block h-4 w-4 align-[-3px] text-teal-300" />
              {T('You approve the talent before we film.', 'Anda approve talent dulu, baru kami shoot.')}
            </span>
          </div>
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
