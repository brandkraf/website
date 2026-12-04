import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PROFILE } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import { trackEvent } from '@/lib/track.js';

// Podcast episodes from the company profile, on YouTube. Each card shows a local
// thumbnail; only a tap loads YouTube's player (privacy-enhanced domain), so nothing is
// fetched from YouTube before the presenter chooses to play.
function Episode({ ep }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const [playing, setPlaying] = useState(false);
  const watch = `https://www.youtube.com/watch?v=${ep.id}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${ep.id}?autoplay=1&rel=0&playsinline=1`}
          title={ep.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="aspect-video w-full bg-black"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setPlaying(true);
            trackEvent('sales_kit_podcast_play', { video: ep.id });
          }}
          aria-label={T(`Play: ${ep.title}`, `Main: ${ep.title}`)}
          className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-teal-300/50"
        >
          <img
            src={ep.thumb}
            alt=""
            width="960"
            height="540"
            loading="lazy"
            decoding="async"
            draggable="false"
            className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-black/15 transition group-hover:bg-black/5" />
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-xl transition group-hover:scale-105">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </button>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-bold leading-snug tracking-tight text-white">{ep.title}</h3>
        <p className="mt-1 text-sm text-white/60">{ep.sub}</p>
        <a
          href={watch}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-white/45 hover:text-white"
        >
          {T('On YouTube:', 'Di YouTube:')} {ep.channel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

export default function PodcastShowcase() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:gap-5">
      {PROFILE.podcasts.map((ep, i) => (
        <Reveal key={ep.id} delay={i * 0.06} className="h-full">
          <Episode ep={ep} />
        </Reveal>
      ))}
    </div>
  );
}
