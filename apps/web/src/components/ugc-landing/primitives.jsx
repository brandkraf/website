import React, { useCallback, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SERIF } from './LandingStyles.jsx';

const EASE = [0.22, 1, 0.36, 1];

// Grid lines that fade out from the centre — a quiet texture behind dark sections.
// Pair it with a mask-image that sets where it fades.
export const GRID =
  'pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:72px_72px]';

// Fade-up as a block scrolls into view. Opacity and position only: a blur (CSS filter)
// here made iPhone Safari redraw every block through a filter, which is slow. Static
// for reduced motion. `as` keeps markup valid where the wrapper must be a specific
// element (e.g. <li>). `data-reveal` lets a page's print styles show blocks that never
// scrolled into view (the investor deck's PDF).
export function Reveal({ children, className, delay = 0, as = 'div', y = 22 }) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const MotionTag = motion[as];
  return (
    <MotionTag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

// Elegant serif italic for the emphasised words of a headline. `gradient` lights it in
// brand colours: pass true on dark sections, 'onLight' on light ones (darker tones).
export function Serif({ children, className, gradient = false }) {
  return (
    <span
      style={SERIF}
      className={cn(
        'font-normal italic tracking-[-0.01em]',
        gradient && 'bg-gradient-to-r bg-clip-text pr-[0.06em] text-transparent',
        gradient === 'onLight' ? 'from-teal-600 via-cyan-600 to-purple-600' : gradient && 'from-teal-300 via-cyan-200 to-purple-300',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children, light = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]',
        light
          ? 'border border-slate-900/10 bg-white text-slate-600 shadow-sm'
          : 'border border-white/10 bg-white/[0.04] text-white/70',
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-teal-300 to-purple-400" />
      {children}
    </span>
  );
}

// `compact`: a smaller heading for a slide whose content must share a laptop screen with
// it (the sales kit's showcase slides).
export function SectionHeading({ eyebrow, title, intro, light = false, align = 'center', compact = false, className }) {
  const centered = align === 'center';
  return (
    <Reveal
      className={cn(
        'flex flex-col',
        compact ? 'mb-8 md:mb-9' : 'mb-12 md:mb-16',
        centered ? 'mx-auto max-w-3xl items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          'font-extrabold leading-[1.02] tracking-[-0.04em]',
          compact ? 'mt-4 text-[1.8rem] sm:text-4xl lg:text-[2.7rem]' : 'mt-6 text-[2.15rem] sm:text-5xl lg:text-[3.6rem]',
          light ? 'text-slate-950' : 'text-white',
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn('max-w-2xl leading-relaxed', compact ? 'mt-3 text-base lg:text-[17px]' : 'mt-5 text-lg', light ? 'text-slate-600' : 'text-white/60')}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

// Card whose glow and rim follow the pointer (CSS in LandingStyles). The handler only
// writes two CSS variables — no React re-render per mouse move.
export function SpotlightCard({ as: Tag = 'div', className, children, ...rest }) {
  const onPointerMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--lp-x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--lp-y', `${e.clientY - r.top}px`);
  }, []);
  return (
    <Tag onPointerMove={onPointerMove} className={cn('lp-spot', className)} {...rest}>
      {children}
    </Tag>
  );
}

// How much of a blurred disc's light lands `r` px from its centre: the share of a
// Gaussian (standard deviation `blur`, as in CSS blur()) around that point which falls
// inside the disc of radius `R`. Summed over rings around the point.
function discLight(r, R, blur) {
  const steps = 96;
  const d = (5 * blur) / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const p = (i + 0.5) * d;
    const inside =
      p + r <= R ? 1 : p >= R + r || r >= R + p ? 0 : Math.acos((p * p + r * r - R * R) / (2 * p * r)) / Math.PI;
    sum += inside * (p / (blur * blur)) * Math.exp(-(p * p) / (2 * blur * blur)) * d;
  }
  return sum;
}

// Glow colours: Tailwind's teal-500, purple-600 and cyan-500.
export const GLOW = { teal: '20,184,166', purple: '147,51,234', cyan: '6,182,212' };

// Soft coloured light behind a section, as a plain radial gradient. These were blurred
// circles (CSS filter: blur(140px)), which iPhone Safari draws very slowly and keeps in
// memory; the gradient follows the blurred circle's falloff to within a colour level.
// `className` places it (`style` can nudge it); `w` and `h` are the circle's size in
// px, `blur` its old blur radius, `rgb` its colour ("r,g,b") and `alpha` its opacity.
// The light spreads past the circle's edge, as the blur did.
export function Glow({ className, style, w, h = w, blur = 140, rgb, alpha }) {
  const spread = Math.round(blur * 2.5);
  const stops = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    // Along each axis of the (possibly oval) shape, averaged; nothing at the very edge.
    const light =
      i === 12 ? 0 : (discLight(t * (w / 2 + spread), w / 2, blur) + discLight(t * (h / 2 + spread), h / 2, blur)) / 2;
    stops.push(`rgba(${rgb},${(alpha * light).toFixed(4)}) ${(t * 100).toFixed(1)}%`);
  }
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute', className)} style={{ width: w, height: h, ...style }}>
      <div className="absolute" style={{ inset: -spread, backgroundImage: `radial-gradient(closest-side, ${stops.join(', ')})` }} />
    </div>
  );
}

// Looping animations (the marquees, the rotating rim) run only while on screen. Off
// screen they're switched off (data-idle, see LandingStyles), so a phone doesn't keep
// drawing them and can free their memory. They start again just before they scroll
// back in. Call once from the page with its root element.
export function useIdleOffscreen(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute('data-idle', !e.isIntersecting);
      },
      { rootMargin: '200px 0px' },
    );
    root.querySelectorAll('.lp-marquee, .lp-rim').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}
