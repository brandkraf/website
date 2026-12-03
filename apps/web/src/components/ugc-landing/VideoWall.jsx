import React from 'react';
import { cn } from '@/lib/utils';
import { posterFallback, posterUrl } from '@/data/ugcLanding.js';

// Two rows of real client video thumbnails drifting in opposite directions. Pictures
// only: nothing to click and nothing plays. Static (and scrollable) for reduced motion.
export default function VideoWall({ rows }) {
  return (
    <div className="space-y-3 sm:space-y-4" aria-hidden="true">
      {rows.map((row, r) => (
        <div
          key={r}
          className="lp-marquee relative overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
        >
          <div
            className={cn('lp-marquee-track flex w-max gap-3 pr-3 sm:gap-4 sm:pr-4', r % 2 === 1 && 'lp-rev')}
            style={{ '--lp-dur': r % 2 ? '95s' : '80s' }}
          >
            {[...row, ...row].map((v, i) => (
              <div
                key={`${v.guid}-${i}`}
                className="relative aspect-[9/16] w-[120px] shrink-0 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 sm:w-[160px] lg:w-[184px]"
              >
                <img
                  src={posterUrl(v.guid)}
                  onError={posterFallback(v.guid)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="h-full w-full select-none object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
