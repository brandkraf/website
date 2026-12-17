import React, { useEffect, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { LANDING_PORTFOLIO, VIDEO_LANGUAGES, mp4Url, portfolioMessage, posterFallback, posterUrl } from '@/data/ugcLanding.js';
import { useVideoLightbox } from './VideoLightbox.jsx';
import EnquireButton from './EnquireButton.jsx';

// Videos shown before "See more".
const FIRST = 4;
// One tile width (two a row on phones, four from `lg`), with any unfinished row
// centred, whatever a category's count.
const TILE_W = 'w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]';

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// A portfolio video: poster first; on desktop a muted preview plays while hovered
// (the clip only loads then); a click opens the full player. `language` labels a
// video from the "All Languages" category.
function VideoTile({ video, language, label, onOpen }) {
  const [hover, setHover] = useState(false);
  const [ready, setReady] = useState(false);
  const { lang } = useLanguage();
  const name = [video.client, language].filter(Boolean).join(', ') || label;

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => canHover() && setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setReady(false);
      }}
      aria-label={lang === 'ms' ? `Main video ${name}` : `Play ${name} video`}
      className={cn(
        'group relative aspect-[9/16] cursor-pointer overflow-hidden rounded-[20px] bg-white/5 text-left ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-teal-300/40 hover:shadow-[0_30px_60px_-30px_rgba(45,212,191,0.6)]',
        TILE_W,
      )}
    >
      <img
        src={posterUrl(video.guid)}
        onError={posterFallback(video.guid)}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      {hover && (
        <video
          src={mp4Url(video.guid, '240p')}
          muted
          loop
          playsInline
          autoPlay
          onCanPlay={() => setReady(true)}
          className={cn('absolute inset-0 h-full w-full object-cover transition-opacity duration-500', ready ? 'opacity-100' : 'opacity-0')}
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
      {language && (
        <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white ring-1 ring-white/15">
          {language}
        </span>
      )}
      <span
        className={cn(
          'absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg transition duration-300',
          hover ? 'scale-90 opacity-0' : 'opacity-100',
        )}
      >
        <Play className="ml-0.5 h-4 w-4 fill-current" />
      </span>
      {video.client && (
        <span className="absolute inset-x-0 bottom-0 truncate p-3 text-[13px] font-bold leading-tight text-white sm:p-3.5 sm:text-sm">{video.client}</span>
      )}
    </button>
  );
}

// The portfolio by category: one tab per category that has videos (src/data/ugcLanding.js,
// LANDING_PORTFOLIO). The first four videos show, the rest behind "See more"; the
// player steps through the whole category. An Enquire button closes the section, its
// WhatsApp message naming the category on screen. `initialCategory`: the category to
// open on (the sales kit, prepared for a client in that line of business). `enquire`:
// false leaves out the closing Enquire button (the investor deck shows the work, it
// doesn't sell it).
export default function PortfolioGrid({ initialCategory, enquire = true }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { open } = useVideoLightbox();
  const categories = LANDING_PORTFOLIO.filter((c) => c.videos.length > 0);
  const has = (id) => categories.some((c) => c.id === id);
  const [active, setActive] = useState(has(initialCategory) ? initialCategory : categories[0] && categories[0].id);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (has(initialCategory)) {
      setActive(initialCategory);
      setExpanded(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `has` reads constant data
  }, [initialCategory]);
  const current = categories.find((c) => c.id === active) || categories[0];
  if (!current) return null;

  const label = (c) => (lang === 'ms' ? c.ms : c.en);
  const languageOf = (v) => (VIDEO_LANGUAGES[v.lang] ? VIDEO_LANGUAGES[v.lang][lang] : null);
  const shown = expanded ? current.videos : current.videos.slice(0, FIRST);
  const more = current.videos.length - shown.length;
  const videos = current.videos.map((v) => ({
    ...v,
    categoryId: current.id,
    client: v.client || languageOf(v) || label(current),
    categoryLabel: [label(current), languageOf(v)].filter(Boolean).join(' · '),
  }));

  return (
    <div>
      {categories.length > 1 && (
        <div
          role="group"
          aria-label={T('Video categories', 'Kategori video')}
          className="pd-noprint flex flex-wrap justify-center gap-2"
        >
          {categories.map((c) => {
            const on = c.id === current.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(c.id);
                  setExpanded(false);
                }}
                className={cn(
                  'h-11 shrink-0 cursor-pointer rounded-full px-4 text-sm font-semibold transition-all duration-300 sm:px-5',
                  on
                    ? 'bg-white text-slate-950 shadow-[0_8px_30px_-8px_rgba(255,255,255,0.5)]'
                    : 'border border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white',
                )}
              >
                {label(c)}
              </button>
            );
          })}
        </div>
      )}

      <div className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-3 sm:gap-4">
        {shown.map((v, i) => (
          <VideoTile key={v.guid} video={v} language={languageOf(v)} label={label(current)} onOpen={() => open(videos, i, 'portfolio')} />
        ))}
      </div>

      {more > 0 && (
        <div className="pd-noprint mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/[0.09]"
          >
            {T(`See ${more} more`, `Tengok ${more} lagi`)}
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}

      {enquire && (
        <div className="mt-12 flex flex-col items-center gap-5 text-center sm:mt-14">
          <p className="mx-auto text-xl font-bold tracking-tight text-white sm:text-2xl">
            {T('Want videos like these for your brand?', 'Nak video macam ni untuk brand anda?')}
          </p>
          <EnquireButton placement="portfolio" category={current.id} message={portfolioMessage(lang, current.id)} />
        </div>
      )}
    </div>
  );
}
