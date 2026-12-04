import React from 'react';
import { cn } from '@/lib/utils';
import { posterFallback, posterUrl } from '@/data/ugcLanding.js';

// Two columns of real client video posters drifting up and down beside the cover's
// headline. Pictures only (the portfolio slide plays them). Each column is the list
// twice, moved up by half, with a gap's worth of padding below so the loop is seamless.
// Stops off screen (lp-marquee + useIdleOffscreen) and for reduced motion.
export default function CoverVideos({ columns, className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'grid grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)]',
        className,
      )}
    >
      {columns.map((col, c) => (
        <div key={c} className={cn('lp-marquee relative overflow-hidden', c % 2 === 1 && 'mt-16')}>
          <div className={cn('sk-col-track flex flex-col gap-4 pb-4', c % 2 === 1 && 'sk-rev')} style={{ '--sk-dur': c % 2 ? '75s' : '62s' }}>
            {[...col, ...col].map((v, i) => (
              <div key={`${v.guid}-${i}`} className="relative aspect-[9/16] w-full shrink-0 overflow-hidden rounded-[1.4rem] bg-white/5 ring-1 ring-white/10">
                <img
                  src={posterUrl(v.guid)}
                  onError={posterFallback(v.guid)}
                  alt=""
                  loading={i < 3 ? 'eager' : 'lazy'}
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
