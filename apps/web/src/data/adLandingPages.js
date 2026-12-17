// Standalone pages without site navigation: the ads landing page, built for paid
// traffic, and the sales kit.
//  - BM-first: the plain address is the Bahasa Melayu page (the one ads link to) and
//    the English version lives under /en — the reverse of the rest of the site, where
//    English is the default and BM sits under /ms. LanguageContext, LanguageToggle and
//    the prerenderer all read the language from here.
//  - noindexed (Hreflang.jsx + tools/prerender-head.js) and left out of the sitemap
//    (tools/generate-sitemap.js), so they never compete with the main service pages
//    in search;
//  - the global floating WhatsApp button is hidden on them (App.jsx), because they
//    carry their own "Enquire Now" bar.
//
// `shell`: the page's first screen is also built into its HTML at build time
// (src/ssr/landingShell.jsx renders the UGC page's header and hero), so phones paint
// it before any JavaScript. Only the UGC ads page has one.
//
// /sales-kit is the sales team's presentation (src/pages/SalesKitPage.jsx): opened
// from a link in client meetings, so it gets the same treatment (noindex, no sitemap,
// no floating WhatsApp button) without being an ads page. Its contact clicks are
// often the sales team's own, in the meeting: `leadEvent` records them under their
// own GA4 event instead of as ad leads (src/lib/track.js).
//
// `ads`: the page ads send traffic to: it loads the ad tags and Microsoft Clarity and
// logs WhatsApp taps with their ad source (src/lib/adTracking.js).
//
// `ogImage`: the page's own link preview (WhatsApp, Facebook, LinkedIn), per language,
// written into its HTML by tools/prerender-head.js. 1200×630.
//
// /pitch-deck is the investor presentation (src/pages/PitchDeckPage.jsx), sent by the
// founder as a link: English only (`ms: null`, so no language toggle), noindexed, out of
// the sitemap, no ad tags. index.html also switches Google Analytics off on it, so an
// investor's name in a personal link (?for=) never reaches Google.
export const AD_LANDING_PAGES = [
  { ms: '/ugc-landing-page', en: '/en/ugc-landing-page', shell: true, ads: true },
  {
    ms: '/sales-kit',
    en: '/en/sales-kit',
    leadEvent: 'sales_kit_contact',
    ogImage: {
      ms: { src: '/sales-kit-media/og-ms.jpg', alt: 'BrandKraf: presentation syarikat' },
      en: { src: '/sales-kit-media/og-en.jpg', alt: 'BrandKraf: company presentation' },
    },
  },
  {
    ms: null,
    en: '/pitch-deck',
    leadEvent: 'pitch_deck_contact',
    ogImage: { en: { src: '/pitch-deck-media/og.jpg', alt: 'BrandKraf: investor presentation' } },
  },
];

// Every route path the ads pages are served on (BM and EN; an English-only page has
// no BM path).
export const AD_LANDING_PATHS = AD_LANDING_PAGES.flatMap((p) => [p.ms, p.en]).filter(Boolean);

// The ads page a pathname belongs to, and which language it shows — or null. The /ms
// mirror that App.jsx creates for every route resolves to the same page.
export function matchAdLanding(pathname) {
  const unprefixed = pathname === '/ms' ? '/' : pathname.startsWith('/ms/') ? pathname.slice(3) : pathname;
  const base = unprefixed.replace(/\/+$/, '') || '/';
  for (const page of AD_LANDING_PAGES) {
    if (base === page.ms) return { page, lang: 'ms' };
    if (base === page.en) return { page, lang: 'en' };
  }
  return null;
}

export const isAdLandingPath = (pathname) => matchAdLanding(pathname) !== null;
