import React, { useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SERIF } from './LandingStyles.jsx';

const EASE = [0.22, 1, 0.36, 1];

// Grid lines that fade out from the centre — a quiet texture behind dark sections.
// Pair it with a mask-image that sets where it fades.
export const GRID =
  'pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:72px_72px]';

// Fade-up (with a little blur) as a block scrolls into view. Static for reduced motion.
// `as` keeps markup valid where the wrapper must be a specific element (e.g. <li>).
export function Reveal({ children, className, delay = 0, as = 'div', y = 22 }) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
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
          : 'border border-white/10 bg-white/[0.04] text-white/70 backdrop-blur',
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-teal-300 to-purple-400" />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, intro, light = false, align = 'center', className }) {
  const centered = align === 'center';
  return (
    <Reveal className={cn('mb-12 flex flex-col md:mb-16', centered ? 'mx-auto max-w-3xl items-center text-center' : 'items-start', className)}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          'mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.6rem]',
          light ? 'text-slate-950' : 'text-white',
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn('mt-5 max-w-2xl text-lg leading-relaxed', light ? 'text-slate-600' : 'text-white/60')}>{intro}</p>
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

// Film grain layer for dark sections.
export function Grain({ className }) {
  return <div aria-hidden="true" className={cn('lp-grain pointer-events-none absolute inset-0 opacity-[0.045]', className)} />;
}
