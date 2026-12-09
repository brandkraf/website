import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { UGC_PACKAGES, joinList, shortName } from '@/data/ugcPackages.js';
import { Reveal } from './primitives.jsx';

// What every content package includes, after the prices: the whole production, item by
// item, so the price reads as a team's work. Facts only, matching the package cards
// (packageFeatures in src/data/ugcPackages.js) and the FAQ. The 3D icons are decorative
// (made with Higgsfield, public/ugc-landing/icons/).

// "1 round of revisions on Lite and Growth, 2 rounds on Scale", from the packages.
function revisionGroups() {
  const groups = [];
  UGC_PACKAGES.forEach((p) => {
    const g = groups.find((x) => x.n === p.revisions);
    if (g) g.names.push(shortName(p));
    else groups.push({ n: p.revisions, names: [shortName(p)] });
  });
  return groups;
}

export default function WhatsIncluded() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const groups = revisionGroups();

  const items = [
    {
      icon: 'script',
      title: T('Scripts & storyboards', 'Skrip & storyboard'),
      body: T('Our team writes every script and storyboard around your product.', 'Team kami tulis setiap skrip & storyboard ikut produk anda.'),
    },
    {
      icon: 'talent',
      title: T('A professional talent', 'Talent profesional'),
      body: T(
        'One talent from our vetted roster, matched to your brand. You approve them before filming.',
        'Seorang talent dari senarai yang kami saring, sesuai dengan brand anda. Anda approve dulu sebelum shooting.',
      ),
    },
    {
      icon: 'filming',
      title: T('Filming, equipment included', 'Shooting, peralatan termasuk'),
      body: T("Filmed by BrandKraf's in-house team, with all the equipment.", 'Dishoot oleh team in-house BrandKraf, lengkap dengan semua peralatan.'),
    },
    {
      icon: 'editing',
      title: T('Editing & captions', 'Editing & caption'),
      body: T(
        'Basic editing and captions, ready for TikTok, Instagram Reels, YouTube Shorts and Facebook.',
        'Editing asas & caption, sedia untuk TikTok, Instagram Reels, YouTube Shorts dan Facebook.',
      ),
    },
    {
      icon: 'rights',
      title: T('Usage rights', 'Hak guna'),
      body: T('Post the videos on your pages and run them as ads. Usage rights are included.', 'Post di page anda dan run sebagai ads. Hak guna termasuk.'),
    },
    {
      icon: 'revisions',
      title: T('Revisions', 'Revision'),
      body: T(
        `${groups.map((g, i) => `${g.n} round${g.n > 1 ? 's' : ''}${i === 0 ? ' of revisions' : ''} on ${joinList(g.names, 'and')}`).join(', ')}.`,
        `${groups.map((g, i) => `${g.n} kali${i === 0 ? ' revision' : ''} untuk ${joinList(g.names, '&')}`).join(', ')}.`,
      ),
    },
  ];

  return (
    <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {items.map((it, i) => (
        <Reveal
          as="li"
          key={it.icon}
          delay={(i % 3) * 0.06}
          className="flex items-start gap-4 rounded-[26px] bg-white p-5 shadow-[0_24px_50px_-36px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06] sm:p-6"
        >
          <img
            src={`/ugc-landing/icons/${it.icon}.webp`}
            alt=""
            width="160"
            height="160"
            loading="lazy"
            decoding="async"
            draggable="false"
            className="h-14 w-14 shrink-0 select-none sm:h-16 sm:w-16"
          />
          <div className="min-w-0">
            <h3 className="text-[17px] font-bold tracking-tight text-slate-950">{it.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{it.body}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
