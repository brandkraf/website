import { LANDING_PORTFOLIO } from '@/data/ugcLanding.js';
import { UGC_CUSTOM, UGC_PACKAGES } from '@/data/ugcPackages.js';

// A sales kit presentation prepared for one client lives in its address:
//   /sales-kit?client=Kagumi&cat=product&pkg=growth&rep=Aiman
// `client`: the client's brand (greets them on the cover, named in their WhatsApp
// message); `cat`: the portfolio category to open on; `pkg`: the package to recommend;
// `rep`: the presenter (named in the message, so the lead is theirs). Nothing is
// stored anywhere: the link is the preparation, and the one to send after the meeting.
// Read by SalesKitPage.jsx (usePrep in components/sales-kit/prepare.jsx) and by the
// presenter notes window.

export const PREP_KEYS = ['client', 'cat', 'pkg', 'rep'];
const MAX = 60;

export const CATEGORY_OPTIONS = LANDING_PORTFOLIO.filter((c) => c.videos.length > 0);
export const PACKAGE_OPTIONS = [...UGC_PACKAGES, UGC_CUSTOM];

const clean = (s) => (s || '').replace(/\s+/g, ' ').trim().slice(0, MAX);

export function readPrep(search) {
  const p = new URLSearchParams(search || '');
  const cat = p.get('cat');
  const pkg = p.get('pkg');
  return {
    client: clean(p.get('client')),
    rep: clean(p.get('rep')),
    cat: CATEGORY_OPTIONS.some((c) => c.id === cat) ? cat : '',
    pkg: PACKAGE_OPTIONS.some((k) => k.id === pkg) ? pkg : '',
  };
}

export const isPrepared = (prep) => PREP_KEYS.some((k) => Boolean(prep[k]));

// The address's query for a preparation (other parameters kept).
export function prepSearch(search, prep) {
  const p = new URLSearchParams(search || '');
  PREP_KEYS.forEach((k) => {
    const v = clean(prep[k]);
    if (v) p.set(k, v);
    else p.delete(k);
  });
  const s = p.toString();
  return s ? `?${s}` : '';
}

export const packageOf = (id) => PACKAGE_OPTIONS.find((k) => k.id === id) || null;
export const categoryOf = (id) => CATEGORY_OPTIONS.find((c) => c.id === id) || null;

export function packageName(id, lang) {
  const k = packageOf(id);
  return k ? k.name[lang] || k.name.en : '';
}

export function categoryName(id, lang) {
  const c = categoryOf(id);
  return c ? (lang === 'ms' ? c.ms : c.en) : '';
}

// The preparation in words, for the presenter's eyes (notes window, agenda).
export function prepSummary(prep, lang) {
  const ms = lang === 'ms';
  const parts = [];
  if (prep.client) parts.push(`Client: ${prep.client}`);
  if (prep.cat) parts.push(`${ms ? 'Video dulu' : 'Videos first'}: ${categoryName(prep.cat, lang)}`);
  if (prep.pkg) parts.push(`${ms ? 'Cadangan' : 'Recommend'}: ${packageName(prep.pkg, lang)}`);
  if (prep.rep) parts.push(`${ms ? 'Pembentang' : 'Presenter'}: ${prep.rep}`);
  return parts;
}
