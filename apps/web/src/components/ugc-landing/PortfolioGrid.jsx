import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { LANDING_PORTFOLIO, VIDEO_LANGUAGES, mp4Url, posterFallback, posterUrl } from '@/data/ugcLanding.js';
import { useVideoLightbox } from './VideoLightbox.jsx';

// Desktop columns by number of videos: tiles keep the width they have in a full row
// of four, and a shorter row is centred.
const ROW = {
  1: 'lg:max-w-[15.25rem] lg:grid-cols-1',
  2: 'lg:max-w-[31.5rem] lg:grid-cols-2',
  3: 'lg:max-w-[47.75rem] lg:grid-cols-3',
  4: 'lg:grid-cols-4',
};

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
      className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[20px] bg-white/5 text-left ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-teal-300/40 hover:shadow-[0_30px_60px_-30px_rgba(45,212,191,0.6)]"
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
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white ring-1 ring-white/15 backdrop-blur-sm">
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

// The portfolio by category: one tab per category that has videos, four videos each
// (src/data/ugcLanding.js, LANDING_PORTFOLIO).
export default function PortfolioGrid() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { open } = useVideoLightbox();
  const categories = LANDING_PORTFOLIO.filter((c) => c.videos.length > 0);
  const [active, setActive] = useState(categories[0] && categories[0].id);
  const current = categories.find((c) => c.id === active) || categories[0];
  if (!current) return null;

  const label = (c) => (lang === 'ms' ? c.ms : c.en);
  const languageOf = (v) => (VIDEO_LANGUAGES[v.lang] ? VIDEO_LANGUAGES[v.lang][lang] : null);
  const shown = current.videos.slice(0, 4);
  const videos = shown.map((v) => ({
    ...v,
    client: v.client || languageOf(v) || label(current),
    categoryLabel: [label(current), languageOf(v)].filter(Boolean).join(' · '),
  }));

  return (
    <div>
      {categories.length > 1 && (
        <div
          role="group"
          aria-label={T('Video categories', 'Kategori video')}
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((c) => {
            const on = c.id === current.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(c.id)}
                className={cn(
                  'h-11 shrink-0 cursor-pointer rounded-full px-5 text-sm font-semibold transition-all duration-300',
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

      <div className={cn('mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 sm:gap-4', ROW[shown.length])}>
        {shown.map((v, i) => (
          <VideoTile key={v.guid} video={v} language={languageOf(v)} label={label(current)} onOpen={() => open(videos, i, 'portfolio')} />
        ))}
      </div>
    </div>
  );
}
