import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/useIsMobile.js';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PORTFOLIO_CATEGORIES, mp4Url, portfolioFeed, posterFallback, posterUrl } from '@/data/ugcLanding.js';
import { useVideoLightbox } from './VideoLightbox.jsx';

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// A real client video: poster first; on desktop a muted preview plays while hovered
// (the clip only loads then); a click opens the full player.
function VideoTile({ video, categoryLabel, onOpen }) {
  const [hover, setHover] = useState(false);
  const [ready, setReady] = useState(false);
  const { lang } = useLanguage();

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => canHover() && setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setReady(false);
      }}
      aria-label={lang === 'ms' ? `Main video ${video.client}` : `Play ${video.client} video`}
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
      <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/10" />
      <span
        className={cn(
          'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg transition duration-300',
          hover ? 'scale-90 opacity-0' : 'opacity-100',
        )}
      >
        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
        <span className="block truncate text-[13px] font-bold leading-tight text-white sm:text-sm">{video.client}</span>
        <span className="mt-1.5 inline-flex rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/85 backdrop-blur sm:text-[11px]">
          {categoryLabel}
        </span>
      </span>
    </button>
  );
}

export default function PortfolioGrid() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const isMobile = useIsMobile();
  const pageSize = isMobile ? 6 : 12;
  const { open } = useVideoLightbox();

  const [category, setCategory] = useState('all');
  const [count, setCount] = useState(pageSize);
  const feed = useMemo(() => portfolioFeed(category), [category]);

  // A new filter (or a rotation across the mobile breakpoint) starts from one page.
  useEffect(() => setCount(pageSize), [category, pageSize]);

  const visible = feed.slice(0, count);
  const labelFor = (id) => {
    const c = PORTFOLIO_CATEGORIES.find((x) => x.id === id);
    return c ? (lang === 'ms' ? c.ms : c.en) : '';
  };

  return (
    <div>
      <div
        role="group"
        aria-label={T('Filter videos by industry', 'Tapis video ikut industri')}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {PORTFOLIO_CATEGORIES.map((c) => {
          const active = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c.id)}
              className={cn(
                'h-11 shrink-0 cursor-pointer rounded-full px-5 text-sm font-semibold transition-all duration-300',
                active
                  ? 'bg-white text-slate-950 shadow-[0_8px_30px_-8px_rgba(255,255,255,0.5)]'
                  : 'border border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white',
              )}
            >
              {lang === 'ms' ? c.ms : c.en}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {visible.map((v, i) => (
          <VideoTile key={v.guid} video={v} categoryLabel={labelFor(v.category)} onOpen={() => open(visible, i, 'portfolio')} />
        ))}
      </div>

      {count < feed.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setCount((n) => n + pageSize)}
            className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-7 font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
          >
            {T('Show more videos', 'Tengok lagi video')}
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
