import React from 'react';

// Styles the investor deck (src/pages/PitchDeckPage.jsx) adds to the landing page's
// and the sales kit's, prefixed `pd-`:
//  - the cover's wall of video posters, drifting up and down (paused off screen and
//    for reduced motion);
//  - hatching for figures still to come, a forecast and a year not yet closed;
//  - present mode (full screen on a laptop or TV, data-sk-fs): one slide, one screen,
//    no overlap between slides, detail lines (data-detail) left out and everything
//    shown at once; present.js scales each slide to fit (data-pd-measure while it
//    measures);
//  - print: "Save as PDF" (or Ctrl+P) gives one slide per 16:9 page (present.js scales
//    each to fit its page), dark as on screen, without the presenter controls, and with
//    every block that never scrolled into view shown (Reveal's data-reveal), and the
//    investor's name, the date, a page number and "Private and confidential" at the
//    foot of each slide. The deal slide carries the disclaimer, so the page footer
//    that repeats it is left out.
const CSS = `
@keyframes pd-rise { from { transform: translate3d(0,0,0); } to { transform: translate3d(0,-50%,0); } }
@keyframes pd-fall { from { transform: translate3d(0,-50%,0); } to { transform: translate3d(0,0,0); } }
.pd-col { animation: pd-rise var(--pd-dur, 90s) linear infinite; }
.pd-col[data-dir="down"] { animation-name: pd-fall; }
.pd-wall[data-idle] .pd-col, .pd-wall[data-paused] .pd-col { animation-play-state: paused; }
.pd-root h1, .pd-root h2 { text-wrap: balance; }
@media screen and (min-width: 1024px) {
  .pd-root[data-sk-fs] main > section[data-slide] { margin-top: 0; border-radius: 0; padding-top: 6vh; padding-bottom: 6vh; min-height: 100vh; }
  .pd-root[data-sk-fs] [data-detail], .pd-root[data-sk-fs] .pd-intro-detail > p { display: none !important; }
  .pd-root[data-sk-fs] [data-reveal] { opacity: 1 !important; transform: none !important; }
  .pd-root[data-pd-measure] main > section[data-slide] { min-height: 0 !important; }
}
.pd-todo { background-image: repeating-linear-gradient(135deg, rgba(255,255,255,.06) 0 6px, transparent 6px 12px); }
.pd-hatch { background-image: repeating-linear-gradient(135deg, rgba(255,255,255,.32) 0 2px, transparent 2px 7px); }
@media (prefers-reduced-motion: reduce) {
  .pd-col { animation: none; }
}
@media print {
  @page { size: 1440px 810px; margin: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  html, body { background: #07070c !important; }
  .sk-chrome, .pd-noprint, .pd-intro-noprint > p, .pd-root > footer { display: none !important; }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
  .pd-col, .lp-marquee-track, .lp-shine::after { animation: none !important; }
  .pd-root main > section[data-slide] {
    break-before: page; break-inside: avoid; display: flex !important; flex-direction: column; justify-content: center;
    height: 810px !important; min-height: 0 !important; overflow: hidden; margin-top: 0 !important; border-radius: 0 !important;
    padding-top: 40px !important; padding-bottom: 64px !important;
  }
  .pd-root main > section[data-slide]:first-child { break-before: auto; }
  .pd-print-footer { display: flex !important; }
  /* Gradient-filled words leave a hairline box around them in a PDF: solid teal there. */
  .pd-root .bg-clip-text { background-image: none !important; color: #5eead4 !important; -webkit-text-fill-color: #5eead4; }
}
/* The print layout's rules while present.js measures the slides for print (one page each,
   1440px wide), whether the browser is still on screen rules or already on print rules. */
.pd-root[data-pd-measure-print] { width: 1440px !important; }
.pd-root[data-pd-measure-print] main > section[data-slide] { height: auto !important; min-height: 0 !important; overflow: visible !important; padding-top: 40px !important; padding-bottom: 64px !important; }
.pd-root[data-pd-measure-print] .pd-noprint, .pd-root[data-pd-measure-print] .pd-intro-noprint > p { display: none !important; }
`;

export default function PitchStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
