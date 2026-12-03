import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mp4Url, posterFallback, posterUrl } from '@/data/ugcLanding.js';

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return matches;
}

// Load the loops only once the page is idle AND the phones are on (or near) the
// screen — on phones they sit below the first screen, so the video waits until
// the visitor scrolls to it. Never on data-saver / 2G or for reduced-motion users:
// the poster image stays in place for them.
function useDeferredPlayback(enabled, ref) {
  const [idle, setIdle] = useState(false);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    const c = navigator.connection;
    if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return undefined;
    const start = () => setIdle(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 2200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1200);
    return () => clearTimeout(id);
  }, [enabled]);
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '150px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [enabled, ref]);
  return idle && near;
}

function Phone({ video, play, quality, front = false, badge }) {
  const [ready, setReady] = useState(false);
  return (
    <div
      className={cn(
        'relative rounded-[2rem] bg-[#0b0b10] p-[5px] ring-1 ring-white/15 sm:rounded-[2.4rem] sm:p-[7px]',
        front
          ? 'shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9),0_0_80px_-20px_rgba(45,212,191,0.45)]'
          : 'shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]',
      )}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.65rem] bg-slate-900 sm:rounded-[1.95rem]">
        <img src={posterUrl(video.guid)} onError={posterFallback(video.guid)} alt="" decoding="async" loading={front ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover" />
        {play && (
          <video
            src={mp4Url(video.guid, quality)}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            onCanPlay={() => setReady(true)}
            className={cn('absolute inset-0 h-full w-full object-cover transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}
          />
        )}
        <span className="absolute left-1/2 top-2 h-[9px] w-[30%] -translate-x-1/2 rounded-full bg-black sm:top-2.5 sm:h-3" />
        {badge}
        <span className="absolute bottom-14 right-2 flex flex-col items-center gap-3 text-white drop-shadow sm:bottom-16 sm:gap-4">
          <Heart className="h-4 w-4 fill-white sm:h-5 sm:w-5" />
          <MessageCircle className="h-4 w-4 fill-white/90 sm:h-5 sm:w-5" />
          <Send className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent px-3 pb-3 pt-14 sm:pb-4">
          {front && <span className="block truncate text-[10px] font-bold text-white sm:text-[13px]">{video.client}</span>}
          <span className="mt-1.5 block h-1 w-3/4 rounded-full bg-white/50" />
          <span className="mt-1 block h-1 w-1/2 rounded-full bg-white/30" />
        </span>
      </div>
    </div>
  );
}

// Positioning lives on the outer box, 3D depth on the inner one, so the two
// transforms never overwrite each other. The depth only applies where the stage
// tilts (.lp-z in LandingStyles).
function Chip({ icon: Icon, children, className, accent = false, depth = 0 }) {
  return (
    <div className={cn('lp-keep3d pointer-events-none absolute z-20', className)}>
      <div
        style={{ '--lp-z': `${depth}px` }}
        className={cn(
          'lp-z flex items-center gap-2 whitespace-nowrap rounded-2xl px-2.5 py-1.5 text-[11px] font-bold shadow-[0_20px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:gap-2.5 sm:px-3.5 sm:py-2.5 sm:text-sm',
          accent
            ? 'bg-gradient-to-r from-[hsl(175_72%_41%)] to-[hsl(280_74%_56%)] text-white'
            : 'border border-white/15 bg-white/10 text-white',
        )}
      >
        <span className={cn('flex h-6 w-6 items-center justify-center rounded-lg sm:h-8 sm:w-8 sm:rounded-xl', accent ? 'bg-white/20' : 'bg-gradient-to-br from-teal-400 to-purple-500')}>
          <Icon className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
        </span>
        {children}
      </div>
    </div>
  );
}

// Hero visual: three phones playing real client videos, fanned out in 3D, with
// floating proof chips. Tilts toward the pointer on desktop. The resting depth is
// CSS (.lp-keep3d / .lp-z in LandingStyles, same media query as `tilt`), so the
// static copy of the hero built into the HTML looks the same as the live one.
export default function HeroStage({ videos, chips = [], badgeText }) {
  const reduce = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)');
  const stageRef = useRef(null);
  const play = useDeferredPlayback(!reduce, stageRef);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 110, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 110, damping: 18 });

  if (videos.length < 3) return null;
  const [left, center, right] = videos;
  const tilt = desktop && !reduce;

  const onMove = (e) => {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const badge = (
    <span className="absolute left-2 top-6 z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-black/55 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur sm:left-4 sm:top-8 sm:px-2.5 sm:text-[11px] sm:font-bold sm:uppercase sm:tracking-wider">
      <span className="lp-ping h-1.5 w-1.5 rounded-full bg-teal-300" />
      {badgeText}
    </span>
  );

  return (
    <div ref={stageRef} onPointerMove={onMove} onPointerLeave={onLeave} className="relative mx-auto w-full max-w-[24rem] select-none [perspective:1400px] sm:max-w-[34rem]" aria-hidden="true">
      <div className="pointer-events-none absolute inset-x-[8%] bottom-[8%] top-[12%] rounded-full bg-gradient-to-tr from-teal-500/35 via-cyan-400/10 to-purple-600/40 blur-[70px]" />
      <motion.div style={tilt ? { rotateX, rotateY } : undefined} className="lp-keep3d relative">
        <div className="relative flex items-end justify-center px-1 pb-10 pt-6 sm:pb-14" style={{ transformStyle: 'preserve-3d' }}>
          <div className="relative z-0 w-[31%] translate-x-[18%] translate-y-[6%] -rotate-[9deg]">
            <div className="lp-float" style={{ animationDelay: '-2s' }}>
              <Phone video={left} play={play && desktop} quality="240p" />
            </div>
          </div>
          <div className="lp-z relative z-10 w-[40%]" style={{ '--lp-z': '40px' }}>
            <div className="lp-float">
              <Phone video={center} play={play} quality="360p" front badge={badge} />
            </div>
          </div>
          <div className="relative z-0 w-[31%] -translate-x-[18%] translate-y-[6%] rotate-[9deg]">
            <div className="lp-float" style={{ animationDelay: '-4s' }}>
              <Phone video={right} play={play && desktop} quality="240p" />
            </div>
          </div>
        </div>

        {chips[0] && (
          <Chip icon={chips[0].icon} className="left-0 top-[38%] sm:-left-6 sm:top-[16%]" depth={90}>
            {chips[0].text}
          </Chip>
        )}
        {chips[1] && (
          <Chip icon={chips[1].icon} className="right-0 top-[60%] sm:-right-8 sm:top-[46%]" depth={110}>
            {chips[1].text}
          </Chip>
        )}
        {chips[2] && (
          <Chip icon={chips[2].icon} accent className="inset-x-0 bottom-1 flex justify-center sm:bottom-3" depth={130}>
            {chips[2].text}
          </Chip>
        )}
      </motion.div>
    </div>
  );
}
