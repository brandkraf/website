import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '@/contexts/LanguageContext.jsx';
import LandingStyles, { PAGE_BG } from '@/components/ugc-landing/LandingStyles.jsx';
import LandingHeader from '@/components/ugc-landing/LandingHeader.jsx';
import LandingHero from '@/components/ugc-landing/LandingHero.jsx';
import { SHELL_ID } from '@/components/ugc-landing/staticShell.js';

// Build-time only (tools/prerender-head.js): the first screen of an ads landing page
// as static HTML, placed just before #root. Phones paint it as soon as the HTML and
// CSS arrive; the page swaps in its live copy when it mounts (staticShell.js). Same
// wrapper as UGCLandingPage, so the two line up exactly. Its links are plain <a>s,
// so "Enquire Now" (WhatsApp) and the language switch work before any JavaScript.
//
// It lies OVER the top of the page (absolute) rather than in the flow above #root:
// #root then never moves, so the swap is not a layout shift — and the app's loading
// spinner, which mounts first, stays hidden underneath.
export function renderLandingShell(pathname) {
  const markup = renderToStaticMarkup(
    <MemoryRouter initialEntries={[pathname]}>
      <LanguageProvider>
        <div className="lp-root min-h-screen overflow-x-clip text-white antialiased" style={{ backgroundColor: PAGE_BG }}>
          <LandingStyles />
          <LandingHeader />
          <main>
            <LandingHero shell />
          </main>
        </div>
      </LanguageProvider>
    </MemoryRouter>,
  );
  // Dark body until the page takes over (it sets the same colour itself), so the
  // loading area below the static hero isn't white.
  return `<div id="${SHELL_ID}" style="position:absolute;top:0;left:0;right:0;z-index:40"><style>body{background-color:${PAGE_BG}}</style>${markup}</div>`;
}
