// The ads landing page's first screen (header + hero) is also built into its HTML:
// tools/prerender-head.js renders src/ssr/landingShell.jsx into <div id="lp-shell">,
// laid over the top of the page, so a phone paints it as soon as the HTML and CSS
// arrive instead of waiting for the JavaScript. When the page mounts, the live copy
// (same place, same size, underneath) takes over.
export const SHELL_ID = 'lp-shell';

export const hasStaticShell = () => typeof document !== 'undefined' && document.getElementById(SHELL_ID) !== null;

// Run from the page's layout effect: React has put the live page into the DOM, the
// browser hasn't painted it yet. Returns a cleanup for the effect.
export function adoptStaticShell(root) {
  const shell = document.getElementById(SHELL_ID);
  if (!shell || !root) return undefined;

  // Looping CSS animations (floating phones, button shine, the "live" dot) restart
  // on the new elements; give them the static copy's start times so they carry on
  // in step instead of jumping back.
  if (typeof document.getAnimations === 'function') {
    const started = new Map();
    const fresh = [];
    for (const a of document.getAnimations()) {
      const el = a.effect && a.effect.target;
      if (!a.animationName || !(el instanceof Element)) continue;
      if (shell.contains(el)) {
        if (a.startTime != null && !started.has(a.animationName)) started.set(a.animationName, a.startTime);
      } else if (root.contains(el)) {
        fresh.push(a);
      }
    }
    for (const a of fresh) {
      const t = started.get(a.animationName);
      if (t != null) a.startTime = t;
    }
  }

  // Keep the static copy on top until the live hero's images are decoded, so no
  // picture blinks during the swap. Clicks already go through to the live page.
  shell.style.pointerEvents = 'none';
  const loaded = new Set([...shell.querySelectorAll('img')].filter((img) => img.complete && img.naturalWidth).map((img) => img.src));
  const pending = [...root.querySelectorAll('header img, #top img')]
    .filter((img) => loaded.has(img.src))
    .map((img) => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()));

  let frame = 0;
  const timer = setTimeout(remove, 600);
  function remove() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    shell.remove();
  }
  Promise.all(pending).then(() => {
    frame = requestAnimationFrame(remove);
  });
  return remove;
}
