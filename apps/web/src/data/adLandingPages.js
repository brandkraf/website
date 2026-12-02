// Standalone ads landing pages: no site navigation, built for paid traffic.
//  - BM-first: the plain address is the Bahasa Melayu page (the one ads link to) and
//    the English version lives under /en — the reverse of the rest of the site, where
//    English is the default and BM sits under /ms. LanguageContext, LanguageToggle and
//    the prerenderer all read the language from here.
//  - noindexed (Hreflang.jsx + tools/prerender-head.js) and left out of the sitemap
//    (tools/generate-sitemap.js), so they never compete with the main service pages
//    in search;
//  - the global floating WhatsApp button is hidden on them (App.jsx), because they
//    carry their own "Enquire Now" bar.
export const AD_LANDING_PAGES = [{ ms: '/ugc-landing-page', en: '/en/ugc-landing-page' }];

// Every route path the ads pages are served on (BM and EN).
export const AD_LANDING_PATHS = AD_LANDING_PAGES.flatMap((p) => [p.ms, p.en]);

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
