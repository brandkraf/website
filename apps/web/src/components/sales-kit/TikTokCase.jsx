import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Lock, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { TIKTOK_CASE as C, tiktokCaseFigures } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import ImageLightbox from '@/components/sales-kit/ImageLightbox.jsx';
import QrCode from '@/components/sales-kit/QrCode.jsx';

// The content case study (slide "case-content"): a client's TikTok account, before and
// after. The "after" and the video views are today's real screenshots, unedited; the
// "before" is a recreation with the starting numbers and is labelled as one, on the
// slide and in the lightbox. Rings mark the follower counts and the three most-watched
// videos. A QR code and a link open the live account, so the client can check today's
// numbers on TikTok during the meeting. Data: TIKTOK_CASE in src/data/salesKit.js.

const num = (n) => n.toLocaleString('en-MY');
const pct = (v, of) => `${((v / of) * 100).toFixed(3)}%`;
const boxStyle = ([x1, y1, x2, y2], w, h) => ({ left: pct(x1, w), top: pct(y1, h), width: pct(x2 - x1, w), height: pct(y2 - y1, h) });

function tileBox(i) {
  const { cols, rows, w, h } = C.grid;
  const [x1, x2] = cols[i % cols.length];
  const [y1, y2] = rows[Math.floor(i / cols.length)];
  return boxStyle([x1, y1, x2, y2], w, h);
}

// A screenshot in a plain browser frame with the account's address; it opens full size.
function Shot({ onOpen, openLabel, children }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={openLabel}
      className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white text-left shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)] ring-1 ring-white/15 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50"
    >
      <span className="flex h-8 items-center gap-1.5 border-b border-slate-200 bg-[#f3f3f6] px-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="mx-auto flex min-w-0 items-center gap-1 truncate rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200">
          <Lock className="h-3 w-3 shrink-0" />
          tiktok.com/@{C.handle}
        </span>
        <Maximize2 className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-slate-700" />
      </span>
      <span className="relative block">{children}</span>
    </button>
  );
}

const ring = 'pointer-events-none absolute ring-teal-500 shadow-[0_0_0_6px_rgba(20,184,166,0.22)]';

// The account's name and stats row on a white card, the follower count ringed; it opens
// the full picture.
function Strip({ strip, alt, onOpen, openLabel, className, ringClass }) {
  const { w, h } = C.strips;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={openLabel}
      className={cn(
        'group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-white text-left shadow-[0_30px_70px_-40px_rgba(0,0,0,0.85)] ring-1 ring-white/15 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50',
        className,
      )}
    >
      <img src={strip.src} width={w} height={h} alt={alt} loading="lazy" decoding="async" draggable="false" className="block h-auto w-full select-none" />
      <span aria-hidden="true" className={cn(ring, 'rounded-lg ring-[3px]', ringClass)} style={boxStyle(strip.followers, w, h)} />
      <Maximize2 aria-hidden="true" className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-slate-300 transition-colors group-hover:text-slate-600" />
    </button>
  );
}

export default function TikTokCase() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const [open, setOpen] = useState(null);
  const f = tiktokCaseFigures();

  const shots = [
    {
      id: 'before',
      n: 1,
      src: C.strips.before.full,
      caption: {
        en: `Recreated: ${C.client}'s account when we started, ${num(C.before)} followers`,
        ms: `Gambaran semula: akaun ${C.client} bila kami mula, ${num(C.before)} followers`,
      },
    },
    { id: 'profile', n: 2, src: C.profile.src, caption: { en: `${C.client} on TikTok, ${C.after.month.en}`, ms: `${C.client} di TikTok, ${C.after.month.ms}` } },
    { id: 'views', n: 3, src: C.grid.src, caption: { en: `Views on ${C.client}'s videos`, ms: `Tontonan video ${C.client}` } },
  ];

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-7 lg:gap-y-4">
        {/* The account before and after: the same row of the page, one above the other.
            The "before" is a recreation and says so. */}
        <Reveal className="flex flex-col">
          <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="text-xs font-semibold text-white/60 sm:text-[13px]">{T('When we started', 'Bila kami mula')}</p>
            <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-medium leading-tight text-white/65 ring-1 ring-white/15">
              {T('Recreated', 'Gambaran semula')}
            </span>
          </div>
          <Strip
            strip={C.strips.before}
            onOpen={() => setOpen(0)}
            openLabel={T('Open the recreated picture in full', 'Buka gambaran semula saiz penuh')}
            alt={T(
              `Recreated picture of ${C.client}'s TikTok account when we started: ${num(C.before)} followers`,
              `Gambaran semula akaun TikTok ${C.client} bila kami mula: ${num(C.before)} followers`,
            )}
            className="opacity-90"
            ringClass="ring-slate-400 shadow-[0_0_0_6px_rgba(100,116,139,0.18)]"
          />

          <div className="my-2.5 flex items-center justify-center gap-2 text-teal-300">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-400/15 ring-1 ring-teal-300/30">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-bold tabular-nums">+{f.gainK}K followers</span>
          </div>

          <p className="mb-2 text-xs font-semibold text-teal-200 sm:text-[13px]">
            {T(`After ${C.months} months`, `Selepas ${C.months} bulan`)} <span className="font-medium text-white/55">· {C.after.month[lang]}</span>
          </p>
          <Strip
            strip={C.strips.after}
            onOpen={() => setOpen(1)}
            openLabel={T('Open the full screenshot of their TikTok page', 'Buka tangkapan skrin penuh page TikTok mereka')}
            alt={T(
              `${C.client}'s TikTok account, ${C.after.month.en}: ${C.after.label} followers`,
              `Akaun TikTok ${C.client}, ${C.after.month.ms}: ${C.after.label} followers`,
            )}
          />
        </Reveal>

        {/* The videos: the views screenshot, the top three marked. */}
        <Reveal delay={0.06} className="flex flex-col gap-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Shot onOpen={() => setOpen(2)} openLabel={T('Open the full screenshot of their video views', 'Buka tangkapan skrin penuh tontonan video mereka')}>
            <img
              src={C.grid.small}
              srcSet={`${C.grid.small} 900w, ${C.grid.src} ${C.grid.w}w`}
              sizes="(min-width: 1024px) 600px, 100vw"
              width={C.grid.w}
              height={C.grid.h}
              alt={T(
                `${f.videos} of ${C.client}'s TikTok videos with their views, the highest ${f.top.map((t) => t.label).join(', ')}`,
                `${f.videos} video TikTok ${C.client} dengan tontonannya, yang tertinggi ${f.top.map((t) => t.label).join(', ')}`,
              )}
              loading="lazy"
              decoding="async"
              draggable="false"
              className="block h-auto w-full select-none"
            />
            {f.top.map((t, i) => (
              <span key={t.i} aria-hidden="true" className={cn(ring, 'rounded-[9px] ring-[3px] ring-teal-400')} style={tileBox(t.i)}>
                <span className="absolute -left-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-teal-400 text-xs font-extrabold text-slate-950 shadow-lg">
                  {i + 1}
                </span>
              </span>
            ))}
          </Shot>

          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-1">
            <div>
              <p className="text-sm text-white/55">{T(`${f.videos} videos in this screenshot`, `${f.videos} video dalam tangkapan skrin ni`)}</p>
              <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-white sm:text-[1.75rem]">
                {T(`${f.millions}M+ views`, `${f.millions} juta+ tontonan`)}
              </p>
            </div>
            <ol aria-label={T('Most-watched videos', 'Video paling ramai tonton')} className="flex flex-wrap gap-2">
              {f.top.map((t, i) => (
                <li key={t.i} className="flex items-center gap-2 rounded-full bg-white/[0.05] py-1 pl-1 pr-3 ring-1 ring-white/10">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-400 text-xs font-extrabold text-slate-950">{i + 1}</span>
                  <span className="text-sm font-bold tabular-nums text-white">{t.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* Check it: the live account, by QR code or link. After the videos on phones. */}
        <Reveal className="lg:col-start-1 lg:row-start-2">
          <div className="flex items-center gap-4 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10">
            <QrCode
              value={C.url}
              title={T(`QR code: ${C.client} on TikTok`, `Kod QR: ${C.client} di TikTok`)}
              className="hidden h-[76px] w-[76px] shrink-0 rounded-lg sm:block"
            />
            <div className="min-w-0">
              <p className="font-bold text-white">{T("Don't just take our word for it.", 'Jangan percaya cakap kami saja.')}</p>
              <p className="mt-1 text-sm leading-snug text-white/55">
                <span className="hidden sm:inline">{T('Scan the code and see their account on TikTok now. ', 'Imbas kod ni dan tengok akaun mereka di TikTok sekarang. ')}</span>
                <span className="sm:hidden">{T('Open their account on TikTok and see for yourself. ', 'Buka akaun mereka di TikTok dan tengok sendiri. ')}</span>
                {T("The numbers are TikTok's, not ours.", 'Angka tu dari TikTok, bukan dari kami.')}
              </p>
              <a
                href={C.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 rounded-full text-sm font-bold text-teal-300 transition-colors hover:text-teal-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40"
              >
                {T(`Open @${C.handle} on TikTok`, `Buka @${C.handle} di TikTok`)}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <ImageLightbox items={shots} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
