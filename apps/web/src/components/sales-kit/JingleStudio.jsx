import React, { useRef, useState } from 'react';
import { Mic, Pause, Play, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PROFILE, profilePoster } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import { useVideoLightbox } from '@/components/ugc-landing/VideoLightbox.jsx';
import { trackEvent } from '@/lib/track.js';

// Jingles and voice-over, from the company profile: six jingles (the first 60 seconds
// of each, one shared <audio> so only one plays at a time), the jingle music video, and
// the two voice-over options. Three cards in a row on a laptop, so the slide fits one
// screen under its heading. On a light slide.
const ICONS = { mic: Mic, sparkles: Sparkles };
const card = 'rounded-[28px] bg-white p-5 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06]';

const clock = (s) => {
  const n = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
};

function JingleList() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const audioRef = useRef(null);
  const [active, setActive] = useState(null); // jingle id
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const preview = PROFILE.jinglePreviewSeconds;

  const toggle = (j) => {
    const a = audioRef.current;
    if (!a) return;
    if (active === j.id) {
      if (a.paused) a.play();
      else a.pause();
      return;
    }
    a.src = j.src;
    a.currentTime = 0;
    setActive(j.id);
    setTime(0);
    a.play();
    trackEvent('sales_kit_jingle_play', { jingle: j.id });
  };

  return (
    <div className={`${card} h-full`}>
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          setTime(0);
        }}
      />
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold tracking-tight text-slate-950">{T('Jingles we composed', 'Jingle yang kami gubah')}</h3>
        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{T(`${preview}-second preview`, `Preview ${preview} saat`)}</span>
      </div>
      <ul className="mt-2.5 divide-y divide-slate-100">
        {PROFILE.jingles.map((j) => {
          const isActive = active === j.id;
          const on = isActive && playing;
          const pct = isActive ? Math.min(100, (time / preview) * 100) : 0;
          return (
            <li key={j.id} className="flex items-center gap-3 py-1.5">
              <button
                type="button"
                onClick={() => toggle(j)}
                aria-label={on ? T(`Pause ${j.client}`, `Jeda ${j.client}`) : T(`Play ${j.client}`, `Main ${j.client}`)}
                aria-pressed={on}
                className={cn(
                  'flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40',
                  isActive ? 'bg-gradient-to-br from-teal-400 to-purple-500 shadow-[0_10px_24px_-10px_rgba(45,212,191,0.8)]' : 'bg-slate-950 hover:bg-slate-800',
                )}
              >
                {on ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[15px] font-bold text-slate-950">{j.client}</p>
                  {on && (
                    <span className="sk-eq flex h-3.5 items-end gap-[2px] text-teal-500" aria-hidden="true">
                      <span /><span /><span /><span /><span />
                    </span>
                  )}
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-purple-500 transition-[width] duration-200" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <span className="w-[4.6rem] shrink-0 text-right text-[11px] tabular-nums text-slate-500">
                {isActive ? clock(time) : '0:00'} / {clock(preview)}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs text-slate-500">{T('Full versions available on request.', 'Versi penuh boleh diminta.')}</p>
    </div>
  );
}

export default function JingleStudio() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { open } = useVideoLightbox();
  const { jingleVideo, voiceOver } = PROFILE;
  const playVideo = () => open([{ guid: jingleVideo.guid, client: jingleVideo.client, categoryLabel: jingleVideo.label[lang], poster: profilePoster(jingleVideo.guid) }], 0, 'sales-kit-jingle');

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <JingleList />
      </Reveal>

      <Reveal delay={0.08} className="lg:col-span-4">
        <button
          type="button"
          onClick={playVideo}
          aria-label={T(`Play the ${jingleVideo.client} jingle music video`, `Main video muzik jingle ${jingleVideo.client}`)}
          className={`${card} group flex h-full w-full cursor-pointer flex-col text-left transition hover:ring-teal-500/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40`}
        >
          <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900">
            <img
              src={profilePoster(jingleVideo.guid)}
              alt=""
              width="406"
              height="720"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg transition group-hover:scale-105">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </span>
          </span>
          <span className="mt-4 block text-[11px] font-bold uppercase tracking-[0.2em] text-purple-700">{jingleVideo.label[lang]}</span>
          <span className="mt-1 block text-xl font-bold tracking-tight text-slate-950">{jingleVideo.client}</span>
          <span className="mt-1 block text-sm leading-relaxed text-slate-600">
            {T('The jingle, filmed with the client: tap to play with sound.', 'Jingle ni dirakam bersama client: tekan untuk main dengan bunyi.')}
          </span>
        </button>
      </Reveal>

      <Reveal delay={0.14} className={`${card} lg:col-span-3`}>
        <h3 className="text-xl font-bold tracking-tight text-slate-950">{T('Voice-over', 'Voice-over')}</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {voiceOver.map((v) => {
            const Icon = ICONS[v.icon] || Mic;
            return (
              <li key={v.id} className="flex gap-3 rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-900/[0.05]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 ring-1 ring-slate-900/[0.06]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <p className="text-[15px] font-bold text-slate-950">{v.title[lang]}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">{v.desc[lang]}</p>
                </span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </div>
  );
}
