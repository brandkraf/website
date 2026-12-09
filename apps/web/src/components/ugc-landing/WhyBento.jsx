import React, { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Check, Clock, FileText, Lightbulb, Repeat2, Wallet, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedCounter from '@/components/AnimatedCounter.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PACKAGE_RANGE, POPULAR_PACKAGE, formatRM, shortName } from '@/data/ugcPackages.js';
import { Reveal, SpotlightCard } from './primitives.jsx';

const GROWTH = POPULAR_PACKAGE;
const CARD = 'h-full overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-7 sm:p-9';

function CardIcon({ icon: Icon }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-teal-400/25 to-purple-500/25 text-white shadow-[0_0_30px_-8px_rgba(45,212,191,0.6)]">
      <Icon className="h-5 w-5" />
    </span>
  );
}

// A page from one of our scripts: a 30-second video split into hook, problem,
// solution and CTA. Illustrative — the timing bar fills in when it scrolls into view.
function ScriptDoc() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const show = inView || reduce;
  const beats = [
    { from: '0:00', to: '0:03', label: 'Hook', line: T('“Ever felt like this?”', '“Korang pernah rasa macam ni?”'), share: 10, bar: 'from-teal-300 to-teal-400', text: 'text-teal-300' },
    { from: '0:03', to: '0:10', label: T('Problem', 'Masalah'), line: T("Show the customer's pain point", 'Tunjuk masalah yang pelanggan rasa'), share: 23, bar: 'from-cyan-300 to-sky-400', text: 'text-cyan-300' },
    { from: '0:10', to: '0:22', label: T('Solution', 'Solusi'), line: T('Your product fixes it, on camera', 'Produk anda selesaikan, depan kamera'), share: 40, bar: 'from-indigo-300 to-violet-400', text: 'text-indigo-300' },
    { from: '0:22', to: '0:30', label: 'CTA', line: T('“Tap the link and order now!”', '“Klik link & order sekarang!”'), share: 27, bar: 'from-purple-300 to-fuchsia-400', text: 'text-purple-300' },
  ];
  return (
    <div ref={ref} aria-hidden="true" className="rounded-2xl border border-white/10 bg-[#0b0b13]/70 p-4 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.9)] sm:p-5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/50">
          <FileText className="h-3.5 w-3.5 text-teal-300" />
          {T('Script · Video 07', 'Skrip · Video 07')}
        </span>
        <span className="rounded-full bg-white/[0.07] px-2.5 py-0.5 text-[11px] font-semibold text-white/60">30s</span>
      </div>
      <div className="mt-4 flex h-1.5 gap-1">
        {beats.map((b, i) => (
          <span
            key={b.from}
            style={{ width: `${b.share}%`, transitionDelay: `${i * 160}ms` }}
            className={cn('h-full origin-left rounded-full bg-gradient-to-r transition-transform duration-700 ease-out', b.bar, show ? 'scale-x-100' : 'scale-x-0')}
          />
        ))}
      </div>
      <ol className="mt-2 divide-y divide-white/[0.06]">
        {beats.map((b, i) => (
          <li
            key={b.from}
            style={{ transitionDelay: `${120 + i * 160}ms` }}
            className={cn('py-2.5 transition-all duration-500 ease-out', show ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0')}
          >
            <span className="flex items-center justify-between">
              <span className={cn('text-[11px] font-bold uppercase tracking-[0.14em]', b.text)}>{b.label}</span>
              <span className="font-mono text-[11px] text-white/35">
                {b.from}-{b.to}
              </span>
            </span>
            <span className="mt-0.5 block text-[13px] leading-snug text-white/80">{b.line}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// A package's videos, drawn: the clips light up one after another. Columns that divide
// the count evenly (30 videos: 6 by 5), with the width matched so the tiles stay small.
const TILE_LAYOUTS = [
  { cols: 8, grid: 'grid-cols-8', width: 'max-w-[300px] sm:w-[280px]' },
  { cols: 6, grid: 'grid-cols-6', width: 'max-w-[236px] sm:w-[226px]' },
  { cols: 5, grid: 'grid-cols-5', width: 'max-w-[200px] sm:w-[192px]' },
];

function VideoTiles({ count, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const layout = TILE_LAYOUTS.find((l) => count % l.cols === 0) || TILE_LAYOUTS[0];
  return (
    // Fixed width: in the card's auto-sized column a fluid width collapses to nothing.
    <div ref={ref} className={cn('relative mx-auto w-full', layout.width)} aria-hidden="true">
      <div className={cn('grid gap-1.5 sm:gap-2', layout.grid)}>
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={cn(
              'aspect-[9/16] rounded-[5px] bg-gradient-to-b',
              i % 3 === 0 ? 'from-teal-300/90 to-teal-500/60' : i % 3 === 1 ? 'from-cyan-300/80 to-indigo-500/60' : 'from-purple-300/90 to-purple-600/60',
              inView && !reduce ? 'lp-tile-anim' : '',
              !inView && !reduce ? 'opacity-[0.12]' : '',
            )}
            style={inView && !reduce ? { animation: `lp-tile .45s ${i * 38}ms cubic-bezier(.22,1,.36,1) both` } : undefined}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="rounded-2xl border border-white/15 bg-[#0b0b13]/90 px-5 py-3 text-center">
          <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            <AnimatedCounter value={count} />
          </div>
          <div className="mt-0.5 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">{label}</div>
        </div>
      </div>
    </div>
  );
}

export default function WhyBento() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  const handled = [
    T('Script & storyboard', 'Skrip & storyboard'),
    T('Creator / talent', 'Creator / talent'),
    T('Filming', 'Shooting'),
    T('Editing & captions', 'Editing & caption'),
  ];
  const compare = [
    [T('Videographer & editor salaries', 'Gaji videographer & editor'), T('Paid monthly, plus EPF & SOCSO', 'Bayar tiap bulan, + EPF & SOCSO'), T('Included in the package', 'Termasuk dalam pakej')],
    [T('Talent / creator', 'Talent / creator'), T('Find and pay them yourself', 'Cari & bayar sendiri'), T('From our vetted roster', 'Dari senarai yang kami saring')],
    [T('Equipment & software', 'Peralatan & software'), T('Buy your own', 'Beli sendiri'), T('Included', 'Termasuk')],
    [T('Scripts & ideas', 'Skrip & idea'), T('Think them up yourself', 'Fikir sendiri'), T('Our team writes them', 'Team kami tulis')],
    [
      T('How many videos', 'Berapa banyak video'),
      T('Whatever staff can manage', 'Ikut kapasiti staff'),
      T(`${PACKAGE_RANGE.minVideos}-${PACKAGE_RANGE.maxVideos} videos per package`, `${PACKAGE_RANGE.minVideos}-${PACKAGE_RANGE.maxVideos} video sepakej`),
    ],
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-6 lg:gap-5">
      <Reveal className="lg:col-span-4">
        <SpotlightCard className={CARD}>
          <div className="relative z-[1] grid items-center gap-9 sm:grid-cols-[1fr_auto] sm:gap-10">
            <div>
              <CardIcon icon={Repeat2} />
              <h3 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">{T('Ads burning out fast?', 'Ads cepat ‘penat’?')}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/60">
                {T(
                  `People tune out when they keep seeing the same video. With ${GROWTH.videos} videos in the ${GROWTH.name.en}, you always have fresh hooks and angles to post and test, and you keep the ones that convert.`,
                  `Orang cepat bosan tengok video yang sama. Dengan ${GROWTH.videos} video dalam ${GROWTH.name.ms}, anda sentiasa ada hook & angle baru untuk post dan test, dan teruskan yang paling convert.`,
                )}
              </p>
            </div>
            <VideoTiles
              count={GROWTH.videos}
              label={T(`videos · ${shortName(GROWTH)}`, `video · ${shortName(GROWTH)}`)}
            />
          </div>
        </SpotlightCard>
      </Reveal>

      <Reveal className="lg:col-span-2" delay={0.06}>
        <SpotlightCard className={CARD}>
          <div className="relative z-[1]">
            <CardIcon icon={Clock} />
            <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">{T('No time to film?', 'Takde masa nak shoot?')}</h3>
            <p className="mt-3 leading-relaxed text-white/60">{T('We handle all of it. You just focus on selling.', 'Kami handle semua. Anda fokus jual je.')}</p>
            <ul className="mt-6 space-y-2.5">
              {handled.map((h) => (
                <li key={h} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5 text-sm font-semibold text-white/85">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      </Reveal>

      <Reveal className="lg:col-span-2" delay={0.04}>
        <SpotlightCard className={CARD}>
          <div className="relative z-[1] flex h-full flex-col">
            <CardIcon icon={Lightbulb} />
            <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">{T('Not sure what to post?', 'Tak tahu nak buat content apa?')}</h3>
            <p className="mt-3 leading-relaxed text-white/60">
              {T(
                'Our team writes the script and storyboard for your product, and you approve the creator before filming.',
                'Team kami tulis skrip & storyboard untuk produk anda, dan anda approve creator sebelum shooting.',
              )}
            </p>
            <div className="mt-auto pt-7">
              <ScriptDoc />
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      <Reveal className="lg:col-span-4" delay={0.08}>
        <SpotlightCard className={CARD}>
          <div className="relative z-[1] flex h-full flex-col">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <CardIcon icon={Wallet} />
                <h3 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">{T('In-house team too expensive?', 'Hire team in‑house mahal?')}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/60">
                  {T(
                    `A whole production team in one package price, from ${formatRM(PACKAGE_RANGE.minPrice)}.`,
                    `Satu team produksi lengkap dalam satu harga pakej, dari ${formatRM(PACKAGE_RANGE.minPrice)}.`,
                  )}
                </p>
              </div>
            </div>

            <div className="mt-auto pt-7" />
            <div className="overflow-hidden rounded-2xl border border-white/[0.08]" role="table" aria-label={T('In-house team vs BrandKraf', 'Team in-house vs BrandKraf')}>
              <div role="row" className="hidden grid-cols-[1.1fr_1fr_1fr] bg-white/[0.04] text-xs font-bold uppercase tracking-[0.14em] sm:grid">
                <span role="columnheader" className="px-4 py-3 text-white/40" />
                <span role="columnheader" className="px-4 py-3 text-white/50">{T('In-house team', 'Team in-house')}</span>
                <span role="columnheader" className="bg-gradient-to-r from-teal-400/15 to-purple-500/15 px-4 py-3 text-teal-200">BrandKraf</span>
              </div>
              {/* Phones: the column header above is hidden, so label the two columns here. */}
              <div aria-hidden="true" className="grid grid-cols-2 bg-white/[0.04] text-[11px] font-bold uppercase tracking-[0.14em] sm:hidden">
                <span className="px-4 py-2.5 text-white/50">{T('In-house team', 'Team in-house')}</span>
                <span className="bg-gradient-to-r from-teal-400/15 to-purple-500/15 px-4 py-2.5 text-teal-200">BrandKraf</span>
              </div>
              {compare.map(([label, inhouse, us]) => (
                <div key={label} role="row" className="grid grid-cols-2 border-t border-white/[0.06] first:border-t-0 sm:grid-cols-[1.1fr_1fr_1fr] sm:first:border-t">
                  <span role="rowheader" className="col-span-2 px-4 pt-3 text-xs font-bold uppercase tracking-[0.12em] text-white/45 sm:col-span-1 sm:py-3.5 sm:text-sm sm:normal-case sm:tracking-normal sm:text-white/80">
                    {label}
                  </span>
                  <span role="cell" className="flex items-start gap-2 px-4 py-3 text-sm text-white/50 sm:py-3.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" />
                    {inhouse}
                  </span>
                  <span role="cell" className="flex items-start gap-2 bg-gradient-to-r from-teal-400/[0.08] to-purple-500/[0.08] px-4 py-3 text-sm font-semibold text-white sm:py-3.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" strokeWidth={3} />
                    {us}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
