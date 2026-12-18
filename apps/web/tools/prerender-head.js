#!/usr/bin/env node
/**
 * Head prerender (no headless browser).
 *
 * After `vite build`, this writes a per-route `index.html` for every public,
 * static route with that page's own <title>, meta description, Open Graph tags,
 * Twitter tags, and a per-route <link rel="canonical">. The body stays the SPA
 * shell (#root) — only the <head> is specialised — so all crawlers (Google,
 * Bing, social, AI) get correct per-page metadata without executing JS. The ads
 * landing pages also get their first screen as static HTML (landingShells below).
 *
 * Self-guarding: any error is logged and the process exits 0, so a prerender
 * problem can never break the production build/deploy.
 */
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { OFFICE, OFFICE_POSTAL_ADDRESS, OFFICE_GEO } from '../src/data/office.js';
import { matchAdLanding } from '../src/data/adLandingPages.js';

const SITE = 'https://www.brandkraf.com';
const PRIVATE_PREFIXES = ['/admin', '/admin-login', '/checkout', '/payment', '/media-upload'];

// Reused from generate-llms.js so extraction stays consistent.
const CLEAN = {
  comments: /\/\*[\s\S]*?\*\/|\/\/.*$/gm,
  templateLiterals: /`[\s\S]*?`/g,
  strings: /'[^']*'|"[^"]*"/g,
  jsxExpressions: /\{.*?\}/g,
};
const HELMET_RE = /<Helmet[^>]*?>([\s\S]*?)<\/Helmet>/i;
const TITLE_RE = /<title[^>]*?>\s*([\s\S]*?)\s*<\/title>/i;
// The description runs to the same quote mark that opened it, so an apostrophe inside a
// double-quoted description ("in the driver's seat") does not cut it short.
const DESC_RE = /<meta\s+name=["']description["']\s+content=(["'])(.*?)\1/i;
// Bilingual pages wrap head strings in T('en', 'ms') — extract the English arg
// (the prerendered file lives at the EN URL; /ms is handled client-side).
const T_CALL_RE = /^\{?\s*T\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")\s*,/;
const DESC_T_RE = /<meta\s+name=["']description["']\s+content=\{\s*T\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")\s*,/i;
// Second (Bahasa Melayu) argument of T('en', 'ms') — used for BM-first pages, whose
// plain address shows BM (the ads landing pages in src/data/adLandingPages.js).
const T_CALL_MS_RE = /^\{?\s*T\(\s*(?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")\s*,\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/;
const DESC_T_MS_RE = /<meta\s+name=["']description["']\s+content=\{\s*T\(\s*(?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")\s*,\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/i;

function unescapeJs(s) {
  return s.replace(/\\(['"\\])/g, '$1');
}
// path + element component from a routes.jsx entry: { path: '/x', element: <Comp /> }
const ROUTE_RE = /path:\s*'([^']+)',\s*element:\s*<(\w+)\s*\/>/g;

function cleanText(t) {
  if (!t) return t;
  return t
    .replace(CLEAN.jsxExpressions, '')
    .replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&apos;/g, "'")
    .trim();
}
function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escText(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Recursively map componentBasename -> absolute file path under src/pages
function mapComponents(dir, acc) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) mapComponents(full, acc);
    else if (entry.name.endsWith('.jsx')) acc[entry.name.replace(/\.jsx$/, '')] = full;
  }
  return acc;
}

function isPublicStatic(p) {
  if (p === '*' || p.includes(':')) return false;
  if (PRIVATE_PREFIXES.some((b) => p === b || p.startsWith(b))) return false;
  return true;
}

function extractMeta(file, lang = 'en') {
  const raw = fs.readFileSync(file, 'utf8');
  const helmet = raw.match(HELMET_RE);
  if (!helmet) return {};
  const titleM = helmet[1].match(TITLE_RE);
  const descM = helmet[1].match(DESC_RE);
  const ms = lang === 'ms';

  let title = null;
  if (titleM) {
    const inner = titleM[1].trim();
    const tCall = (ms && inner.match(T_CALL_MS_RE)) || inner.match(T_CALL_RE);
    if (tCall) title = unescapeJs(tCall[1] ?? tCall[2]);
    else if (!/[{}`]/.test(inner)) title = cleanText(inner);
  }

  let desc = null;
  if (descM && !/[{}`]/.test(descM[2])) {
    desc = cleanText(descM[2]);
  } else {
    const descT = (ms && helmet[1].match(DESC_T_MS_RE)) || helmet[1].match(DESC_T_RE);
    if (descT) desc = unescapeJs(descT[1] ?? descT[2]);
  }
  return { title, desc };
}

function buildHtml(template, { title, desc, url, bodyHtml, schema, robots, lang = 'en', headHtml, shellHtml, image }) {
  let html = template;
  // BM-first pages: the static HTML must say so too (crawlers, link previews).
  if (lang === 'ms') {
    html = html.replace('<html lang="en">', '<html lang="ms">');
    html = html.replace(/<meta property="og:locale" content="[^"]*"\s*\/>/, '<meta property="og:locale" content="ms_MY" />');
  }
  // Ads landing pages are noindex — say so in the static HTML too, for crawlers that
  // never run the JS that adds it (Hreflang.jsx).
  if (robots) {
    html = html.replace('</head>', `\t\t<meta name="robots" content="${escAttr(robots)}" />\n\t</head>`);
  }
  if (title) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(title)}</title>`);
    html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escAttr(title)}" />`);
    html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escAttr(title)}" />`);
  }
  if (desc) {
    html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escAttr(desc)}" />`);
    html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escAttr(desc)}" />`);
    html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escAttr(desc)}" />`);
  }
  // A page's own link preview (src/data/adLandingPages.js `ogImage`).
  if (image) {
    const src = SITE + image.src;
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escAttr(src)}" />\n\t\t<meta property="og:image:width" content="1200" />\n\t\t<meta property="og:image:height" content="630" />`,
    );
    html = html.replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escAttr(image.alt)}" />`);
    html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escAttr(src)}" />`);
  }
  // Per-route og:url + canonical
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escAttr(url)}" />`);
  const canonicalTag = `<link rel="canonical" href="${escAttr(url)}" />`;
  const commentRe = /<!--\s*No hard-coded canonical[\s\S]*?-->/;
  const existingCanonicalRe = /<link rel="canonical" href="[^"]*"\s*\/>/;
  if (commentRe.test(html)) html = html.replace(commentRe, canonicalTag);
  // Replace (not skip) an existing canonical so reruns over an already-processed
  // template stay correct instead of stamping the home canonical on every page.
  else if (existingCanonicalRe.test(html)) html = html.replace(existingCanonicalRe, canonicalTag);
  else html = html.replace('</head>', `\t\t${canonicalTag}\n\t</head>`);

  // Per-route structured data. index.html carries only the site-wide
  // ProfessionalService node, so without this a crawler sees no Service,
  // BreadcrumbList, FAQPage or BlogPosting markup for the actual page.
  if (schema) {
    const ld = '<script type="application/ld+json" data-prerendered="1">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>';
    html = html.replace('</head>', '\t\t' + ld + '\n\t</head>');
  }

  // Real body content for crawlers. Until now every page shipped
  // <div id="root"></div> with zero text, so Google ranked these pages on their
  // title tag alone — visible in Search Console as a 25-35 position gap between
  // queries matching the title and queries matching only body copy.
  //
  // Safe because main.jsx uses ReactDOM.createRoot (NOT hydrateRoot): React
  // discards the container's children on mount, so there is no hydration
  // mismatch. This markup serves crawlers and first paint only.
  if (bodyHtml) {
    html = html.replace('<div id="root"></div>', '<div id="root">' + bodyHtml + '</div>');
  }

  // Ads landing pages: preloads and fonts for their first screen, and that screen
  // itself as real, styled HTML just BEFORE #root (see landingShells below).
  if (headHtml) html = html.replace('</head>', headHtml + '\n\t</head>');
  if (shellHtml) html = html.replace('<div id="root">', shellHtml + '<div id="root">');
  return html;
}


// ---------- ads landing pages: first screen without waiting for JavaScript ----------
// On a slow phone these pages showed nothing for seconds, until all of the app's
// JavaScript had loaded and run. So the header + hero are rendered here, from the
// same React components (src/ssr/landingShell.jsx), into <div id="lp-shell"> laid
// over the top of the page: the browser paints it as soon as the HTML and CSS arrive,
// and the page swaps in its live copy when it mounts
// (src/components/ugc-landing/staticShell.js). Outside #root on purpose: React would
// replace anything inside it with the route's loading spinner first.
async function landingShells(cwd, routePaths) {
  const shells = new Map();
  if (!routePaths.length) return shells;
  const { createServer } = await import('vite');
  const { default: react } = await import('@vitejs/plugin-react');
  const server = await createServer({
    configFile: false,
    root: cwd,
    logLevel: 'error',
    resolve: { alias: { '@': path.join(cwd, 'src') }, extensions: ['.jsx', '.js', '.json'] },
    plugins: [react()],
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  // React Router's layout effects warn when rendered on the server; they don't
  // apply to static markup, so keep them out of the build log.
  const error = console.error;
  console.error = (msg, ...rest) => {
    if (typeof msg === 'string' && msg.includes('useLayoutEffect does nothing on the server')) return;
    error(msg, ...rest);
  };
  try {
    const { renderLandingShell } = await server.ssrLoadModule('/src/ssr/landingShell.jsx');
    for (const p of routePaths) shells.set(p, renderLandingShell(p));
  } finally {
    console.error = error;
    await server.close();
  }
  return shells;
}

// <link rel="modulepreload"> for a lazy page's chunk and everything it imports, so
// the browser fetches them alongside the entry script instead of only after it has
// run (entry → page chunk → its imports was three round trips on a slow phone).
function pagePreloads(distDir, template, component) {
  const entry = template.match(/<script type="module"[^>]*src="\/assets\/([^"]+\.js)"/);
  if (!entry) return '';
  const assets = path.join(distDir, 'assets');
  const read = (f) => fs.readFileSync(path.join(assets, f), 'utf8');
  const lazy = read(entry[1]).match(new RegExp(`import\\(\\s*[\`'"]\\./(${component}-[\\w-]+\\.js)[\`'"]\\s*\\)`));
  if (!lazy) return '';
  const inHtml = new Set([...template.matchAll(/\/assets\/([^"]+\.js)"/g)].map((m) => m[1]));
  const found = [];
  const queue = [lazy[1]];
  while (queue.length) {
    const f = queue.shift();
    if (inHtml.has(f) || found.includes(f) || !fs.existsSync(path.join(assets, f))) continue;
    found.push(f);
    // Static imports only (`from"./x.js"`, `import"./x.js"`), not import("./x.js").
    for (const m of read(f).matchAll(/(?:\bfrom|\bimport)\s*["'`]\.\/([\w.-]+\.js)["'`]/g)) queue.push(m[1]);
  }
  return found.map((f) => `\t\t<link rel="modulepreload" crossorigin href="/assets/${f}" />`).join('\n');
}

// The landing hero's accent face (@font-face in src/index.css), fetched straight away
// like the site font in index.html, so its headline doesn't reflow when it arrives.
const LANDING_FONTS = '\t\t<link rel="preload" href="/fonts/instrument-serif-v5-italic-latin.woff2" as="font" type="font/woff2" crossorigin />';

// The stylesheet's @font-face rules again, with font-display: block instead of swap,
// for the ads landing pages only (later rules win). Those pages paint a static copy
// of their first screen, then React swaps in an identical live one. With swap, the
// static copy's first frame can still use the fallback font, whose text is smaller,
// so Chrome counts the live copy as new, larger content and reports the main content
// (LCP) only once it appears: about 3.5s instead of 2.1s on a throttled phone. The
// fonts are preloaded, so blocking costs a frame or two, not seconds.
function landingFontFaces(distDir, template) {
  const css = template.match(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"/);
  if (!css) return '';
  const rules = fs.readFileSync(path.join(distDir, 'assets', css[1]), 'utf8').match(/@font-face\s*\{[^}]*\}/g) || [];
  const blocking = rules.filter((r) => /font-display:\s*swap/.test(r)).map((r) => r.replace(/font-display:\s*swap/, 'font-display:block'));
  return blocking.length ? `\t\t<style>${blocking.join('')}</style>` : '';
}


// ---------- crawler-visible body builders ----------
// Plain semantic HTML (no Tailwind classes): React throws this away on mount, so
// it only needs to be correct for crawlers and readable for a split-second first
// paint. Keeping it class-free also keeps the flat files small.
const para = (t) => (t ? '<p>' + escText(t) + '</p>' : '');

function faqBlock(faqs) {
  if (!faqs || !faqs.length) return '';
  return '<section><h2>Frequently asked questions</h2>' +
    faqs.map((f) => '<h3>' + escText(f.question) + '</h3>' + para(f.answer)).join('') +
    '</section>';
}

function locationBody(loc) {
  const sections = (loc.sections || [])
    .map((sec) => '<section><h2>' + escText(sec.heading) + '</h2>' +
      (sec.paragraphs || []).map(para).join('') + '</section>')
    .join('');
  return '<main><article>' +
    '<h1>Digital Marketing Agency in ' + escText(loc.city) + '</h1>' +
    '<p><strong>' + escText(loc.city) + ', ' + escText(loc.state || 'Malaysia') + '</strong></p>' +
    para(loc.intro) +
    '<section><h2>Marketing built for ' + escText(loc.city) + '</h2>' + para(loc.localContext) + '</section>' +
    sections +
    faqBlock(loc.faqs) +
    '</article></main>';
}

function locationSchema(loc, url) {
  const main = loc.hq
    ? {
        '@type': 'ProfessionalService',
        name: 'BrandKraf',
        description: loc.metaDescription,
        url,
        telephone: '+60-3-9134-3603',
        email: 'admin@brandkraf.com',
        priceRange: 'RM1,500 - RM15,000',
        address: OFFICE_POSTAL_ADDRESS,
        geo: OFFICE_GEO,
        hasMap: OFFICE.mapsUrl,
      }
    : {
        '@type': 'Service',
        serviceType: 'Digital Marketing',
        name: 'Digital Marketing Agency in ' + loc.city,
        url,
        areaServed: { '@type': 'City', name: loc.city },
        provider: { '@type': 'Organization', name: 'BrandKraf', url: SITE, telephone: '+60-3-9134-3603' },
      };
  const graph = [main, {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Digital Marketing in ' + loc.city, item: url },
    ],
  }];
  if (loc.faqs && loc.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: loc.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function guideBody(c) {
  const list = (c.articleSlugs || []).length
    ? '<section><h2>In this guide</h2><ul>' +
      c.articleSlugs.map((s) => '<li><a href="/blog/' + s + '">' + escText(s.replace(/-/g, ' ')) + '</a></li>').join('') +
      '</ul></section>'
    : '';
  return '<main><article><h1>' + escText(c.title) + '</h1>' +
    para(c.tagline) + para(c.overview) + list + '</article></main>';
}

function blogBody(post) {
  // post.content is HTML authored for this site.
  return '<main><article><h1>' + escText(post.title) + '</h1>' +
    para(post.excerpt) + (post.content || '') + '</article></main>';
}

function blogSchema(post, url) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt || undefined,
        datePublished: post.published_date || undefined,
        inLanguage: 'en-MY',
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: { '@type': 'Organization', name: 'BrandKraf', url: SITE },
        publisher: { '@type': 'Organization', name: 'BrandKraf', url: SITE },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

async function main() {
  const cwd = process.cwd();
  const distDir = path.join(cwd, '..', '..', 'dist', 'apps', 'web');
  const indexPath = path.join(distDir, 'index.html');
  const routesFile = path.join(cwd, 'src', 'routes.jsx');
  const pagesDir = path.join(cwd, 'src', 'pages');

  if (!fs.existsSync(indexPath)) { console.warn('[prerender] dist/index.html not found, skipping'); return; }
  if (!fs.existsSync(routesFile)) { console.warn('[prerender] routes.jsx not found, skipping'); return; }

  const template = fs.readFileSync(indexPath, 'utf8');
  // Strip line comments so a route-shaped doc example can't produce a phantom page.
  const appSrc = fs.readFileSync(routesFile, 'utf8').replace(/^\s*\/\/.*$/gm, '');
  const components = mapComponents(pagesDir, {});

  // SPA fallback shell (spa.html): served for routes with no flat file (/ms/*,
  // client-only paths). It must carry NO canonical — index.html gets the home
  // canonical baked in, and serving that for every fallback route put two
  // conflicting canonicals on each /ms page (static home + Helmet's own).
  const spaHtml = template
    .replace(/<!--\s*No hard-coded canonical[\s\S]*?-->/, '')
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, ''); // rerun-safety: template may already be processed
  fs.writeFileSync(path.join(distDir, 'spa.html'), spaHtml, 'utf8');

  // Static first screens + preloads for the ads landing pages (never fatal: without
  // them the pages still work, they just paint later).
  const adRoutes = [...appSrc.matchAll(ROUTE_RE)].filter(([, p]) => isPublicStatic(p) && matchAdLanding(p));
  let shells = new Map();
  try {
    // Only pages flagged `shell` (src/data/adLandingPages.js): the static screen is the
    // UGC page's own header and hero.
    shells = await landingShells(cwd, [...new Set(adRoutes.map(([, p]) => p).filter((p) => matchAdLanding(p).page.shell))]);
    console.log(`[prerender] ads landing first screens: ${shells.size}`);
  } catch (err) {
    console.warn('[prerender] ads landing first screens skipped:', err && err.message);
  }
  let landingFaces = '';
  try {
    landingFaces = landingFontFaces(distDir, template);
  } catch (err) {
    console.warn('[prerender] landing font rules skipped:', err && err.message);
  }
  const preloads = new Map();
  for (const [, , component] of adRoutes) {
    if (preloads.has(component)) continue;
    try {
      preloads.set(component, pagePreloads(distDir, template, component));
    } catch (err) {
      console.warn(`[prerender] preloads for ${component} skipped:`, err && err.message);
      preloads.set(component, '');
    }
  }

  const seen = new Set();
  let written = 0;
  let m;
  while ((m = ROUTE_RE.exec(appSrc)) !== null) {
    const routePath = m[1];
    const component = m[2];
    if (!isPublicStatic(routePath) || seen.has(routePath)) continue;
    seen.add(routePath);

    const file = components[component];
    // ALWAYS write a per-route file — even with no title/desc, it carries the
    // correct canonical/og:url, and it guarantees every route directory has an
    // index.html (a directory without one returns 403 on LiteSpeed/Apache).
    const ad = matchAdLanding(routePath);
    const pageLang = ad ? ad.lang : 'en';
    const { title, desc } = file ? extractMeta(file, pageLang) : {};

    const url = SITE + (routePath === '/' ? '' : routePath);
    const robots = ad ? 'noindex,follow' : null;
    const headHtml = ad ? [preloads.get(component), LANDING_FONTS, landingFaces].filter(Boolean).join('\n') : null;
    const shellHtml = ad ? shells.get(routePath) : null;
    const image = ad && ad.page.ogImage ? ad.page.ogImage[pageLang] : null;
    const html = buildHtml(template, { title, desc, url, robots, lang: pageLang, headHtml, shellHtml, image });

    // Flat files (`contact.html`), NOT directories (`contact/index.html`): a real
    // directory makes the server 301 to a trailing-slash URL, contradicting our
    // non-slash canonicals and splitting signals in Search Console. The .htaccess
    // serves `/$1.html` for extensionless URLs, so /contact returns 200 directly.
    const outPath = routePath === '/'
      ? indexPath
      : path.join(distDir, `${routePath.replace(/^\//, '')}.html`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    written++;
  }

  // Dynamic routes (locations, guides, blog) are invisible to the routes.jsx loop
  // above, but their head data is reachable at build time — pure data modules for
  // locations/guides, Supabase REST for blog posts. Prerendering real titles/
  // descriptions/canonicals means crawlers index these without rendering JS.
  const writeFlat = (routePath, title, desc, bodyHtml, schema) => {
    const url = SITE + routePath;
    const html = buildHtml(template, { title, desc, url, bodyHtml, schema });
    const outPath = path.join(distDir, `${routePath.replace(/^\//, '')}.html`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    written++;
  };

  try {
    const dataUrl = pathToFileURL(path.join(cwd, 'src', 'data', 'locations.js')).href;
    const { locations } = await import(dataUrl);
    for (const loc of locations) {
      const lp = `/digital-marketing-agency/${loc.slug}`;
      writeFlat(lp, loc.metaTitle, loc.metaDescription, locationBody(loc), locationSchema(loc, SITE + lp));
    }
  } catch (err) {
    console.warn('[prerender] location pages skipped:', err && err.message);
  }

  try {
    const dataUrl = pathToFileURL(path.join(cwd, 'src', 'data', 'clusters.js')).href;
    const { clusters } = await import(dataUrl);
    for (const c of clusters) {
      writeFlat(`/guides/${c.slug}`, c.metaTitle, c.metaDescription, guideBody(c));
    }
  } catch (err) {
    console.warn('[prerender] guide pages skipped:', err && err.message);
  }

  // Blog posts: same Supabase REST fetch as generate-sitemap.js. Title format
  // mirrors BlogDetailPage's Helmet (`${title} | BrandKraf Blog`), excerpt = description.
  try {
    const SUPABASE_URL = 'https://xweoognqlpvafyxhzvgz.supabase.co';
    const ANON =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh3ZW9vZ25xbHB2YWZ5eGh6dmd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NDE0NjcsImV4cCI6MjA5NzQxNzQ2N30.SgeHayMBuaBraN2BjYmXr475AVFpnvSOLyYlRgm-2Rc';
    const res = await fetch(`${SUPABASE_URL}/rest/v1/blog_posts?select=slug,title,excerpt,content,published_date&published=eq.true`, {
      headers: { apikey: ANON, Authorization: `Bearer ${ANON}` },
    });
    if (res.ok) {
      const posts = await res.json();
      for (const post of posts) {
        if (!post.slug) continue;
        const bp = `/blog/${post.slug}`;
        writeFlat(bp, post.title, post.excerpt || null, blogBody(post), blogSchema(post, SITE + bp));
      }
      console.log(`[prerender] blog posts prerendered: ${posts.length}`);
    } else {
      console.warn(`[prerender] blog fetch returned ${res.status}; skipped`);
    }
  } catch (err) {
    console.warn('[prerender] blog pages skipped:', err && err.message);
  }

  console.log(`[prerender] wrote ${written} per-route HTML files`);
}

main()
  .catch((err) => console.error('[prerender] non-fatal error:', err && err.message))
  .finally(() => process.exit(0));
