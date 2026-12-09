import React from 'react';

// Page-scoped styles for the ads landing page: keyframes and effects Tailwind
// can't express on its own. Every class is prefixed `lp-` so nothing leaks into the
// rest of the site. All motion is switched off for prefers-reduced-motion.

// Page background (also the body's, so iOS overscroll doesn't flash white).
export const PAGE_BG = '#07070c';

// Accent typeface for emphasis words (self-hosted, @font-face in src/index.css).
export const SERIF = { fontFamily: "'Instrument Serif', ui-serif, Georgia, serif" };

// Effects here stay cheap for iPhone Safari: no CSS filters, backdrop blur or SVG
// filters (it draws those slowly, in software, and they made the page crawl there).
// Glows are radial gradients (Glow in primitives.jsx); motion is transform/opacity.
const CSS = `
@keyframes lp-marquee { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
@keyframes lp-marquee-rev { from { transform: translate3d(-50%,0,0); } to { transform: translate3d(0,0,0); } }
@keyframes lp-shine { 0% { transform: translateX(-160%) skewX(-20deg); } 55%, 100% { transform: translateX(320%) skewX(-20deg); } }
@keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
@keyframes lp-spin { to { transform: rotate(360deg); } }
@keyframes lp-slide { to { transform: translate3d(-50%,0,0); } }
@keyframes lp-dot { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-2px); } }
@keyframes lp-tile { 0% { opacity: .12; transform: scale(.86); } 100% { opacity: 1; transform: scale(1); } }
@keyframes lp-caret { 50% { opacity: 0; } }

/* Even line lengths: no one-word last lines in paragraphs, balanced headlines. */
.lp-root p, .lp-root li, .lp-root dd, .lp-root blockquote { text-wrap: pretty; }
.lp-root h1, .lp-root h2, .lp-root h3 { text-wrap: balance; }

.lp-marquee-track { animation: lp-marquee var(--lp-dur, 40s) linear infinite; }
.lp-marquee-track.lp-rev { animation-name: lp-marquee-rev; }
.lp-marquee:hover .lp-marquee-track, .lp-marquee:focus-within .lp-marquee-track { animation-play-state: paused; }
/* Off screen (useIdleOffscreen): stopped, so the phone can drop the moving layers. */
.lp-marquee[data-idle] .lp-marquee-track, .lp-rim[data-idle]::before { animation: none; }

.lp-shine { position: relative; overflow: hidden; isolation: isolate; }
.lp-shine::after {
  content: ''; position: absolute; inset: -20% auto -20% 0; width: 35%; z-index: 1; pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
  animation: lp-shine 3.6s cubic-bezier(.4,0,.2,1) infinite;
}

.lp-float { animation: lp-float 6s ease-in-out infinite; }
.lp-dot { animation: lp-dot 1.2s ease-in-out infinite; }
.lp-caret { animation: lp-caret 1s step-end infinite; }

/* Cursor spotlight: a soft glow inside the card and a brighter rim on its border,
   both following the pointer (see SpotlightCard). Only where there is a pointer that
   hovers: on phones these layers would never show, but would still cost drawing. */
.lp-spot { position: relative; isolation: isolate; }
@media (hover: hover) {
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
}

/* Rotating gradient rim (popular package). */
.lp-rim { position: relative; overflow: hidden; isolation: isolate; }
.lp-rim::before {
  content: ''; position: absolute; inset: -60%; z-index: -1;
  background: conic-gradient(from 0deg, #2dd4bf, #a855f7, #22d3ee, #c084fc, #2dd4bf);
  animation: lp-spin 7s linear infinite;
}
/* A wide box (the Custom strip): a spinning square would leave its ends uncovered,
   so the colours slide along it instead. Two cycles over 300% of its width; moving
   by half of that is one cycle, so the loop has no seam. */
.lp-rim-wide::before {
  inset: 0 auto 0 0; width: 300%;
  background: linear-gradient(90deg, #2dd4bf, #a855f7, #22d3ee, #c084fc, #2dd4bf, #a855f7, #22d3ee, #c084fc, #2dd4bf);
  animation: lp-slide 9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .lp-marquee-track, .lp-shine::after, .lp-float, .lp-dot, .lp-caret, .lp-rim::before,
  .lp-tile-anim { animation: none !important; }
}
`;

// Raw, not as a text child: the static first screen is rendered on the server
// (src/ssr/landingShell.jsx), which would HTML-escape the quotes and angle brackets —
// and browsers don't unescape inside <style>, so `content: ''` etc. would break
// there. CSS is a constant from this file.
export default function LandingStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
