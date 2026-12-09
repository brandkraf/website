import React from 'react';
import { cn } from '@/lib/utils';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { whatsappUrl } from '@/data/office.js';
import { enquiryMessage } from '@/data/ugcLanding.js';
import { trackEnquiry } from '@/lib/track.js';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { priorityNote, usePriority } from './priority.jsx';

const VARIANTS = {
  // Brand gradient pill with a soft glow and a light sweep.
  primary:
    'lp-shine bg-gradient-to-r from-[hsl(175_72%_41%)] via-[hsl(220_75%_58%)] to-[hsl(280_74%_56%)] text-white shadow-[0_10px_40px_-10px_rgba(45,212,191,0.65)] hover:shadow-[0_14px_50px_-10px_rgba(168,85,247,0.7)]',
  white: 'lp-shine bg-white text-slate-950 shadow-[0_10px_40px_-12px_rgba(255,255,255,0.45)] hover:bg-white/90',
  glass: 'border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]',
};

const SIZES = {
  sm: 'h-10 gap-2 px-4 text-sm',
  md: 'h-12 gap-2 px-6 text-[15px]',
  lg: 'h-14 gap-2.5 px-8 text-base sm:text-[17px]',
};

// "Enquire Now" — opens WhatsApp with a message naming the package (so sales knows
// what the visitor wants) and records the tap for ads measurement (not as a lead; on
// the ads page the message also gets its enquiry reference, see adTracking.js). A plain link, so it
// works even before JavaScript has loaded. `message` replaces the package message
// (the portfolio names the videos the lead was watching); `category` goes with the
// tracked click. While the visitor's priority window is open, the message also asks
// for the priority slot (see priority.jsx).
export default function EnquireButton({
  pkg,
  placement,
  category,
  message,
  variant = 'primary',
  size = 'lg',
  className = '',
  label = 'Enquire Now',
  tabIndex,
}) {
  const { lang } = useLanguage();
  const priority = usePriority();
  return (
    <a
      href={whatsappUrl((message || enquiryMessage(lang, pkg)) + priorityNote(lang, priority))}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      onClick={(event) => trackEnquiry({ placement, pkg, lang, category, event })}
      aria-label={`${label}, WhatsApp`}
      className={cn(
        'inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center whitespace-nowrap rounded-full font-bold transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size],
        className,
      )}
    >
      <WhatsAppIcon className={cn('relative z-[2]', size === 'sm' ? 'h-4 w-4' : 'h-5 w-5')} />
      <span className="relative z-[2]">{label}</span>
    </a>
  );
}
