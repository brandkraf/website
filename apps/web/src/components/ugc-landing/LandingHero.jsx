import React from 'react';
import { ArrowDown, FileText, ShieldCheck, Video } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { UGC_PACKAGES, perVideoPrice } from '@/data/ugcPackages.js';
import { HERO_VIDEOS, PORTFOLIO_TOTALS } from '@/data/ugcLanding.js';
import { Eyebrow, GRID, Grain, Serif } from './primitives.jsx';
import EnquireButton from './EnquireButton.jsx';
import HeroStage from './HeroStage.jsx';
import LogoStrip from './LogoStrip.jsx';

const [STARTER] = UGC_PACKAGES;
const count = (n) => new Intl.NumberFormat('en-US').format(n);

// First screen of the ads landing page. It is also written into the page's HTML at
// build time (src/ssr/landingShell.jsx), so phones paint it before any JavaScript
// has loaded, and the live copy replaces it when the page mounts. Keep it free of
// entrance animations and count-ups: the static copy and the live one must look
// the same, or the swap would show.
//
// `shell` renders that static copy: no ids (the live copy owns them) and no logo
// strip (its logos size themselves once loaded, so static ones would jump).
export default function LandingHero({ shell = false }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  const chips = [
    { icon: FileText, text: T('Scripts & storyboards', 'Skrip & storyboard') },
    { icon: ShieldCheck, text: T('Usage rights included', 'Hak guna termasuk') },
    { icon: Video, text: T(`${STARTER.videos} videos / month`, `${STARTER.videos} video / bulan`) },
  ];

  return (
    <section id={shell ? undefined : 'top'} className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-40">
      <div className="pointer-events-none absolute -left-48 -top-48 h-[40rem] w-[40rem] rounded-full bg-teal-500/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-48 top-0 h-[44rem] w-[44rem] rounded-full bg-purple-600/25 blur-[140px]" />
      <div className={`${GRID} [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,#000_25%,transparent_80%)]`} />
      <Grain />

      <div className="container-custom relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Eyebrow>{T('UGC video agency · Kuala Lumpur', 'Agensi video UGC · Kuala Lumpur')}</Eyebrow>

          <h1 className="mt-7 text-[2.95rem] font-extrabold leading-[0.95] tracking-[-0.05em] text-white sm:text-[4.3rem] lg:text-[4.75rem]">
            <span className="block">{T(`${STARTER.videos} UGC videos`, `${STARTER.videos} video UGC`)}</span>
            <span className="block">{T('a month —', 'sebulan —')}</span>
            <Serif gradient className="mt-1 block text-[1.1em] leading-[1]">
              {T('we handle everything.', 'semua kami handle.')}
            </Serif>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/65 sm:text-xl lg:mx-0">
            {T(
              'Scripts, creators, filming and editing — our in-house team makes TikTok & Reels videos that are ready for your ads. You just send the product.',
              'Skrip, creator, shooting sampai editing — team in-house kami siapkan video TikTok & Reels yang ready untuk ads brand anda. Anda cuma hantar produk.',
            )}
          </p>

          <div className="w-full">
            <div id={shell ? undefined : 'hero-cta'} className="mt-9 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <EnquireButton placement="hero" className="w-full sm:w-auto" />
              <a
                href="#pakej"
                className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-8 text-base font-bold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/[0.09] sm:w-auto sm:text-[17px]"
              >
                {T('See packages', 'Tengok pakej')}
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-white/50 lg:justify-start">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              {T('Opens WhatsApp straight away — no forms.', 'Terus chat di WhatsApp — takde borang.')}
            </p>
          </div>

          <dl className="mx-auto mt-10 grid w-full max-w-md grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-7 lg:mx-0">
            <div className="flex flex-col-reverse px-2 text-center lg:pl-0 lg:text-left">
              <dt className="mt-1 text-xs text-white/50">{T('videos made', 'video dihasilkan')}</dt>
              <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{count(PORTFOLIO_TOTALS.videos)}</dd>
            </div>
            <div className="flex flex-col-reverse px-2 text-center lg:px-5 lg:text-left">
              <dt className="mt-1 text-xs text-white/50">{T('Malaysian brands', 'brand Malaysia')}</dt>
              <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{count(PORTFOLIO_TOTALS.brands)}</dd>
            </div>
            <div className="flex flex-col-reverse px-2 text-center lg:px-5 lg:text-left">
              <dt className="mt-1 text-xs text-white/50">{T('per video (Starter)', 'sevideo (Starter)')}</dt>
              <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">≈RM{perVideoPrice(STARTER)}</dd>
            </div>
          </dl>
        </div>

        <HeroStage videos={HERO_VIDEOS} chips={chips} badgeText={T('Real client video', 'Video client sebenar')} />
      </div>

      {!shell && (
        <div className="relative mt-16 lg:mt-24">
          <LogoStrip title={T('Brands that have worked with BrandKraf', 'Brand yang pernah bekerjasama dengan BrandKraf')} />
        </div>
      )}
    </section>
  );
}
