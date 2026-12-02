import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

function Step({ step, index, total, progress }) {
  const Icon = step.icon;
  // The step lights up once the progress line reaches it.
  const at = total > 1 ? index / (total - 1) : 0;
  const lit = useTransform(progress, [Math.max(0, at - 0.12), at], [0, 1]);

  return (
    <li className="relative grid grid-cols-[56px_1fr] gap-5 pb-12 last:pb-0 sm:gap-7">
      <div className="relative z-[1] flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-900/10 bg-white shadow-sm">
        <motion.span
          style={{ opacity: lit }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500 to-purple-600 shadow-[0_12px_30px_-10px_rgba(45,212,191,0.8)]"
        />
        <Icon className="relative h-6 w-6 text-slate-700" />
        <motion.span style={{ opacity: lit }} className="absolute inset-0 flex items-center justify-center">
          <Icon className="h-6 w-6 text-white" />
        </motion.span>
      </div>
      <div className="pt-1.5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">0{index + 1}</p>
        <h3 className="mt-1.5 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">{step.title}</h3>
        <p className="mt-2 max-w-md leading-relaxed text-slate-600">{step.body}</p>
      </div>
    </li>
  );
}

// "How it works" as a vertical timeline whose line fills as you scroll through it.
// With reduced motion every step is simply shown lit.
export default function ProcessTimeline({ steps }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const full = useMotionValue(1);
  const progress = reduce ? full : smooth;

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-7 left-[27px] top-7 w-px bg-slate-900/10" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute bottom-7 left-[27px] top-7 w-px origin-top bg-gradient-to-b from-teal-500 to-purple-600"
      />
      {steps.map((s, i) => (
        <Step key={s.title} step={s} index={i} total={steps.length} progress={progress} />
      ))}
    </ol>
  );
}
