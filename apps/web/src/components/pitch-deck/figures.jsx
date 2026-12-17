import React, { createContext, useContext } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Hourglass } from 'lucide-react';
import { cn } from '@/lib/utils';
import { rm } from '@/data/pitchDeck.js';

// The investor deck's figures (src/data/pitchDeck.js). A figure the founder hasn't sent
// yet shows as a marked space ("Figure to come"), so nothing on a slide is a guess. A
// link made with "Hide figures still to come" (?figures=hide, Agenda > Prepare for an
// investor) leaves those spaces out instead: `hide` below. Charts follow the dataviz
// rules: one hue for one measure, values in text colours, a hatch (not colour alone)
// for a forecast or a year not yet over, and a hover title on every bar.

export const FiguresContext = createContext({ hide: false });
export const useFigures = () => useContext(FiguresContext);

export const has = (v) => v !== null && v !== undefined && v !== '';
export const pct = (v) => `${v}%`;

// RM480k, RM1.2m: short enough for a chart label.
export function compactRM(n) {
  if (n >= 1e6) return `RM${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '')}m`;
  if (n >= 1e4) return `RM${Math.round(n / 1e3)}k`;
  return rm(n);
}

// The marked space for a figure still to come.
export function Todo({ light = false, className, children = 'Figure to come' }) {
  return (
    <span
      className={cn(
        'pd-todo inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-dashed px-2.5 py-1 align-middle text-xs font-semibold not-italic tracking-normal',
        light ? 'border-slate-400/70 text-slate-600' : 'border-white/30 text-white/60',
        className,
      )}
    >
      <Hourglass aria-hidden="true" className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

// A figure inside a sentence or a card: the value, the marked space, or (hidden) nothing.
export function Fig({ value, format = (v) => v, light, className }) {
  const { hide } = useFigures();
  if (has(value)) return <span className={className}>{format(value)}</span>;
  return hide ? null : <Todo light={light} />;
}

// A number with its label, for a <dl>. Read in order (label, then number); shown number
// first. Missing and hidden: the tile goes.
export function Kpi({ value, format = (v) => v, label, light = false, className, valueClassName }) {
  const { hide } = useFigures();
  const known = has(value);
  if (!known && hide) return null;
  return (
    <div className={cn('flex flex-col-reverse justify-end', className)}>
      <dt className={cn('mt-1.5 text-xs leading-snug sm:text-sm', light ? 'text-slate-600' : 'text-white/60')}>{label}</dt>
      <dd className={cn('min-h-[2rem]', valueClassName)}>{known ? format(value) : <Todo light={light} />}</dd>
    </div>
  );
}

const EASE = [0.22, 1, 0.36, 1];

// A bar that grows into place once on screen. `data-reveal` lets the PDF (print) show it
// grown even if it never scrolled into view. Static with reduced motion.
function Grow({ axis = 'x', className, style, title, delay = 0 }) {
  const reduce = useReducedMotion();
  const origin = axis === 'x' ? 'origin-left' : 'origin-bottom';
  if (reduce) return <span className={cn('block', origin, className)} style={style} title={title} />;
  const from = axis === 'x' ? { scaleX: 0 } : { scaleY: 0 };
  const to = axis === 'x' ? { scaleX: 1 } : { scaleY: 1 };
  return (
    <motion.span
      data-reveal=""
      className={cn('block', origin, className)}
      style={style}
      title={title}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    />
  );
}

// Shares of 100 (a meter each): e.g. digital's share of ad spend, now and forecast.
export function Meters({ items, color = '#2dd4bf' }) {
  return (
    <ul className="space-y-4">
      {items.map((m, i) => (
        <li key={m.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-white/60">{m.label}</span>
            <span className="text-lg font-extrabold tabular-nums tracking-tight text-white">{pct(m.value)}</span>
          </div>
          <span className="mt-1.5 block h-2.5 overflow-hidden rounded-[4px] bg-white/[0.08]">
            <Grow
              className={cn('h-full rounded-r-[4px]', m.forecast && 'pd-hatch')}
              style={{ width: `${m.value}%`, backgroundColor: m.forecast ? 'rgba(45,212,191,0.55)' : color }}
              title={`${m.label}: ${pct(m.value)}`}
              delay={i * 0.12}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

// Price per video, ranked: BrandKraf's packages in teal, the benchmark in grey.
// rows: [{ label, sub?, value, us? }]
export function PriceBars({ rows, caption }) {
  const top = Math.max(...rows.map((r) => r.value));
  return (
    <figure>
      <ul className="space-y-4">
        {rows.map((r, i) => (
          <li key={r.label} className="grid grid-cols-[6.75rem_1fr] items-center gap-x-3 sm:grid-cols-[10.5rem_1fr] sm:gap-x-4 xl:grid-cols-[12.5rem_1fr]">
            <span className="text-sm leading-tight">
              <span className={cn('block font-bold', r.us ? 'text-white' : 'text-white/70')}>{r.label}</span>
              {r.sub && <span className="mt-0.5 block text-xs text-white/60">{r.sub}</span>}
            </span>
            <span className="flex items-center gap-3">
              <span className="block h-3.5 flex-1 border-l border-white/25">
                <Grow
                  className="h-full rounded-r-[4px]"
                  style={{ width: `${(r.value / top) * 100}%`, backgroundColor: r.us ? '#2dd4bf' : 'rgba(255,255,255,0.32)' }}
                  title={`${r.label}: ${rm(r.value)} a video`}
                  delay={i * 0.08}
                />
              </span>
              <span className="w-[4.25rem] shrink-0 text-right text-sm font-extrabold tabular-nums text-white sm:text-base">{rm(r.value)}</span>
            </span>
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-5 text-xs leading-relaxed text-white/60">{caption}</figcaption>}
    </figure>
  );
}

// Revenue by year, one column each: only with two or more years to compare. A year not
// yet over is hatched and says which months it covers.
export function RevenueChart({ years }) {
  const known = years.filter((y) => has(y.value));
  if (known.length < 2) return null;
  const top = Math.max(...known.map((y) => y.value));
  return (
    <figure aria-label={`Revenue by year: ${known.map((y) => `${y.label} ${rm(y.value)}${y.partial ? ` (${y.partial})` : ''}`).join(', ')}`}>
      <div className="flex h-[230px] items-end gap-4 border-b border-white/20 px-2 sm:gap-8">
        {known.map((y, i) => (
          <div key={y.label} className="flex h-full flex-1 flex-col items-center justify-end">
            <span className="mb-2 text-base font-extrabold tabular-nums tracking-tight text-white sm:text-lg">{compactRM(y.value)}</span>
            <Grow
              axis="y"
              className={cn('w-full max-w-[112px] rounded-t-[4px]', y.partial && 'pd-hatch')}
              style={{ height: `${Math.max(4, (y.value / top) * 172)}px`, backgroundColor: y.partial ? 'rgba(45,212,191,0.55)' : '#14b8a6' }}
              title={`${y.label}: ${rm(y.value)}${y.partial ? ` (${y.partial})` : ''}`}
              delay={i * 0.1}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-4 px-2 sm:gap-8">
        {known.map((y) => (
          <p key={y.label} className="flex-1 text-center text-sm font-semibold text-white/70">
            {y.label}
            {y.partial && <span className="block text-xs font-normal text-white/60">{y.partial}</span>}
          </p>
        ))}
      </div>
    </figure>
  );
}

// One way to spend the raise, as a stacked bar: a part per colour, its RM amount written
// inside where there is room (in dark ink, which passes contrast on all four colours;
// the list beside the bars names each colour). `scale`: this plan's total against the
// biggest plan, so RM100,000 draws half as long as RM200,000. Only once every amount
// is in; until then a dashed space of the same length.
export function PlanBar({ parts, total, scale = 1 }) {
  const reduce = useReducedMotion();
  const { hide } = useFigures();
  const width = { width: `${scale * 100}%` };
  if (!parts.every((p) => has(p.value))) {
    if (hide) return null;
    return (
      <span className="pd-todo flex h-9 items-center justify-center rounded-[6px] border border-dashed border-white/25" style={width}>
        <Todo>Split to come</Todo>
      </span>
    );
  }
  const Wrap = reduce ? 'span' : motion.span;
  const motionProps = reduce
    ? {}
    : { 'data-reveal': '', initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: { once: true, margin: '-40px' }, transition: { duration: 1, ease: EASE } };
  return (
    <Wrap
      role="img"
      aria-label={`${rm(total)}: ${parts.map((p) => `${p.title} ${rm(p.value)}`).join(', ')}`}
      className="flex h-9 origin-left gap-[2px]"
      style={width}
      {...motionProps}
    >
      {parts.map((p) => (
        <span
          key={p.id}
          title={`${p.title}: ${rm(p.value)}`}
          className="flex h-full min-w-0 items-center justify-center overflow-hidden first:rounded-l-[4px] last:rounded-r-[4px]"
          style={{ flexGrow: p.value, flexBasis: 0, backgroundColor: p.color }}
        >
          {(p.value / total) * scale >= 0.09 && <span className="px-1 text-[13px] font-extrabold tabular-nums text-[#07070c]">{compactRM(p.value)}</span>}
        </span>
      ))}
    </Wrap>
  );
}
