import { useEffect, useLayoutEffect, useState } from 'react';

// Present mode: the investor deck full screen on a laptop or a TV (the deck's root then
// carries data-sk-fs). Each slide fits the screen like a slide: its content is scaled
// (CSS zoom) to fill the screen's height, as far as the screen's width allows, so a
// light slide grows for the room and a full one shrinks to fit. Nothing shrinks below
// 80%: past that a slide scrolls, a step at a time, as usual. Detail lines
// (data-detail) are left out first, and the slides lose their overlap (PitchStyles.jsx).
// Off full screen, or on a screen narrower than a laptop's, nothing changes.
//
// Print ("Save as PDF") works the same way on its 16:9 page: every slide is scaled to
// fit one page, so 18 slides make 18 pages. The page is 1440px wide, but a browser
// checks the layout's width rules (Tailwind's sm/md/lg/xl) against the paper size in
// its print settings (A4 or Letter, about 800px), which would print every slide in its
// tablet layout. So, for the print, those rules are copied without their width
// condition (printLayout below), and the slides are measured that way, at the page's
// width, with the print rules on (data-pd-measure-print in PitchStyles.jsx), just
// before the print is made.

const MIN = 0.8;
const MAX = 3;
const SAFE_WIDTH = 0.92; // grown content keeps 4% of the screen clear on each side
export const PRESENT_MIN_WIDTH = 1024;

// The print page, in CSS pixels (PitchStyles.jsx's @page), and how small a slide may get
// to stay on one page.
export const PRINT_PAGE = { width: 1440, height: 810 };
const PRINT_MIN = 0.4;
const PRINT_MAX = 1.15;
const PRINT_SAFE = 0.985; // a little room for rounding, so nothing is cut at the foot

const px = (v) => parseFloat(v) || 0;

// The parts of a slide that take up space: not its background layers (absolute) nor
// its print footer.
function partsOf(section) {
  return Array.from(section.children).filter((el) => !el.classList.contains('pd-print-footer') && getComputedStyle(el).position !== 'absolute');
}

export function clearFit(root) {
  root.querySelectorAll('[data-pd-zoom]').forEach((el) => {
    el.style.zoom = '';
    el.removeAttribute('data-pd-zoom');
  });
}

// Measure every slide at full size (one layout), then scale each (one more), to fit a
// screen (or page) vw wide and vh high.
function fit(root, { vw, vh, min, max, safe = 1, measure }) {
  clearFit(root);
  const sections = Array.from(root.querySelectorAll('main > section[data-slide]'));
  root.setAttribute(measure, '');
  const plans = sections.map((section) => {
    const parts = partsOf(section);
    const cs = getComputedStyle(section);
    const padY = px(cs.paddingTop) + px(cs.paddingBottom);
    const height = section.getBoundingClientRect().height - padY;
    // The widest part with a set maximum width (a full-width band, like the logo strip,
    // can grow without limit), taken at that maximum: a slide with little on it grows no
    // more than a full one, so the type is the same size from slide to slide.
    let width = 0;
    for (const el of parts) {
      const ps = getComputedStyle(el);
      if (ps.maxWidth === 'none') continue;
      const box = Math.max(el.getBoundingClientRect().width, ps.maxWidth.endsWith('px') ? px(ps.maxWidth) : 0);
      width = Math.max(width, box - px(ps.paddingLeft) - px(ps.paddingRight));
    }
    return { parts, padY, height, width };
  });
  root.removeAttribute(measure);
  for (const { parts, padY, height, width } of plans) {
    if (!(height > 0) || !parts.length) continue;
    const byHeight = ((vh - padY) * safe) / height;
    // Growing stops where the content would come near the screen's edges; the width
    // never makes a slide smaller.
    const byWidth = width > 0 ? Math.max(1, (vw * SAFE_WIDTH) / width) : 1;
    const zoom = Math.max(min, Math.min(max, byHeight, byWidth));
    // Rounded down, so a slide never ends up a fraction too tall.
    const z = String(Math.floor(zoom * 1000) / 1000);
    for (const el of parts) {
      el.style.zoom = z;
      el.setAttribute('data-pd-zoom', '');
    }
  }
}

export function fitSlides(root) {
  fit(root, { vw: window.innerWidth, vh: window.innerHeight, min: MIN, max: MAX, measure: 'data-pd-measure' });
}

// The layout's width rules that hold on a 1440px page: sm, md, lg and xl (2xl starts at
// 1536px), however the browser writes them.
const PAGE_WIDTH_RULE = /^\((?:min-width:\s*|width\s*>=\s*)(640|768|1024|1280)px\)$/;

function pageWidthRules() {
  const out = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // another site's stylesheet: not ours to read
    }
    for (const rule of Array.from(rules || [])) {
      const condition = rule.conditionText || (rule.media && rule.media.mediaText) || '';
      if (rule.cssRules && PAGE_WIDTH_RULE.test(condition.trim())) {
        for (const inner of Array.from(rule.cssRules)) out.push(inner.cssText);
      }
    }
  }
  return out.join('\n');
}

// The copied rules: in force at once while measuring, then for print only.
function printLayout(css) {
  let style = document.querySelector('style[data-pd-print-layout]');
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('data-pd-print-layout', '');
    document.body.appendChild(style);
  }
  style.textContent = css;
  return style;
}

// Called on beforeprint; clearPrint undoes it on afterprint.
export function fitForPrint(root) {
  const css = pageWidthRules();
  const style = printLayout(css);
  fit(root, { vw: PRINT_PAGE.width, vh: PRINT_PAGE.height, min: PRINT_MIN, max: PRINT_MAX, safe: PRINT_SAFE, measure: 'data-pd-measure-print' });
  style.textContent = `@media print {\n${css}\n}`;
}

export function clearPrint(root) {
  clearFit(root);
  document.querySelectorAll('style[data-pd-print-layout]').forEach((el) => el.remove());
}

// Fits the slides while `active` (full screen) and again when the screen changes size;
// `realign(index)` then puts the slide that was showing back at the top.
export function useFitSlides(rootRef, active, indexRef, realign) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (!active) {
      clearFit(root);
      return undefined;
    }
    const run = () => {
      if (window.innerWidth >= PRESENT_MIN_WIDTH) fitSlides(root);
      else clearFit(root);
    };
    run();
    let raf = 0;
    let keep = null;
    const onResize = () => {
      if (keep === null) keep = indexRef.current;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        run();
        realign(keep);
        keep = null;
      });
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      clearFit(root);
    };
  }, [rootRef, active, indexRef, realign]);
}

// Keeps the screen from dimming or sleeping while presenting (where the browser offers
// it); it asks again when the page comes back into view.
export function useWakeLock(active) {
  useEffect(() => {
    if (!active || typeof navigator === 'undefined' || !navigator.wakeLock) return undefined;
    let lock = null;
    let done = false;
    const request = async () => {
      try {
        const l = await navigator.wakeLock.request('screen');
        if (done) l.release().catch(() => {});
        else lock = l;
      } catch {
        // not allowed now (e.g. the page is hidden): asked again when it shows
      }
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') request();
    };
    request();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      done = true;
      document.removeEventListener('visibilitychange', onVisible);
      if (lock) lock.release().catch(() => {});
    };
  }, [active]);
}

// B or . (what most presentation clickers send for "blank"): the screen goes black, for
// a conversation away from the slides. Any key, or a click, brings the slide back
// without moving on.
export function useBlankScreen() {
  const [blank, setBlank] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target;
      const tag = (t && t.tagName) || '';
      if ((t && t.isContentEditable) || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (blank) {
        if (e.key === 'Shift' || e.key === 'Tab') return;
        e.preventDefault();
        e.stopImmediatePropagation();
        setBlank(false);
        return;
      }
      if (e.defaultPrevented || document.querySelector('[role="dialog"]')) return;
      if (e.key === 'b' || e.key === 'B' || e.key === '.') {
        e.preventDefault();
        setBlank(true);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [blank]);
  return [blank, setBlank];
}
