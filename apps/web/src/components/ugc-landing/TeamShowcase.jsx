import React from 'react';
import { Quote } from 'lucide-react';
import AnimatedCounter from '@/components/AnimatedCounter.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { FOUNDER, TEAM_SIZE, findMember } from '@/data/team.js';
import { LANDING_TEAM, PORTFOLIO_TOTALS } from '@/data/ugcLanding.js';
import { UGC_TURNAROUND } from '@/data/ugcPackages.js';
import { Eyebrow, Reveal, Serif } from './primitives.jsx';
import { SERIF } from './LandingStyles.jsx';

function Avatar({ member }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-br from-teal-300 to-purple-500 p-[2px] shadow-[0_14px_34px_-14px_rgba(45,212,191,0.7)]">
        <div className="h-[4.5rem] w-[4.5rem] overflow-hidden rounded-full bg-slate-800 xl:h-20 xl:w-20">
          <img src={member.image} alt={member.name} width="400" height="400" loading="lazy" decoding="async" className="h-full w-full scale-[1.12] object-cover" />
        </div>
      </div>
      <p className="mt-2.5 text-[13px] font-bold leading-tight text-white">{member.name}</p>
      <p className="mt-0.5 text-[11px] leading-tight text-white/50">{member.role}</p>
    </div>
  );
}

// Founder spotlight + the in-house production team.
export default function TeamShowcase() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const team = LANDING_TEAM.filter((n) => n !== FOUNDER.name).map(findMember).filter(Boolean);
  const [minDays, maxDays] = UGC_TURNAROUND.en.replace(/\s*days?$/, '').split('–').map(Number);

  const stats = [
    { node: <AnimatedCounter value={PORTFOLIO_TOTALS.videos} />, label: T('videos made', 'video dihasilkan') },
    { node: <AnimatedCounter value={PORTFOLIO_TOTALS.brands} />, label: T('UGC brands', 'brand UGC') },
    { node: <AnimatedCounter value={TEAM_SIZE} />, label: T('people on the team', 'orang dalam team') },
    { node: <span>{minDays}–{maxDays}</span>, label: T('days to delivery', 'hari video siap') },
  ];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <Reveal>
        <figure className="relative mx-auto max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-slate-200 to-slate-400 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)]">
          <img
            src={FOUNDER.image}
            alt={`${FOUNDER.name}, ${FOUNDER.role}, BrandKraf`}
            width="800"
            height="800"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07070c] via-[#07070c]/85 to-transparent px-6 pb-6 pt-28 sm:px-8 sm:pb-8">
            <Quote className="h-6 w-6 text-teal-300/80" />
            <blockquote className="mt-3 text-[1.35rem] leading-snug text-white sm:text-2xl" style={SERIF}>
              <span className="italic">
                {/* First two sentences of the Founder's Foreword on the About page, verbatim. */}
                {T(
                  '“When we started BrandKraf, the goal wasn’t just to be another agency. We wanted to be the growth engine for brands that dare to think bigger.”',
                  '“Apabila kami memulakan BrandKraf, matlamatnya bukan sekadar menjadi satu lagi agensi. Kami mahu menjadi enjin pertumbuhan untuk jenama yang berani berfikir lebih besar.”',
                )}
              </span>
            </blockquote>
            <figcaption className="mt-4">
              <span className="block font-bold text-white">{FOUNDER.name}</span>
              <span className="text-sm text-white/55">{T('Founder & CEO, BrandKraf', 'Pengasas & CEO, BrandKraf')}</span>
            </figcaption>
          </div>
        </figure>
      </Reveal>

      <div>
        <Reveal>
          <Eyebrow>{T('Meet BrandKraf', 'Kenali BrandKraf')}</Eyebrow>
          <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]">
            {T('The in‑house team', 'Team in‑house')} <Serif gradient>{T('behind your videos.', 'di sebalik video anda.')}</Serif>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {T(
              "We're not a freelancer marketplace. Scripts, filming and editing are done by BrandKraf's own team in Cheras, KL. Creators come from our vetted talent roster — and you approve them.",
              'Kami bukan marketplace freelancer. Skrip, shooting dan editing dibuat oleh team BrandKraf sendiri di Cheras, KL. Creator dipilih dari senarai talent yang kami saring — dan anda yang approve.',
            )}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse bg-[#0b0b13] px-5 py-5">
                <dt className="mt-1 text-xs text-white/50 sm:text-sm">{s.label}</dt>
                <dd className="bg-gradient-to-r from-teal-200 to-purple-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-[2rem]">
                  {s.node}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Phones: rows of four, the last row centred. Wider screens: the whole team on one row. */}
          <div className="mt-10 flex flex-wrap justify-center gap-y-7 sm:flex-nowrap sm:justify-between sm:gap-x-2">
            {team.map((m) => (
              <div key={m.name} className="w-1/4 min-w-0 px-1 sm:w-auto sm:flex-1 sm:px-0">
                <Avatar member={m} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
