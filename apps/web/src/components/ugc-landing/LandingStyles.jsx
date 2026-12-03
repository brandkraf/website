import React from 'react';

// Page-scoped styles for the UGC ads landing page: keyframes and effects Tailwind
// can't express on its own. Every class is prefixed `lp-` so nothing leaks into the
// rest of the site. All motion is switched off for prefers-reduced-motion.

// Page background (also the body's, so iOS overscroll doesn't flash white).
export const PAGE_BG = '#07070c';

// Accent typeface for emphasis words (self-hosted, @font-face in src/index.css).
export const SERIF = { fontFamily: "'Instrument Serif', ui-serif, Georgia, serif" };

// Fine film grain, drawn as SVG noise (no image request).
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const CSS = `
@keyframes lp-marquee { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
@keyframes lp-marquee-rev { from { transform: translate3d(-50%,0,0); } to { transform: translate3d(0,0,0); } }
@keyframes lp-shine { 0% { transform: translateX(-160%) skewX(-20deg); } 55%, 100% { transform: translateX(320%) skewX(-20deg); } }
@keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
@keyframes lp-spin { to { transform: rotate(360deg); } }
@keyframes lp-dot { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-2px); } }
@keyframes lp-ping { 0% { box-shadow: 0 0 0 0 rgba(45,212,191,.55); } 100% { box-shadow: 0 0 0 12px rgba(45,212,191,0); } }
@keyframes lp-tile { 0% { opacity: .12; transform: scale(.86); } 100% { opacity: 1; transform: scale(1); } }
@keyframes lp-caret { 50% { opacity: 0; } }

.lp-grain { background-image: ${GRAIN}; background-size: 160px 160px; }

/* Even line lengths: no one-word last lines in paragraphs, balanced headlines. */
.lp-root p, .lp-root li, .lp-root dd, .lp-root blockquote { text-wrap: pretty; }
.lp-root h1, .lp-root h2, .lp-root h3 { text-wrap: balance; }

.lp-marquee-track { animation: lp-marquee var(--lp-dur, 40s) linear infinite; will-change: transform; }
.lp-marquee-track.lp-rev { animation-name: lp-marquee-rev; }
.lp-marquee:hover .lp-marquee-track, .lp-marquee:focus-within .lp-marquee-track { animation-play-state: paused; }

.lp-shine { position: relative; overflow: hidden; isolation: isolate; }
.lp-shine::after {
  content: ''; position: absolute; inset: -20% auto -20% 0; width: 35%; z-index: 1; pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
  animation: lp-shine 3.6s cubic-bezier(.4,0,.2,1) infinite;
}

.lp-float { animation: lp-float 6s ease-in-out infinite; }
.lp-ping { animation: lp-ping 1.8s cubic-bezier(0,0,.2,1) infinite; }
.lp-dot { animation: lp-dot 1.2s ease-in-out infinite; }
.lp-caret { animation: lp-caret 1s step-end infinite; }

/* Cursor spotlight: a soft glow inside the card and a brighter rim on its border,
   both following the pointer (see SpotlightCard). */
.lp-spot { position: relative; isolation: isolate; }
.lp-spot::before, .lp-spot::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  opacity: 0; transition: opacity .35s ease;
}
.lp-spot::before {
  z-index: 0;
  background: radial-gradient(520px circle at var(--lp-x, 50%) var(--lp-y, 0%), rgba(45,212,191,.10), rgba(168,85,247,.06) 35%, transparent 60%);
}
.lp-spot::after {
  z-index: 2; padding: 1px;
  background: radial-gradient(300px circle at var(--lp-x, 50%) var(--lp-y, 0%), rgba(94,234,212,.7), rgba(192,132,252,.45) 40%, transparent 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
}
.lp-spot:hover::before, .lp-spot:hover::after { opacity: 1; }

/* Rotating gradient rim (popular package). */
.lp-rim { position: relative; overflow: hidden; isolation: isolate; }
.lp-rim::before {
  content: ''; position: absolute; inset: -60%; z-index: -1;
  background: conic-gradient(from 0deg, #2dd4bf, #a855f7, #22d3ee, #c084fc, #2dd4bf);
  animation: lp-spin 7s linear infinite;
}

/* Resting 3D depth of the hero phones and chips, where HeroStage tilts the stage
   toward the pointer (desktop, mouse, motion allowed). CSS rather than JS so the
   static first screen in the HTML has it too. */
@media (min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .lp-keep3d { transform-style: preserve-3d; }
  .lp-z { transform: translateZ(var(--lp-z, 0px)); }
}

@media (prefers-reduced-motion: reduce) {
  .lp-marquee-track, .lp-shine::after, .lp-float, .lp-ping, .lp-dot, .lp-caret, .lp-rim::before,
  .lp-tile-anim { animation: none !important; }
}
`;

// Raw, not as a text child: the static first screen is rendered on the server
// (src/ssr/landingShell.jsx), which would HTML-escape the quotes and angle brackets —
// and browsers don't unescape inside <style>, so `content: ''`, the grain's data URL
// etc. would break there. CSS is a constant from this file.
export default function LandingStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
