import React from 'react';

// Styles the sales kit adds to the landing page's (LandingStyles.jsx), prefixed `sk-`:
// the cover's upward-drifting video columns, presenter controls that fade while the
// mouse rests (data-sk-idle, set by the page from useIdle) and, in full screen, take
// the mouse pointer with them (keyboard focus on a control, not a mouse click on it,
// keeps its bar showing), the jingle slide's little equaliser, and the website slide's
// page frames: with a mouse, hovering scrolls the whole page down slowly; on touch
// screens the frame scrolls by hand.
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
@keyframes sk-eq { from { height: 25%; } to { height: 100%; } }
.sk-eq span { width: 2px; height: 40%; border-radius: 1px; background: currentColor; animation: sk-eq .5s ease-in-out infinite alternate; }
.sk-eq span:nth-child(2) { animation-delay: .12s; }
.sk-eq span:nth-child(3) { animation-delay: .24s; }
.sk-eq span:nth-child(4) { animation-delay: .06s; }
.sk-eq span:nth-child(5) { animation-delay: .18s; }
.sk-site-img { transition: transform 1.2s ease; }
@media (hover: hover) {
  .sk-site:hover .sk-site-img { transform: translateY(calc(-100% + var(--sk-site-h, 320px))); transition: transform 14s linear; }
}
@media (hover: none) {
  .sk-site-view { overflow-y: auto; -webkit-overflow-scrolling: touch; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-col-track { animation: none !important; }
  .sk-eq span { animation: none; height: 70%; }
  .sk-site:hover .sk-site-img { transition: none; }
}
`;

export default function SalesKitStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
