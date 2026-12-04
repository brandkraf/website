import React from 'react';
import { Camera, Play, Video } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PROFILE, profilePoster } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import { useVideoLightbox } from '@/components/ugc-landing/VideoLightbox.jsx';

// Photography and videography, from the company profile: three studio portraits, an
// event teaser that plays in the lightbox, and a drone still. Two cards of about the
// same height, so the slide fits a laptop screen under its heading. On a light slide.
const card = 'flex flex-col rounded-[28px] bg-white p-5 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06]';
const chip = 'inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700';
const tag = 'absolute left-3 top-3 inline-flex items-center rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur';

function CardHeader({ icon: Icon, title, sub, tone }) {
  return (
    <header className="flex items-center gap-3">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-950 sm:text-2xl">{title}</h3>
        <p className="mt-0.5 text-sm text-slate-500">{sub}</p>
      </div>
    </header>
  );
}

export default function PhotoVideo() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { open } = useVideoLightbox();
  const { photos, videography } = PROFILE;
  const { teaser, drone } = videography;

  // The teaser is a 16:9 film (the lightbox's other videos are vertical).
  const playTeaser = () => open([{ guid: teaser.guid, client: teaser.client, categoryLabel: teaser.title[lang], landscape: true, poster: profilePoster(teaser.guid) }], 0, 'sales-kit-videography');

  // Short enough to sit on one line in the narrower card.
  const photoKinds = [T('Products', 'Produk'), T('Corporate portraits', 'Potret korporat'), T('Lifestyle', 'Lifestyle'), T('Events', 'Event')];
  const videoKinds = [
    T('Brand storytelling', 'Cerita brand'),
    T('Product showcases', 'Pamer produk'),
    T('Event teasers', 'Teaser event'),
    T('Drone & aerial', 'Dron & udara'),
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[2fr_3fr] lg:gap-6">
      <Reveal className={card}>
        <CardHeader icon={Camera} tone="bg-teal-500/10 text-teal-700 ring-teal-500/20" title={T('Photography', 'Fotografi')} sub={T('Studio portraits from a hijab fashion shoot', 'Potret studio dari shooting fesyen hijab')} />
        <ul className="mt-4 grid grid-cols-3 gap-2.5">
          {photos.map((p) => (
            <li key={p.id}>
              <img
                src={p.src}
                alt={p.alt[lang]}
                width="800"
                height="1200"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="aspect-[2/3] w-full select-none rounded-2xl object-cover ring-1 ring-slate-900/[0.06]"
              />
            </li>
          ))}
        </ul>
        <ul className="mt-auto flex flex-wrap gap-2 pt-4">
          {photoKinds.map((k) => (
            <li key={k} className={chip}>
              {k}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.08} className={card}>
        <CardHeader icon={Video} tone="bg-purple-500/10 text-purple-700 ring-purple-500/20" title={T('Videography', 'Videografi')} sub={T('Event teasers, brand films and drone footage', 'Teaser event, filem brand dan rakaman dron')} />
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={playTeaser}
            aria-label={T(`Play the ${teaser.client} event teaser`, `Main teaser event ${teaser.client}`)}
            className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-slate-900 ring-1 ring-slate-900/[0.06] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40"
          >
            <img
              src={profilePoster(teaser.guid)}
              alt=""
              width="640"
              height="360"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className={tag}>{teaser.title[lang]}</span>
            <span className="absolute bottom-3 left-3 right-3 flex items-center gap-3 text-left">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg transition group-hover:scale-105">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-white">{teaser.client}</span>
                <span className="block text-xs text-white/70">{T('Tap to play with sound', 'Tekan untuk main dengan bunyi')}</span>
              </span>
            </span>
          </button>
          <figure className="relative aspect-video overflow-hidden rounded-2xl ring-1 ring-slate-900/[0.06]">
            <img src={drone.src} alt={drone.alt[lang]} width="1280" height="720" loading="lazy" decoding="async" draggable="false" className="h-full w-full select-none object-cover" />
            <figcaption className={tag}>{drone.caption[lang]}</figcaption>
          </figure>
        </div>
        <ul className="mt-auto flex flex-wrap gap-2 pt-4">
          {videoKinds.map((k) => (
            <li key={k} className={chip}>
              {k}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
