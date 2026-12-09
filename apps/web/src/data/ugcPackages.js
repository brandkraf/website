// The video content offer: the single source of truth for every page that describes it:
// the content pricing page, the content service page, the /ugc-landing-page ads page and
// the sales kit. Those pages used to carry their own copies and drifted apart
// ("unlimited revisions" vs 1-2 rounds, "diverse creators" vs 1 creator), so change the
// offer HERE and nowhere else. (The file and export names still say UGC; the pages say
// "content", BrandKraf's call on 2026-12-09: UGC is one small branch of what we make.)
//
// No delivery time is stated anywhere (BrandKraf's call, 2026-12-03).
//
// Prices are one-off RM prices for the whole package, not monthly (2026-12-09).
// `originalPrice` is only shown while a real promotion is running (see
// src/data/promo.js); a package without one never shows a "was" price.

export const UGC_PACKAGES = [
  {
    id: 'lite',
    name: { en: 'Lite Pack', ms: 'Pakej Lite' },
    price: 1799,
    videos: 15,
    revisions: 1,
    popular: false,
    tagline: {
      en: 'A simple start: 15 videos for your brand.',
      ms: 'Permulaan mudah: 15 video untuk brand anda.',
    },
  },
  {
    id: 'growth',
    name: { en: 'Growth Pack', ms: 'Pakej Growth' },
    price: 2499,
    videos: 30,
    revisions: 1,
    popular: true,
    tagline: {
      en: '30 videos to keep your page and ads fresh.',
      ms: '30 video untuk page & ads yang sentiasa segar.',
    },
  },
  {
    id: 'scale',
    name: { en: 'Scale Pack', ms: 'Pakej Scale' },
    price: 6999,
    videos: 90,
    revisions: 2,
    popular: false,
    tagline: {
      en: '90 videos for brands that post often and test lots of ads.',
      ms: '90 video untuk brand yang kerap post dan test banyak ads.',
    },
  },
];

// Feature list for a fixed-price package, built from its numbers so the list can
// never disagree with them.
export function packageFeatures(pkg, lang) {
  const ms = lang === 'ms';
  return [
    ms ? `${pkg.videos} video content` : `${pkg.videos} content videos`,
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

// Rounded price per video, e.g. Growth: 2499 / 30 ≈ RM83.
export const perVideoPrice = (pkg) => Math.round(pkg.price / pkg.videos);

// "Growth" from "Growth Pack": how copy names a package in passing.
export const shortName = (pkg) => pkg.name.en.replace(/\s*Pack$/, '');

// ["a", "b", "c"] -> "a, b or c" (pass the joining word: 'and', 'atau', '&').
export const joinList = (items, last) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} ${last} ${items[items.length - 1]}` : items[0] || '';

// Handy facts for copy that spans every package ("15-90 videos", "1-2 revisions").
export const PACKAGE_RANGE = {
  minVideos: Math.min(...UGC_PACKAGES.map((p) => p.videos)),
  maxVideos: Math.max(...UGC_PACKAGES.map((p) => p.videos)),
  minPrice: Math.min(...UGC_PACKAGES.map((p) => p.price)),
  minRevisions: Math.min(...UGC_PACKAGES.map((p) => p.revisions)),
  maxRevisions: Math.max(...UGC_PACKAGES.map((p) => p.revisions)),
};
export const POPULAR_PACKAGE = UGC_PACKAGES.find((p) => p.popular) || UGC_PACKAGES[0];
// The lowest price per video across the fixed packages (the biggest package).
export const BEST_PER_VIDEO = UGC_PACKAGES.reduce((a, b) => (perVideoPrice(b) < perVideoPrice(a) ? b : a));
