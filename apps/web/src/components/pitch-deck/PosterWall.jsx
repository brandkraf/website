import React, { useEffect, useMemo, useRef } from 'react';
import { cn } from '@/lib/utils';
import { LANDING_PORTFOLIO, posterUrl } from '@/data/ugcLanding.js';

// The investor deck's cover: a tilted wall of real portfolio posters (the small local
// WebP posters the landing page uses), its columns drifting up and down. Decoration
// only (aria-hidden): the page puts its own darkening layers on top. The motion stops
// off screen, for reduced motion and when paused (PitchStyles.jsx).

const COLUMNS = 5; // 3 on phones, 4 on tablets, 5 from laptops up
const PER_COLUMN = 5;

// Every category in turn, so neighbouring posters come from different kinds of video.
function interleave(categories) {
  const lists = categories.map((c) => c.videos.map((v) => v.guid));
  const longest = Math.max(0, ...lists.map((l) => l.length));
  const out = [];
  for (let i = 0; i < longest; i += 1) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

// `paused`: the cover's "Pause the background" control.
export default function PosterWall({ className, paused = false }) {
  const ref = useRef(null);
  const columns = useMemo(() => {
    const all = interleave(LANDING_PORTFOLIO);
    if (!all.length) return [];
    return Array.from({ length: COLUMNS }, (_, c) => Array.from({ length: PER_COLUMN }, (_, r) => all[(c + r * COLUMNS) % all.length]));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-idle', !e.isIntersecting), { rootMargin: '100px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" data-paused={paused ? '' : undefined} className={cn('pd-wall pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="absolute -inset-x-[12%] -inset-y-[30%] flex gap-3 [transform:rotate(-8deg)] sm:gap-4">
        {columns.map((col, i) => (
          <div key={i} className={cn('min-w-0 flex-1', i === 3 && 'hidden md:block', i === 4 && 'hidden lg:block')}>
            {/* Two copies of the column, each ending in the same space it starts with,
                so moving by exactly half loops without a jump. */}
            <div className="pd-col" data-dir={i % 2 ? 'down' : 'up'} style={{ '--pd-dur': `${78 + i * 11}s` }}>
              {[...col, ...col].map((guid, k) => (
                <div key={k} className="pb-3 sm:pb-4">
                  <img
                    src={posterUrl(guid)}
                    alt=""
                    width="360"
                    height="640"
                    decoding="async"
                    className="aspect-[9/16] w-full rounded-2xl object-cover ring-1 ring-white/10"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
