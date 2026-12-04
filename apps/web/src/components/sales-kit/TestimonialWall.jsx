import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
import { GoogleIcon, WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { adsCaseStudies } from '@/data/adsCaseStudies.js';
import { PROFILE_TESTIMONIALS } from '@/data/salesKit.js';

// What clients told us: the ads clients' messages (src/data/adsCaseStudies.js) and the
// company profile's chats as WhatsApp chats; the profile's Google reviews and client
// feedback as star reviews (PROFILE_TESTIMONIALS). BM shows the words as typed; English
// shows our translation, and says so.

const CHAT_BG = {
  backgroundColor: '#efeae2',
  backgroundImage:
    'radial-gradient(rgba(15,23,42,0.055) 1px, transparent 1px), radial-gradient(rgba(15,23,42,0.035) 1px, transparent 1px)',
  backgroundSize: '18px 18px, 18px 18px',
  backgroundPosition: '0 0, 9px 9px',
};

const CARD = 'mb-4 flex break-inside-avoid flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_30px_60px_-38px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06] lg:mb-5';

// No long dashes on these pages: the translations in adsCaseStudies.js have a few.
const plain = (s) => s.replace(/\s*[—–]\s*(?=\D)/g, ', ').replace(/(\d)\s*[–—]\s*(\d)/g, '$1-$2');

const initialsOf = (name) =>
  name
    .replace(/^(En|Pn|Datin|Dato'?|Tn|Cik)\.?\s+/i, '')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function Person({ name, subtitle, initials, icon }) {
  return (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500 text-xs font-extrabold text-white">
        {initials}
      </span>
      <div className="min-w-0">
        <p className="truncate font-bold text-slate-900">{name}</p>
        {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
      </div>
      {icon}
    </>
  );
}

// Faded in, never laid out late, so the cards keep their height.
const fadeIn = (reduce, delay) => ({
  initial: reduce ? false : { opacity: 0, y: 8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] },
});

function ChatCard({ name, subtitle, initials, messages, translated }) {
  const reduce = useReducedMotion();
  return (
    <figure className={CARD}>
      <figcaption className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <Person name={name} subtitle={subtitle} initials={initials} icon={<WhatsAppIcon className="ml-auto h-4 w-4 shrink-0 text-[#25D366]" />} />
      </figcaption>
      <div className="flex flex-col items-start gap-2 px-4 py-5 sm:px-5" style={CHAT_BG}>
        {messages.map((m, i) => (
          <motion.blockquote
            key={m}
            {...fadeIn(reduce, 0.15 + i * 0.28)}
            className="relative max-w-[94%] rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-[15px] leading-relaxed text-slate-800 shadow-[0_1px_1px_rgba(15,23,42,0.12)]"
          >
            {m}
          </motion.blockquote>
        ))}
        {translated && <p className="mt-1 text-[11px] font-medium text-slate-500">Translated from Malay</p>}
      </div>
    </figure>
  );
}

function ReviewCard({ name, subtitle, initials, messages, translated, stars, google, excerpt, starsLabel }) {
  const reduce = useReducedMotion();
  const text = messages.join(' ') + (excerpt ? ' …' : '');
  return (
    <figure className={`${CARD} px-5 py-4`}>
      <figcaption className="flex items-center gap-3">
        <Person name={name} subtitle={subtitle} initials={initials} icon={google ? <GoogleIcon className="ml-auto h-5 w-5 shrink-0" /> : null} />
      </figcaption>
      <motion.div {...fadeIn(reduce, 0.15)} className="mt-3.5">
        <p className="flex gap-0.5 text-amber-400" role="img" aria-label={starsLabel}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className={`h-4 w-4 ${i < stars ? 'fill-current' : 'text-slate-200'}`} aria-hidden="true" />
          ))}
        </p>
        <blockquote className="mt-2 text-[15px] leading-relaxed text-slate-800">{text}</blockquote>
        {translated && <p className="mt-2.5 text-[11px] font-medium text-slate-500">Translated from Malay</p>}
      </motion.div>
    </figure>
  );
}

export default function TestimonialWall() {
  const { lang } = useLanguage();
  const en = lang !== 'ms';

  const ads = Object.fromEntries(
    adsCaseStudies.map((c) => [
      c.slug,
      {
        key: c.slug,
        kind: 'chat',
        name: c.client,
        subtitle: `${c.industry[lang]} · Meta Ads`,
        initials: c.initials,
        messages: [en ? plain(c.quoteEn) : c.quote],
        translated: en,
      },
    ]),
  );
  const people = Object.fromEntries(
    PROFILE_TESTIMONIALS.map((t) => {
      const google = t.source === 'google';
      return [
        t.name,
        {
          key: t.name,
          kind: t.source === 'whatsapp' ? 'chat' : 'review',
          name: t.name,
          subtitle: google ? (en ? 'Google review' : 'Ulasan Google') : t.about ? t.about[lang] : null,
          initials: initialsOf(t.name),
          messages: en ? t.en : t.ms,
          translated: en,
          stars: t.stars || 5,
          starsLabel: en ? `${t.stars || 5} out of 5 stars` : `${t.stars || 5} bintang daripada 5`,
          google,
          excerpt: Boolean(t.excerpt),
        },
      ];
    }),
  );

  // Strongest first, the kinds mixed.
  const cards = [
    people['En Razi Bakar'],
    people['Norliana Ali'],
    ads['nachi-toddy'],
    people['Datin Chiew'],
    ads['bne-aircond'],
    people['Roket Haus'],
    ads.amyra,
    people['Pn. Adiba'],
    ads.bestskill,
    people['En. Daud'],
    people['En. Salam'],
  ].filter(Boolean);

  return (
    <div className="columns-1 gap-4 md:columns-2 lg:columns-3 lg:gap-5">
      {cards.map(({ key, kind, ...c }) => (kind === 'chat' ? <ChatCard key={key} {...c} /> : <ReviewCard key={key} {...c} />))}
    </div>
  );
}
