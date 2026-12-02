import React from 'react';
import { cn } from '@/lib/utils';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { whatsappUrl } from '@/data/office.js';
import { enquiryMessage } from '@/data/ugcLanding.js';
import { trackEnquiry } from '@/lib/track.js';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const VARIANTS = {
  gradient:
    'bg-gradient-to-r from-brandkraf-teal via-brandkraf-purple to-brandkraf-teal bg-[length:200%_100%] bg-left text-white shadow-lg shadow-brandkraf-teal/30 hover:bg-right hover:shadow-xl hover:shadow-brandkraf-purple/30',
  white: 'bg-white text-teal-800 shadow-xl shadow-slate-950/10 hover:bg-teal-50',
};

const SIZES = {
  sm: 'h-10 gap-2 rounded-xl px-4 text-sm',
  md: 'h-12 gap-2 rounded-2xl px-6 text-base',
  lg: 'h-14 gap-2.5 rounded-2xl px-8 text-base sm:text-lg',
};

// "Enquire Now" — opens WhatsApp with a message naming the package (so sales knows
// what the lead wants) and records the click for ads measurement. A plain link, so it
// works even before JavaScript has loaded.
export default function EnquireButton({
  pkg,
  placement,
  variant = 'gradient',
  size = 'lg',
  className = '',
  label = 'Enquire Now',
  tabIndex,
}) {
  const { lang } = useLanguage();
  return (
    <a
      href={whatsappUrl(enquiryMessage(lang, pkg))}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      onClick={() => trackEnquiry({ placement, pkg, lang })}
      aria-label={`${label} — WhatsApp`}
      className={cn(
        'inline-flex shrink-0 items-center justify-center whitespace-nowrap font-bold transition-[background-position,box-shadow,transform,background-color] duration-500 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
    >
      <WhatsAppIcon className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
      <span>{label}</span>
    </a>
  );
}
