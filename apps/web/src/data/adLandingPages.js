// Standalone ads landing pages: no site navigation, built for paid traffic.
//  - noindexed (Hreflang.jsx + tools/prerender-head.js) and left out of the sitemap
//    (tools/generate-sitemap.js), so they never compete with the main service pages
//    in search;
//  - the global floating WhatsApp button is hidden on them (App.jsx), because they
//    carry their own "Enquire Now" bar.
// Paths are the English base path; the /ms twin is covered automatically.
export const AD_LANDING_PATHS = ['/ugc'];

export function isAdLandingPath(pathname) {
  const base = pathname === '/ms' ? '/' : pathname.startsWith('/ms/') ? pathname.slice(3) : pathname;
  return AD_LANDING_PATHS.includes(base.replace(/\/+$/, '') || '/');
}
