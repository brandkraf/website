import React from 'react';
import AnimatedCounter from '@/components/AnimatedCounter.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { TEAM_SIZE } from '@/data/team.js';
import { BRAND_STATS } from '@/data/ugcLanding.js';
import { Eyebrow, Reveal, Serif } from './primitives.jsx';

// Who makes the videos: BrandKraf's own team, with the headline numbers.
export default function TeamShowcase() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  const stats = [
    { node: BRAND_STATS.videos, label: T('Videos produced', 'Video dihasilkan') },
    { node: BRAND_STATS.brands, label: T('Brands served', 'Brand kami bantu') },
    { node: <AnimatedCounter value={TEAM_SIZE} />, label: T('Team members', 'Ahli team') },
  ];

  return (
    <div className="mx-auto max-w-4xl text-center">
      <Reveal>
        <Eyebrow>{T('Meet BrandKraf', 'Kenali BrandKraf')}</Eyebrow>
        <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]">
          {T('The in‑house team', 'Team in‑house')} <Serif gradient>{T('behind your videos.', 'di sebalik video anda.')}</Serif>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/60">
          {T(
            "We're not a freelancer marketplace. Scripts, filming and editing are done by BrandKraf's own team in Cheras, KL. Creators come from our vetted talent roster, and you approve them.",
            'Kami bukan marketplace freelancer. Skrip, shooting dan editing dibuat oleh team BrandKraf sendiri di Cheras, KL. Creator dipilih dari senarai talent yang kami saring, dan anda yang approve.',
          )}
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end bg-[#0b0b13] px-3 py-5 sm:px-5">
              <dt className="mt-1 text-xs text-white/50 sm:text-sm">{s.label}</dt>
              <dd className="bg-gradient-to-r from-teal-200 to-purple-300 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-[2rem]">
                {s.node}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
