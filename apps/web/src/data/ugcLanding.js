// Content for the /ugc-landing-page ads page (src/pages/UGCLandingPage.jsx) that isn't
// copy: which real portfolio videos it shows, how clients are grouped, and the
// pre-filled WhatsApp messages. Offer facts live in ugcPackages.js.
import { BUNNY_CDN, BUNNY_LIBRARY_ID, portfolioClients } from './portfolioVideos.js';
import { UGC_PACKAGES, UGC_CUSTOM } from './ugcPackages.js';
import { LANDING_POSTERS } from './landingPosters.js';

export const thumbUrl = (guid) => `https://${BUNNY_CDN}/${guid}/thumbnail.jpg`;
// Small local WebP poster when tools/landing-posters.js made one (videos the page
// shows first), otherwise Bunny's full-size thumbnail.
export const posterUrl = (guid) => (LANDING_POSTERS.has(guid) ? `/ugc-landing/posters/${guid}.webp` : thumbUrl(guid));
// onError for a poster <img>: if the local file is missing, use Bunny's thumbnail.
export const posterFallback = (guid) => (e) => {
  const img = e.currentTarget;
  const full = thumbUrl(guid);
  if (img.src !== full) img.src = full;
};
export const embedUrl = (guid) =>
  `https://iframe.mediadelivery.net/embed/${BUNNY_LIBRARY_ID}/${guid}?autoplay=true&preload=false`;
// Bunny "MP4 fallback" renditions (240p / 360p / 480p): the hero loops, hover previews
// and the lightbox player use these directly, so no iframe player is needed.
export const mp4Url = (guid, quality = '360p') => `https://${BUNNY_CDN}/${guid}/play_${quality}.mp4`;

// Portfolio filter chips. Clients are grouped by what they sell.
export const PORTFOLIO_CATEGORIES = [
  { id: 'all', en: 'All', ms: 'Semua' },
  { id: 'fnb', en: 'F&B', ms: 'F&B' },
  { id: 'beauty', en: 'Beauty', ms: 'Kecantikan' },
  { id: 'clinic', en: 'Clinics', ms: 'Klinik' },
  { id: 'property', en: 'Property & Home', ms: 'Hartanah & Rumah' },
  { id: 'finance', en: 'Finance', ms: 'Kewangan' },
  { id: 'more', en: 'More', ms: 'Lain-lain' },
];

const CLIENT_CATEGORY = {
  'allspark-stevia': 'fnb',
  'goren-goren': 'fnb',
  'leqlu-cafe': 'fnb',
  'mobhaus-cookies': 'fnb',
  'nachi-toddy': 'fnb',
  'aluna-group-spa': 'beauty',
  'express-beauty-bar': 'beauty',
  'ghania-skincare': 'beauty',
  'healora-skincare': 'beauty',
  'clinic-dr-sonia': 'clinic',
  'es-laser-aesthetic': 'clinic',
  'izzah-medispa': 'clinic',
  'klinik-suzana-jb': 'clinic',
  'matt-senam': 'clinic',
  'shining-ray-dental': 'clinic',
  'the-dentist-hub': 'clinic',
  'zaim-healthcare': 'clinic',
  'future-heritage-developer': 'property',
  'iq-lighting': 'property',
  'rpg-properties': 'property',
  'velora-design': 'property',
  'ambika-insurance-leader': 'finance',
  'taqwa-takaful': 'finance',
  'tok-dagang-emas': 'finance',
  'brightness-apparel': 'more',
  'initial-blue-diving-equipment': 'more',
  'jml-magic-cues': 'more',
  'marina-island': 'more',
  'qurban-aid': 'more',
};

const clients = portfolioClients.filter((c) => c.videos && c.videos.length > 0);
const bySlug = Object.fromEntries(clients.map((c) => [c.slug, c]));

// One video as the page needs it. Returns null if the portfolio data changed and the
// pick no longer exists, so a stale pick drops out instead of crashing the page.
function pick(slug, index) {
  const c = bySlug[slug];
  const v = c && c.videos[index];
  if (!v) return null;
  return { guid: v.guid, title: v.title, client: c.client, slug, category: CLIENT_CATEGORY[slug] || 'more' };
}

export const PORTFOLIO_TOTALS = {
  videos: clients.reduce((n, c) => n + c.videos.length, 0),
  brands: clients.length,
};

// The three phones in the hero (left, centre, right) and the faces in its trust row.
export const HERO_VIDEOS = [
  pick('healora-skincare', 0),
  pick('allspark-stevia', 0),
  pick('shining-ray-dental', 0),
].filter(Boolean);

export const HERO_AVATARS = [
  pick('ghania-skincare', 0),
  pick('tok-dagang-emas', 1),
  pick('klinik-suzana-jb', 0),
  pick('rpg-properties', 0),
].filter(Boolean);

// The two moving rows of the video wall — real client videos, mixed niches.
const WALL = [
  ['izzah-medispa', 0], ['brightness-apparel', 0], ['goren-goren', 0], ['healora-skincare', 2],
  ['jml-magic-cues', 2], ['klinik-suzana-jb', 0], ['velora-design', 3], ['aluna-group-spa', 2],
  ['tok-dagang-emas', 2], ['express-beauty-bar', 1], ['leqlu-cafe', 0], ['the-dentist-hub', 1],
  ['ghania-skincare', 1], ['iq-lighting', 2], ['matt-senam', 2], ['rpg-properties', 2],
  ['initial-blue-diving-equipment', 0], ['shining-ray-dental', 1], ['mobhaus-cookies', 2], ['es-laser-aesthetic', 3],
  ['taqwa-takaful', 1], ['future-heritage-developer', 0], ['marina-island', 2], ['allspark-stevia', 1],
];
export const WALL_ROWS = [
  WALL.slice(0, 12).map(([s, i]) => pick(s, i)).filter(Boolean),
  WALL.slice(12).map(([s, i]) => pick(s, i)).filter(Boolean),
];

// Hand-picked first screen of the portfolio: strong thumbnails across niches.
const FEATURED = [
  ['allspark-stevia', 2],
  ['ghania-skincare', 0],
  ['rpg-properties', 0],
  ['izzah-medispa', 3],
  ['goren-goren', 0],
  ['taqwa-takaful', 2],
  ['healora-skincare', 1],
  ['jml-magic-cues', 0],
  ['shining-ray-dental', 2],
  ['velora-design', 1],
  ['tok-dagang-emas', 1],
  ['mobhaus-cookies', 0],
];

// Videos for a category: featured picks first, then everything else round-robin
// across clients, so every "Show more" page mixes brands instead of showing 40
// videos of one client in a row.
export function portfolioFeed(category = 'all') {
  const inCat = (v) => category === 'all' || v.category === category;
  const featured = FEATURED.map(([s, i]) => pick(s, i)).filter((v) => v && inCat(v));
  const seen = new Set(featured.map((v) => v.guid));
  const pool = clients.filter((c) => category === 'all' || (CLIENT_CATEGORY[c.slug] || 'more') === category);
  const longest = Math.max(0, ...pool.map((c) => c.videos.length));
  const rest = [];
  for (let i = 0; i < longest; i += 1) {
    for (const c of pool) {
      const v = c.videos[i] && pick(c.slug, i);
      if (v && !seen.has(v.guid)) rest.push(v);
    }
  }
  return [...featured, ...rest];
}

// Team members shown on the landing page, in order.
export const LANDING_TEAM = [
  'Muhammad Marzuk',
  'Ahmad Harith',
  'Muhd Haziq',
  'Luqman',
  'Daniel Dean',
  'Norafieza',
  'Muhd Shauqi',
  'Muhd Najmi',
];

// UGC client testimonials. Add them here when you have them — the landing page shows
// them above the WhatsApp results automatically (nothing renders while it's empty):
//   { name: 'Aisyah', company: 'Brand Sdn Bhd', quote: { ms: '...', en: '...' } },
export const UGC_TESTIMONIALS = [];

// Pre-filled WhatsApp message for an "Enquire Now" button, in the page's language, so
// the sales team sees which package the lead is asking about.
export function enquiryMessage(lang, pkgId) {
  const ms = lang === 'ms';
  const pkg = UGC_PACKAGES.find((p) => p.id === pkgId);
  if (pkg) {
    return ms
      ? `Hi BrandKraf! Saya berminat dengan ${pkg.name.ms} (${pkg.videos} video UGC sebulan). Boleh share info lanjut?`
      : `Hi BrandKraf! I'm interested in the ${pkg.name.en} (${pkg.videos} UGC videos a month). Could you share more details?`;
  }
  if (pkgId === UGC_CUSTOM.id) {
    return ms
      ? 'Hi BrandKraf! Saya nak tanya pasal Pakej Custom untuk video UGC (lebih banyak video / ramai creator).'
      : "Hi BrandKraf! I'd like to ask about a Custom UGC package (more videos / multiple creators).";
  }
  return ms
    ? 'Hi BrandKraf! Saya nak tahu lebih lanjut pasal pakej video UGC.'
    : "Hi BrandKraf! I'd like to know more about your UGC video packages.";
}
