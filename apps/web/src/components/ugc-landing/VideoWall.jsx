import React from 'react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { posterFallback, posterUrl } from '@/data/ugcLanding.js';
import { useVideoLightbox } from './VideoLightbox.jsx';

// Two rows of real client videos drifting in opposite directions. Each tile opens the
// lightbox player. Rows pause on hover; static and scrollable for reduced motion.
export default function VideoWall({ rows }) {
  const { lang } = useLanguage();
  const { open } = useVideoLightbox();

  return (
    <div className="space-y-3 sm:space-y-4">
      {rows.map((row, r) => (
        <div
          key={r}
          className="lp-marquee relative overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
        >
          <div
            className={cn('lp-marquee-track flex w-max gap-3 pr-3 sm:gap-4 sm:pr-4', r % 2 === 1 && 'lp-rev')}
            style={{ '--lp-dur': r % 2 ? '95s' : '80s' }}
          >
            {[...row, ...row].map((v, i) => {
              const copy = i >= row.length;
              return (
                <button
                  key={`${v.guid}-${i}`}
                  type="button"
                  tabIndex={copy ? -1 : 0}
                  aria-hidden={copy ? 'true' : undefined}
                  aria-label={lang === 'ms' ? `Main video ${v.client}` : `Play ${v.client} video`}
                  onClick={() => open(row, i % row.length, 'wall')}
                  className="group relative aspect-[9/16] w-[120px] shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 transition duration-500 hover:ring-teal-300/50 sm:w-[160px] lg:w-[184px]"
                >
                  <img
                    src={posterUrl(v.guid)}
                    onError={posterFallback(v.guid)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/10" />
                  <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full bg-white/90 text-slate-950 opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                  <span className="absolute inset-x-2.5 bottom-2.5 truncate text-left text-[11px] font-semibold text-white/90 sm:text-xs">
                    {v.client}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
