import React from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { thumbUrl } from '@/data/ugcLanding.js';

// One phone showing a real UGC thumbnail with a TikTok/Reels-style overlay. Only the
// front phone names its brand — the side phones are partly covered, so a label there
// would be cut off.
function Phone({ video, priority = false, showLabel = false }) {
  return (
    <div className="relative aspect-[9/19] w-full rounded-[1.8rem] bg-slate-950 p-[5px] shadow-[0_40px_70px_-28px_rgba(15,23,42,0.6)] ring-1 ring-slate-900/10 sm:rounded-[2.1rem] sm:p-[7px]">
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-slate-800 sm:rounded-[1.7rem]">
        <img
          src={thumbUrl(video.guid)}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-1/2 top-1.5 h-2.5 w-[30%] -translate-x-1/2 rounded-full bg-slate-950 sm:top-2 sm:h-3" />
        <span className="absolute bottom-12 right-1.5 flex flex-col items-center gap-2 text-white drop-shadow sm:bottom-16 sm:right-2 sm:gap-3">
          <Heart className="h-3.5 w-3.5 fill-white sm:h-4 sm:w-4" />
          <MessageCircle className="h-3.5 w-3.5 fill-white/90 sm:h-4 sm:w-4" />
          <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-2 pb-2.5 pt-10 sm:px-3 sm:pb-3.5">
          {showLabel && <span className="block truncate text-[9px] font-bold text-white sm:text-xs">{video.client}</span>}
          <span className="mt-1 block h-1 w-3/4 rounded-full bg-white/45" />
          <span className="mt-1 block h-1 w-1/2 rounded-full bg-white/30" />
        </span>
      </div>
    </div>
  );
}

function FloatingChip({ icon: Icon, children, className, accent = false }) {
  return (
    <div
      className={cn(
        'absolute z-20 flex items-center gap-2 whitespace-nowrap rounded-2xl px-2.5 py-1.5 text-[11px] font-bold shadow-[0_14px_34px_-14px_rgba(15,23,42,0.45)] sm:gap-2.5 sm:px-3.5 sm:py-2.5 sm:text-sm',
        accent
          ? 'bg-gradient-to-r from-brandkraf-teal to-brandkraf-purple text-white'
          : 'border border-white/80 bg-white/90 text-slate-800 backdrop-blur-md',
        className,
      )}
    >
      <span
        className={cn(
          'flex h-6 w-6 items-center justify-center rounded-lg sm:h-8 sm:w-8 sm:rounded-xl',
          accent ? 'bg-white/20' : 'bg-gradient-to-br from-brandkraf-teal to-brandkraf-purple text-white',
        )}
      >
        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </span>
      {children}
    </div>
  );
}

// Hero visual: three phones playing real client videos, fanned out, with floating
// proof chips. Decorative — the same facts are stated in the text beside it.
export default function HeroPhones({ videos, chips = [] }) {
  if (videos.length < 3) return null;
  const [left, center, right] = videos;

  return (
    <div className="relative mx-auto w-full max-w-[25rem] select-none sm:max-w-[32rem]" aria-hidden="true">
      <div className="pointer-events-none absolute inset-x-6 bottom-6 top-10 rounded-full bg-gradient-to-tr from-brandkraf-teal/30 to-brandkraf-purple/30 blur-3xl" />
      <div className="relative flex items-end justify-center px-2 pb-8 pt-4 sm:pb-12">
        <div className="relative z-0 w-[31%] translate-x-[16%] translate-y-[7%] -rotate-[8deg]">
          <div className="animate-float-y" style={{ animationDelay: '-2s' }}>
            <Phone video={left} />
          </div>
        </div>
        <div className="relative z-10 w-[38%]">
          <div className="animate-float-y">
            <Phone video={center} priority showLabel />
          </div>
        </div>
        <div className="relative z-0 w-[31%] -translate-x-[16%] translate-y-[7%] rotate-[8deg]">
          <div className="animate-float-y" style={{ animationDelay: '-4s' }}>
            <Phone video={right} />
          </div>
        </div>
      </div>

      {chips[0] && (
        <FloatingChip icon={chips[0].icon} className="left-0 top-[14%] sm:-left-4">
          {chips[0].text}
        </FloatingChip>
      )}
      {chips[1] && (
        <FloatingChip icon={chips[1].icon} className="right-0 top-[44%] sm:-right-6">
          {chips[1].text}
        </FloatingChip>
      )}
      {chips[2] && (
        <FloatingChip icon={chips[2].icon} accent className="bottom-1 left-1/2 -translate-x-1/2 sm:bottom-3">
          {chips[2].text}
        </FloatingChip>
      )}
    </div>
  );
}
