import React from 'react';
import {
  ArrowUpRight,
  AudioLines,
  Bot,
  Camera,
  Film,
  Globe,
  Image as ImageIcon,
  Mic,
  Music,
  Palette,
  Radio,
  Search,
  Share2,
  Sparkles,
  Tag,
  Target,
  Users,
  Video,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { SERVICES, SHOWCASES, SLIDES } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';

const ICONS = {
  video: Video,
  share: Share2,
  target: Target,
  live: Radio,
  users: Users,
  globe: Globe,
  palette: Palette,
  search: Search,
  sparkles: Sparkles,
  bot: Bot,
  camera: Camera,
  mic: Mic,
  music: Music,
  voice: AudioLines,
  image: ImageIcon,
  tag: Tag,
  film: Film,
};

// The icon for a key in src/data/salesKit.js.
export const kitIcon = (key) => ICONS[key] || Sparkles;

// Every service, on a light slide: a card each with its 3D icon, linking to its page on
// the website (new tab, so the presentation stays put). Then one chip per showcase
// slide that follows (design, photo and video, events, live, podcast, jingles,
// websites): `onJump(slideId)` takes the presentation there.
export default function ServicesGrid({ onJump }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {SERVICES.map((s, i) => {
          return (
            <Reveal key={s.id} delay={(i % 5) * 0.04} className="h-full">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-3xl bg-white p-5 shadow-[0_14px_40px_-30px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/[0.06] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:ring-teal-500/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30"
              >
                {/* 3D icons made for the sales kit: public/sales-kit-media/icons/<service id>.webp */}
                <img
                  src={`/sales-kit-media/icons/${s.id}.webp`}
                  alt=""
                  width="160"
                  height="160"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="-ml-1.5 -mt-1.5 h-16 w-16 select-none transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:-rotate-3 sm:h-[72px] sm:w-[72px]"
                />
                <h3 className="mt-4 text-[17px] font-bold leading-snug tracking-tight text-slate-950">{s.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc[lang]}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-teal-700">
                  {T('See our work', 'Lihat hasil kerja')}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-8">
        <p className="mx-auto text-center text-sm font-semibold text-slate-500">{T('Examples of each on the next slides', 'Contoh setiap satu di slaid seterusnya')}</p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
          {SHOWCASES.map((s) => {
            const slide = SLIDES.find((x) => x.id === s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onJump && onJump(s.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-slate-700 ring-1 ring-slate-900/[0.08] transition hover:-translate-y-0.5 hover:ring-teal-500/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30"
              >
                <img src={`/sales-kit-media/icons/${s.icon}.webp`} alt="" width="160" height="160" loading="lazy" decoding="async" draggable="false" className="h-8 w-8 select-none" />
                {slide ? T(slide.en, slide.ms) : s.id}
              </button>
            );
          })}
        </div>
      </Reveal>
    </>
  );
}
