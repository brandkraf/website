import React from 'react';
import { Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PROFILE, profilePoster } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import { useVideoLightbox } from '@/components/ugc-landing/VideoLightbox.jsx';

// Events and behind the scenes, from the company profile: four clips of the team on
// location (played in the lightbox; the posters are cropped to 3:4 so the row fits a
// laptop screen) and a strip of photos from shoots and events.
export default function EventsBts() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { open } = useVideoLightbox();
  const { videos, photos } = PROFILE.bts;
  const list = videos.map((v) => ({ guid: v.guid, client: 'BrandKraf', categoryLabel: v.label[lang], poster: profilePoster(v.guid) }));

  return (
    <>
      <ul className="mx-auto grid max-w-[860px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {videos.map((v, i) => (
          <Reveal key={v.guid} as="li" delay={i * 0.05}>
            <button
              type="button"
              onClick={() => open(list, i, 'sales-kit-events')}
              aria-label={T(`Play: ${v.label.en}`, `Main: ${v.label.ms}`)}
              className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[1.4rem] bg-white/5 ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50"
            >
              <img
                src={profilePoster(v.guid)}
                alt=""
                width="360"
                height="640"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute bottom-3 left-3 right-3 flex items-center gap-3 text-left">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg transition group-hover:scale-105">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                <span className="min-w-0 text-[13px] font-bold leading-tight text-white">{v.label[lang]}</span>
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-5">
        <p className="mx-auto mb-2.5 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">{T('From our shoots and events', 'Dari shooting dan event kami')}</p>
        <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:justify-center" aria-label={T('Behind-the-scenes photos', 'Gambar di sebalik tabir')}>
          {photos.map((p) => (
            <li key={p.src} className="shrink-0">
              <img
                src={p.src}
                alt={p.alt[lang]}
                width="480"
                height="640"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="h-24 w-[72px] select-none rounded-xl object-cover ring-1 ring-white/10"
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
