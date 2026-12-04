import React from 'react';
import { ArrowUpRight, ClipboardList, Lightbulb, TrendingUp, UserRound } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PROFILE } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';

// TikTok Live, from the company profile: what the full service covers, and photos from
// real live sessions. On a light slide.
export default function LiveShowcase() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  const includes = [
    { icon: ClipboardList, title: T('Planning & script', 'Perancangan & skrip'), body: T('The offer, the flow and the talking points, ready before we go live.', 'Tawaran, aliran dan isi penting, siap sebelum live bermula.') },
    { icon: UserRound, title: T('Host & moderator', 'Host & moderator'), body: T('A host who sells and a moderator who answers the comments.', 'Host yang menjual dan moderator yang jawab komen.') },
    { icon: Lightbulb, title: T('Set & lighting', 'Set & lampu'), body: T('Studio lights, camera and monitor, in our studio or at your place.', 'Lampu studio, kamera dan monitor, di studio kami atau di tempat anda.') },
    { icon: TrendingUp, title: T('Optimised as it runs', 'Dioptimumkan masa live'), body: T('We watch reach and sales during the session and adjust on the spot.', 'Kami pantau reach dan jualan sepanjang sesi dan ubah di tempat.') },
  ];

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
      <Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {includes.map((it) => (
            <li key={it.title} className="rounded-2xl bg-white p-4 ring-1 ring-slate-900/[0.06]">
              <it.icon className="h-5 w-5 text-teal-600" />
              <p className="mt-2.5 font-bold text-slate-950">{it.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{it.body}</p>
            </li>
          ))}
        </ul>
        <a
          href="/portfolio/tiktok-live-service"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 rounded-full px-1 text-sm font-bold text-teal-700 hover:underline"
        >
          {T('More about our TikTok Live service', 'Lagi tentang servis TikTok Live kami')}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </Reveal>

      <Reveal delay={0.08}>
        <ul className="grid grid-cols-3 gap-3">
          {PROFILE.live.map((p) => (
            <li key={p.id}>
              <figure>
                <img
                  src={p.src}
                  alt={p.alt[lang]}
                  width="600"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="aspect-[3/4] w-full select-none rounded-2xl object-cover shadow-[0_20px_40px_-30px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/[0.06]"
                />
                <figcaption className="mt-2 text-center text-xs font-semibold leading-snug text-slate-600">{p.caption[lang]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
