import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { CLIENT_SPOTLIGHTS } from '@/data/salesKit.js';
import { posterFallback, posterUrl } from '@/data/ugcLanding.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import { useVideoLightbox } from '@/components/ugc-landing/VideoLightbox.jsx';

// Content case studies: pick a client, play what we made for them (four videos each,
// src/data/salesKit.js). The player walks through that client's videos.
export default function ClientSpotlights() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { open } = useVideoLightbox();
  const [active, setActive] = useState(0);
  const spot = CLIENT_SPOTLIGHTS[active];
  const list = spot.videos.map((guid) => ({ guid, client: spot.client, categoryLabel: spot.kind[lang] }));

  return (
    <>
      <Reveal>
        <div role="group" aria-label={T('Clients', 'Client')} className="flex flex-wrap justify-center gap-2">
          {CLIENT_SPOTLIGHTS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={cn(
                'cursor-pointer rounded-full px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 sm:px-5',
                i === active ? 'bg-white text-slate-950' : 'bg-white/[0.05] text-white/70 ring-1 ring-white/10 hover:bg-white/[0.1] hover:text-white',
              )}
            >
              {s.client}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p className="mx-auto text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300/90 lg:mx-0">
            {spot.industry ? `${spot.industry[lang]} · ` : ''}
            {spot.kind[lang]}
          </p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{spot.client}</h3>
          <p className="mx-auto mt-3 max-w-sm leading-relaxed text-white/60 lg:mx-0">
            {T('Some of the videos our team made for this brand. Tap one to play it with sound.', 'Antara video yang team kami hasilkan untuk brand ini. Tekan untuk main dengan bunyi.')}
          </p>
          <button
            type="button"
            onClick={() => open(list, 0, 'sales-kit-spotlight')}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40"
          >
            <Play className="h-4 w-4 fill-current" />
            {T('Play from the first video', 'Main dari video pertama')}
          </button>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {list.map((v, i) => (
            <li key={`${spot.id}-${v.guid}`}>
              <button
                type="button"
                onClick={() => open(list, i, 'sales-kit-spotlight')}
                aria-label={T(`Play video ${i + 1} for ${spot.client}`, `Main video ${i + 1} untuk ${spot.client}`)}
                className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[1.4rem] bg-white/5 ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50"
              >
                <img
                  src={posterUrl(v.guid)}
                  onError={posterFallback(v.guid)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg transition group-hover:scale-105">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
