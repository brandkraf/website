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
// After adding videos, run tools/landing-posters.js for their small posters: a video
// only shows once it has one (see LANDING_PORTFOLIO below).
export const LANDING_PORTFOLIO_PICKS = [
  { id: 'product', en: 'Product', ms: 'Produk', videos: [
    { guid: 'a647ec12-12d4-4731-a0df-d47b9baac87d' }, // 04. BEEGO BUKAN COFFEE JE.mp4
    { guid: 'b06bb2da-3b63-4c13-99a7-4ef827921b2c' }, // 10. rasa macam cafe, harga macam mana.mp4
    { guid: '9df60d3b-ecf8-426a-946b-d8b949b4e175' }, // 13. blind taste test.mp4
    { guid: '0c6ea75a-b9c8-4d00-958a-fafacf845709' }, // 2 SELLING.mp4
    { guid: '7e5558f9-2a9d-4c3c-979d-d32aee195bfe' }, // Brightness Apparel 30.mp4
    { guid: '404cea97-0b1d-4c02-a8cd-b373f4cfb999' }, // CEMONG 18.mp4
    { guid: '10e15535-25b1-4959-90d7-6a65e958c52e' }, // GEBU VS GARING.mp4
    { guid: '0ea28aac-b010-442f-8578-0ff204d03bc1' }, // RATING ALMOND LONDON.mp4
  ] },
  { id: 'service', en: 'Service', ms: 'Servis', videos: [
    { guid: '61f49468-d12b-4133-8b8d-30421acceaf7' }, // 1. 11 TAHUN DALAM SALES - V1.mp4
    { guid: 'ee8d9d37-3daa-43aa-92f2-9e87651a95a0' }, // 13. DARI WHATSAPP SAMPAI LOAN - V1.mp4
    { guid: '6b105be7-fed5-4e78-9634-530b457baf7c' }, // 13.Tak Semua Owner Senang Nak Bawa Kucing.mov
    { guid: '371e804b-e10d-4be6-9d6c-a7572e9447f0' }, // 16. BARU START KERJA, FIRST NAK PILIH APA - V1.mp4
    { guid: '4d4f3cfc-1327-415d-8f31-9f74d25ce09a' }, // 19. BARU TAHU YOU PREGNANT.mp4
    { guid: '4a1a661d-4ea0-4481-a288-2995f48fe38f' }, // 4. APA YANG BERLAKU LEPAS SUBMIT DOKUMEN - V1.mp4
    { guid: 'a1b9c3a5-9da6-434d-a1db-ee8ae2abdf7c' }, // 6. Learning Can Be Fun - v1.mp4
    { guid: 'f7fd4d2f-ead4-4488-bd18-aadc8dd08ee7' }, // ARIL 01 V3.mp4
    { guid: '93ea17ef-d1ae-43df-a7c4-4f3b75f96c58' }, // EDUWIN 24.mp4
    { guid: '5cbfa411-f3d8-4a10-abbb-10cec815ac84' }, // EVOCITY 31.mp4
    { guid: '6c4053d2-7068-4a13-9303-a05683ba3227' }, // JML Magic Cues (22) (1).mp4
    { guid: 'c3b3597d-75b7-4035-af8a-f6c130e5b4c3' }, // TOK DAGANG EMAS 6.mp4
    { guid: 'e328b2ad-9729-4916-a460-630a87f7ab5b' }, // TOK DAGANG EMAS NO BGM 13.mp4
  ] },
  { id: 'personal-branding', en: 'Personal Branding', ms: 'Personal Branding', videos: [
    { guid: '99b53305-a0e5-417b-9d72-88d77d82ce7b' }, // 1. Dah Cukup Tidur, Tapi Kenapa Masih Penat - V1.mp4
    { guid: 'ffb5fc1c-dca3-4ba1-a6bf-1fc99adf1d02' }, // 2. 3 THINGS I DO AT MY OFFICE - V1.mp4
    { guid: '5c46d6c1-2921-4284-985d-d20aead3739e' }, // 6. WHY A BEAUTIFUL DESIGN CAN FAIL DURING CONSTRUC.mp4
    { guid: '0c228373-493b-4434-9fe1-83ac4f292afe' }, // ANAK AKTIF ATAU NAKAL, JANGAN CEPAT LABEL v2.mp4
  ] },
  { id: 'fashion', en: 'Fashion', ms: 'Fesyen', videos: [
    { guid: 'f9b99aa8-9c8e-4c59-b22e-20fb750bf8e3' }, // 26. Hope Clothing - v1.mp4
    { guid: '7b481dbe-e0ca-4acd-a896-210e05d43b20' }, // 28. Hope Clothing - v1.mp4
    { guid: '62d8354a-bb08-42aa-851e-c613b5d22ff1' }, // 32. Hope Clothing - v1.mp4
    { guid: '610c44b9-047b-494d-836a-ac6df917c039' }, // 38. Hope Clothing - v1.mp4
    { guid: 'afb29609-9f83-4581-9ecc-07541e2f8019' }, // 40. Hope Clothing - v1.mp4
  ] },
  { id: 'testimonial', en: 'Testimonials', ms: 'Testimoni', videos: [
    { guid: '1beb34d8-b698-4e24-88ee-3f1d22b8b5a6' }, // 4. PERUBAHAN ANAK SELEPAS HANTAR - V1.mp4
    { guid: 'f34d5c48-7a7d-4f60-aecd-2e995f5c6f90' }, // Interview Teacher 3.mp4
  ] },
  { id: 'comedy-skit', en: 'Comedy Skits', ms: 'Comedy Skit', videos: [
    { guid: '5c605488-4d2b-4a7b-8ae0-1673c221bf0a' }, // 38. FACELESS TREND - V1.mp4
    { guid: '5c0dd6c5-a918-47ed-9ef3-bc876270d77b' }, // 40. FACELESS TREND - V1.mp4
    { guid: 'e6b8cdad-cc91-4744-bf02-fcc90d239a41' }, // GG 03.mp4
    { guid: 'd9203aca-b8d7-48d6-8d06-44998b8c53f7' }, // GG 04.mp4
    { guid: '2fbdd42e-4789-469c-814c-2352047ea64a' }, // GG 23.mp4
    { guid: 'd73ea805-5438-4d51-a57f-9b7c6eef4a07' }, // GG 24.mp4
  ] },
  { id: 'trendy', en: 'Trendy', ms: 'Trendy', videos: [
    { guid: '7c53c477-f357-4511-b078-687893ca3740' }, // 36.Roots Rock Cafe Trendy.mov
    { guid: 'ad9c79ef-612f-430b-ad7f-2e23705e2b8c' }, // 37.Roots Rock Cafe Trendy.mov
    { guid: '3daeb573-2476-42f8-85f7-ceac878b85cd' }, // 38.Roots Rock Cafe Trendy.mov
    { guid: '3b057451-3868-4419-aaa0-4e1875d31fda' }, // 39.Roots Rock Cafe Trendy.mov
    { guid: 'd08d9800-448a-43eb-b396-14e8d2aec669' }, // 40.Roots Rock Cafe Trendy.mov
  ] },
  { id: 'behind-the-scenes', en: 'Behind the Scenes', ms: 'Behind The Scene', videos: [
    { guid: '46beb088-b48e-4d54-858b-9d276e613cd7' }, // TAEKWONDO 1 - V1.mp4
    { guid: '98991137-2b84-45b3-a732-33e4993b238c' }, // Truefit & Hills - THE ART OF A TRADITIONAL WET SHA.mp4
    { guid: '2de892a0-03dc-44cb-90da-ffe146dbc215' }, // Truefit & Hills - Vogue v1.mp4
  ] },
  { id: 'languages', en: 'All Languages', ms: 'Semua Bahasa', videos: [
    { guid: '40734a57-b947-4f48-9e40-9b3749d76f58', lang: 'tamil' }, // Ambika 4 (Tamil).mp4
    { guid: '32923d92-c791-49cd-ab02-73170055fdb4', lang: 'chinese' }, // C4 POLIKLINIK QAUSAR.mp4
  ] },
].map((c) => ({ ...c, videos: c.videos.filter((v) => v && v.guid) }));

// What the page shows: the picks Bunny has finished encoding. tools/landing-posters.js
// only makes a poster once Bunny serves the video's thumbnail, so a video without one
// is still encoding (it would show a blank tile that doesn't play). It stays hidden,
// with its category if none of that category's videos are ready, until the tool is
// re-run after Bunny finishes.
export const LANDING_PORTFOLIO = LANDING_PORTFOLIO_PICKS.map((c) => ({
  ...c,
  videos: c.videos.filter((v) => LANDING_POSTERS.has(v.guid)),
}));

// Language labels for a portfolio video's `lang` (`videos`: how the WhatsApp message
// names them, see portfolioMessage).
export const VIDEO_LANGUAGES = {
  tamil: { en: 'Tamil', ms: 'Tamil', videos: { en: 'Tamil-language videos', ms: 'video bahasa Tamil' } },
  chinese: { en: 'Chinese', ms: 'Cina', videos: { en: 'Chinese-language videos', ms: 'video bahasa Cina' } },
};

// How the portfolio's WhatsApp message names each category, by LANDING_PORTFOLIO id.
const PORTFOLIO_TOPICS = {
  product: { en: 'product videos', ms: 'video produk' },
  service: { en: 'service videos', ms: 'video servis' },
  'personal-branding': { en: 'personal branding videos', ms: 'video personal branding' },
  fashion: { en: 'fashion videos', ms: 'video fesyen' },
  testimonial: { en: 'testimonial videos', ms: 'video testimoni' },
  'comedy-skit': { en: 'comedy skit videos', ms: 'video comedy skit' },
  trendy: { en: 'trendy videos', ms: 'video trendy' },
  'behind-the-scenes': { en: 'behind-the-scenes videos', ms: 'video behind the scene' },
  languages: { en: 'multi-language videos', ms: 'video pelbagai bahasa' },
};

export const PORTFOLIO_READY = LANDING_PORTFOLIO.some((c) => c.videos.length > 0);

// BrandKraf's reshoot guarantee (confirmed by BrandKraf on 2026-12-03): any video the
// client isn't happy with is filmed again once at no extra charge, if they ask within
// `days` of delivery. The page states it beside the packages and repeats it near the
// Enquire buttons.
export const RESHOOT_GUARANTEE = { days: 7 };

// A real, time-limited offer on the ads page: BrandKraf's year-end promo (set
// 2026-12-03). Everyone who confirms a package before `endsAt` (Malaysia time) gets
// `bonus` extra videos in their first month, by package id. The page shows it beside
// the packages and the closing button with the days left, and drops it by itself once
// it ends. Set to null when no offer runs. Don't move the date just to keep the
// urgency: the deadline has to be true.
export const LANDING_OFFER = {
  endsAt: '2026-12-31T23:59:59+08:00',
  bonus: { starter: 4, growth: 12 },
};

// Whole days left in LANDING_OFFER (1 on its last day), or 0 when none is running.
export function offerDaysLeft(now = Date.now()) {
  const end = LANDING_OFFER ? Date.parse(LANDING_OFFER.endsAt) : NaN;
  if (!Number.isFinite(end) || end <= now) return 0;
  return Math.ceil((end - now) / 86400000);
}

// The offer's last day, e.g. "31 Disember" / "31 December" (Malaysia time).
export function offerEndLabel(lang) {
  if (!LANDING_OFFER) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-MY', {
      day: 'numeric',
      month: 'long',
      timeZone: 'Asia/Kuala_Lumpur',
    }).format(new Date(LANDING_OFFER.endsAt));
  } catch {
    return '';
  }
}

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

// The WhatsApp message from the portfolio (the button under it and the video player):
// it names the category, or the video's language, the lead was watching, so sales can
// reply with examples of that kind.
export function portfolioMessage(lang, categoryId, videoLang) {
  const language = VIDEO_LANGUAGES[videoLang];
  const topic = (language && language.videos) || PORTFOLIO_TOPICS[categoryId];
  if (!topic) return enquiryMessage(lang);
  return lang === 'ms'
    ? `Hi BrandKraf! Saya dah tengok ${topic.ms} dalam portfolio anda, nak buat video macam ni untuk brand saya.`
    : `Hi BrandKraf! I saw your ${topic.en} and I'd like videos like these for my brand.`;
}
