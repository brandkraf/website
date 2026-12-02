// UGC offer — the single source of truth for every page that describes it: the UGC
// pricing page, the UGC service page and the /ugc-landing-page ads page. Those pages used
// to carry their own copies and drifted apart (5–7 vs 14–21 days, "unlimited
// revisions" vs 1–2 rounds, "diverse creators" vs 1 creator), so change the offer HERE
// and nowhere else.
//
// Prices are RM per month. `originalPrice` is only shown while a real promotion is
// running — see src/data/promo.js.

// Delivery time, counted from when the creator receives the client's product.
export const UGC_TURNAROUND = { en: '14–21 days', ms: '14–21 hari' };

export const UGC_PACKAGES = [
  {
    id: 'starter',
    name: { en: 'Starter Pack', ms: 'Pakej Starter' },
    price: 2999,
    originalPrice: 4000,
    videos: 40,
    revisions: 1,
    popular: false,
    tagline: {
      en: 'Test the waters with high-converting UGC for your ads.',
      ms: 'Nak cuba UGC untuk ads? Mula dengan pakej ni.',
    },
  },
  {
    id: 'growth',
    name: { en: 'Growth Pack', ms: 'Pakej Growth' },
    price: 7999,
    originalPrice: 12000,
    videos: 120,
    revisions: 2,
    popular: true,
    tagline: {
      en: 'Scale your ad testing with 120 videos a month.',
      ms: '120 video sebulan untuk test lebih banyak ads.',
    },
  },
];

// Feature list for a fixed-price package, built from its numbers so the list can
// never disagree with them.
export function packageFeatures(pkg, lang) {
  const ms = lang === 'ms';
  return [
    ms ? `${pkg.videos} video UGC simple` : `${pkg.videos} simple UGC videos`,
    ms ? '1 creator/talent profesional' : '1 professional creator/talent',
    ms ? 'Skrip & storyboard' : 'Scriptwriting & storyboarding',
    ms ? 'Editing asas & caption' : 'Basic editing & captions',
    ms ? 'Hak guna termasuk' : 'Usage rights included',
    ms
      ? `${pkg.revisions} kali revision`
      : `${pkg.revisions} round${pkg.revisions > 1 ? 's' : ''} of revisions`,
  ];
}

export const UGC_CUSTOM = {
  id: 'custom',
  name: { en: 'Custom Pack', ms: 'Pakej Custom' },
  tagline: {
    en: 'Tailored solutions for unique business needs.',
    ms: 'Pakej ikut keperluan brand anda.',
  },
  features: {
    en: [
      'Custom video volume',
      'Multiple creator profiles',
      'Extensive hook & CTA variations',
      'Premium editing & motion graphics',
      'Perpetual usage rights',
      'Unlimited revisions',
      'Dedicated creative director',
    ],
    ms: [
      'Jumlah video ikut keperluan',
      'Ramai creator, pelbagai profil',
      'Banyak variasi hook & CTA',
      'Editing premium & motion graphics',
      'Hak guna kekal (perpetual)',
      'Revision tanpa had',
      'Creative director khas',
    ],
  },
};

// "2999" -> "2,999" (no locale dependency, so build tools and browsers agree).
export const formatNumber = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const formatRM = (n) => `RM ${formatNumber(n)}`;

// Rounded price per video, e.g. Starter: 2999 / 40 ≈ RM75.
export const perVideoPrice = (pkg) => Math.round(pkg.price / pkg.videos);
