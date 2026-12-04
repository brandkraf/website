import React from 'react';

// Styles the sales kit adds to the landing page's (LandingStyles.jsx), prefixed `sk-`:
// the cover's upward-drifting video columns, and presenter controls that fade while
// the mouse rests (data-sk-idle, set by the page from useIdle) and, in full screen,
// take the mouse pointer with them. Keyboard focus on a control (not a mouse click on
// it) keeps its bar showing.
const CSS = `
@keyframes sk-up { from { transform: translate3d(0,0,0); } to { transform: translate3d(0,-50%,0); } }
@keyframes sk-down { from { transform: translate3d(0,-50%,0); } to { transform: translate3d(0,0,0); } }
.sk-col-track { animation: sk-up var(--sk-dur, 60s) linear infinite; }
.sk-col-track.sk-rev { animation-name: sk-down; }
.lp-marquee[data-idle] .sk-col-track { animation: none; }
.sk-chrome { transition: opacity .45s ease, transform .45s ease; }
.sk-root[data-sk-idle] .sk-bottom { opacity: 0; transform: translateY(12px); }
.sk-root[data-sk-idle][data-sk-fs] .sk-top { opacity: 0; transform: translateY(-12px); }
.sk-root[data-sk-idle][data-sk-fs] { cursor: none; }
.sk-root[data-sk-idle] .sk-chrome:hover { opacity: 1; transform: none; }
.sk-root[data-sk-idle] .sk-chrome:has(:focus-visible) { opacity: 1; transform: none; }
@supports not selector(:has(*)) { .sk-root[data-sk-idle] .sk-chrome:focus-within { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .sk-col-track { animation: none !important; }
}
`;

export default function SalesKitStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
