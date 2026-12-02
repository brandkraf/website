import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/useIsMobile.js';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PORTFOLIO_CATEGORIES, embedUrl, portfolioFeed, thumbUrl } from '@/data/ugcLanding.js';

// A real client video: poster first, Bunny player only after a tap — so the grid
// costs a few thumbnails instead of dozens of embedded players.
function VideoTile({ video, categoryLabel }) {
  const [playing, setPlaying] = useState(false);
  const { lang } = useLanguage();

  return (
    <div className="group relative aspect-[9/16] overflow-hidden rounded-2xl bg-slate-200 shadow-[0_14px_30px_-18px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/5">
      {playing ? (
        <iframe
          src={embedUrl(video.guid)}
          title={`${video.client} — ${video.title}`}
          loading="lazy"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={lang === 'ms' ? `Main video ${video.client}` : `Play ${video.client} video`}
          className="absolute inset-0 h-full w-full cursor-pointer text-left"
        >
          <img
            src={thumbUrl(video.guid)}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0" />
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-teal-700 shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3">
            <span className="block truncate text-[13px] font-bold leading-tight text-white sm:text-sm">{video.client}</span>
            <span className="mt-1.5 inline-flex rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur sm:text-[11px]">
              {categoryLabel}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export default function PortfolioGrid() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const isMobile = useIsMobile();
  const pageSize = isMobile ? 6 : 12;

  const [category, setCategory] = useState('all');
  const [count, setCount] = useState(pageSize);
  const feed = useMemo(() => portfolioFeed(category), [category]);

  // A new filter (or a rotation across the mobile breakpoint) starts from one page.
  useEffect(() => setCount(pageSize), [category, pageSize]);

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
                'shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200',
                active
                  ? 'bg-gradient-to-r from-brandkraf-teal to-brandkraf-purple text-white shadow-md shadow-brandkraf-teal/25'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-brandkraf-teal/50 hover:text-teal-700',
              )}
            >
              {lang === 'ms' ? c.ms : c.en}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {feed.slice(0, count).map((v) => (
          <VideoTile key={v.guid} video={v} categoryLabel={labelFor(v.category)} />
        ))}
      </div>

      {count < feed.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setCount((n) => n + pageSize)}
            className="inline-flex h-12 items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-6 font-bold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-brandkraf-teal/50 hover:text-teal-700"
          >
            {T('Show more videos', 'Tengok lagi video')}
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
