import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { adsCaseStudies } from '@/data/adsCaseStudies.js';
import { PROFILE_TESTIMONIALS } from '@/data/clientReviews.js';
import { ReviewCards, profileCard } from '@/components/ugc-landing/ClientReviews.jsx';

// What clients told us: the ads clients' messages (src/data/adsCaseStudies.js) and the
// company profile's chats as WhatsApp chats; the profile's Google reviews and client
// feedback as star reviews (src/data/clientReviews.js). The cards themselves are shared
// with the ads landing page (src/components/ugc-landing/ClientReviews.jsx).

// No long dashes on these pages: the translations in adsCaseStudies.js have a few.
const plain = (s) => s.replace(/\s*[—–]\s*(?=\D)/g, ', ').replace(/(\d)\s*[–—]\s*(\d)/g, '$1-$2');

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
  const people = Object.fromEntries(PROFILE_TESTIMONIALS.map((t) => [t.name, profileCard(t, lang)]));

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

  return <ReviewCards cards={cards} className="lg:columns-3" />;
}
