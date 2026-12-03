// Content for the /ugc-landing-page ads page (src/pages/UGCLandingPage.jsx) that isn't
// copy: the headline numbers, which real client videos it shows, and the pre-filled
// WhatsApp messages. Offer facts live in ugcPackages.js.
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

// Headline numbers, as BrandKraf states them (2026-12-03): more than 1,000 videos
// produced, for 200+ brands.
export const BRAND_STATS = { videos: '1,000+', brands: '200+' };

const clients = portfolioClients.filter((c) => c.videos && c.videos.length > 0);
const bySlug = Object.fromEntries(clients.map((c) => [c.slug, c]));

// One video as the page needs it. Returns null if the portfolio data changed and the
// pick no longer exists, so a stale pick drops out instead of crashing the page.
function pick(slug, index) {
  const c = bySlug[slug];
  const v = c && c.videos[index];
  if (!v) return null;
  return { guid: v.guid, title: v.title, client: c.client, slug };
}

// The two drifting rows of thumbnails ("Ini bukan stock footage"): real client videos,
// mixed niches. Pictures only, nothing plays.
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

// The portfolio section, by category, with the videos BrandKraf chose (one Google
// Drive folder per category, uploaded to the Bunny collections "Landing - <category>").
// `videos` lists Bunny Stream videos from library 717589 (BUNNY_LIBRARY_ID), as
// { guid, client?, lang? }. `lang` (a key of VIDEO_LANGUAGES) puts the video's
// language on its tile. The page shows a category's first four videos and the rest
// behind "See more". A category without videos isn't shown, and the whole section
// (with its menu link) stays hidden until at least one category has videos.
// After adding videos, run tools/landing-posters.js for their small posters.
export const LANDING_PORTFOLIO = [
  { id: 'product', en: 'Product', ms: 'Produk', videos: [] },
  { id: 'service', en: 'Service', ms: 'Servis', videos: [] },
  { id: 'personal-branding', en: 'Personal Branding', ms: 'Personal Branding', videos: [] },
  { id: 'public-opinion', en: 'Public Opinion', ms: 'Public Opinion', videos: [] },
  // "We do any language": one Tamil and one Chinese video, each with its `lang`.
  { id: 'languages', en: 'All Languages', ms: 'Semua Bahasa', videos: [] },
].map((c) => ({ ...c, videos: c.videos.filter((v) => v && v.guid) }));

// Language labels for a portfolio video's `lang`.
export const VIDEO_LANGUAGES = {
  tamil: { en: 'Tamil', ms: 'Tamil' },
  chinese: { en: 'Chinese', ms: 'Cina' },
};

export const PORTFOLIO_READY = LANDING_PORTFOLIO.some((c) => c.videos.length > 0);

// UGC client testimonials. Add them here when you have them: the landing page shows
// them as WhatsApp messages in its "Bukti sebenar" section, which is hidden while
// this list is empty:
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
