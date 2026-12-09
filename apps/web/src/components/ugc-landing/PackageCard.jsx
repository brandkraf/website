import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import CountdownTimer from '@/components/CountdownTimer.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PACKAGE_RANGE, UGC_CUSTOM, formatNumber, formatRM, packageFeatures, perVideoPrice } from '@/data/ugcPackages.js';
import { isPromoActive, promoEndTime } from '@/data/promo.js';
import EnquireButton from './EnquireButton.jsx';
import { SpotlightCard } from './primitives.jsx';

// The content packages (src/data/ugcPackages.js): PackageCard for each fixed-price
// package (Lite, Growth, Scale) and CustomPackageStrip for the quote-based Custom pack
// under them. The popular package is drawn as the one to pick, badged "Best choice". A
// page that recommends a package to its reader (the sales kit, prepared for a client)
// passes `featured` to every card and to the strip, and `badge` for the recommended
// one; "Best choice" then gives way to that recommendation.

const SURFACE = {
  lead: 'bg-[#0e0e18]',
  plain: 'border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.015]',
};
// The rotating gradient rim around the package to pick.
const RIM = 'lp-rim relative rounded-[30px] p-[1.5px] shadow-[0_40px_100px_-40px_rgba(168,85,247,0.7)]';

function Badge({ lead, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white',
        lead ? 'bg-gradient-to-r from-teal-400 to-purple-500' : 'border border-white/15 bg-white/[0.06] text-white/80',
      )}
    >
      <Sparkles className="h-3 w-3" /> {children}
    </span>
  );
}

function Feature({ children, className }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500">
        <Check className="h-3 w-3 text-white" strokeWidth={3} />
      </span>
      <span className={cn('text-[15px] text-white/75', className)}>{children}</span>
    </li>
  );
}

export default function PackageCard({ pkg, featured, badge }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const recommending = featured !== undefined;
  const lead = recommending ? Boolean(featured) : Boolean(pkg.popular);
  const badgeText = badge || (pkg.popular && !recommending ? T('Best choice', 'Pilihan terbaik') : null);
  const promo = isPromoActive() && Boolean(pkg.originalPrice);

  const body = (
    <SpotlightCard className={cn('flex h-full flex-col rounded-[28px] p-7 sm:p-8', lead ? SURFACE.lead : SURFACE.plain)}>
      <div className="relative z-[1] flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <h3 className="text-xl font-bold tracking-tight text-white">{pkg.name[lang] || pkg.name.en}</h3>
          {badgeText && <Badge lead={lead}>{badgeText}</Badge>}
        </div>
        <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-white/55">{pkg.tagline[lang] || pkg.tagline.en}</p>

        <div className="mt-7">
          {promo && <p className="text-sm font-semibold text-white/40 line-through">{formatRM(pkg.originalPrice)}</p>}
          {/* Sized to fit three cards across a small laptop; "one-off" wraps under rather than spill out. */}
          <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
            <span className="text-sm font-bold text-white/60">RM</span>
            <span className="text-[3.25rem] font-extrabold leading-none tracking-[-0.04em] text-white tabular-nums sm:text-6xl lg:text-[3.4rem] xl:text-6xl">
              {formatNumber(pkg.price)}
            </span>
            <span className="font-semibold text-white/50">{T('one-off', 'sekali bayar')}</span>
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-teal-300/[0.08] px-3 py-1 text-sm font-bold text-teal-200">
            ≈ RM{perVideoPrice(pkg)} {T('per video', 'sevideo')}
            <span className="text-white/35">·</span>
            <span className="text-white/70">
              {pkg.videos} {T('videos', 'video')}
            </span>
          </p>
          {promo && <CountdownTimer endsAt={promoEndTime()} />}
        </div>

        <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <ul className="flex-1 space-y-3.5">
          {packageFeatures(pkg, lang).map((f) => (
            <Feature key={f}>{f}</Feature>
          ))}
        </ul>

        <EnquireButton pkg={pkg.id} placement="pricing" size="md" variant={lead ? 'primary' : 'glass'} className="mt-8 w-full" />
      </div>
    </SpotlightCard>
  );

  if (lead) return <div className={cn(RIM, 'h-full lg:-translate-y-5')}>{body}</div>;
  return <div className="h-full">{body}</div>;
}

// The Custom pack as a full-width strip under the package cards: for more videos than
// the biggest package, or several creators.
export function CustomPackageStrip({ featured, badge }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const lead = Boolean(featured);
  const max = PACKAGE_RANGE.maxVideos;
  const features = UGC_CUSTOM.features[lang] || UGC_CUSTOM.features.en;

  const body = (
    <SpotlightCard className={cn('rounded-[28px] p-7 sm:p-8', lead ? SURFACE.lead : SURFACE.plain)}>
      <div className="relative z-[1] grid gap-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.45fr)_auto] lg:items-center lg:gap-10">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-xl font-bold tracking-tight text-white">{UGC_CUSTOM.name[lang] || UGC_CUSTOM.name.en}</h3>
            {badge && <Badge lead={lead}>{badge}</Badge>}
          </div>
          <p className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight text-white">{T('Custom quote', 'Harga ikut keperluan')}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/55">
            {T(
              `More than ${max} videos, or several creators? We'll price it for you.`,
              `Nak lebih dari ${max} video, atau ramai creator? Kami sebut harga untuk anda.`,
            )}
          </p>
        </div>
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {features.map((f) => (
            <Feature key={f} className="text-sm">
              {f}
            </Feature>
          ))}
        </ul>
        <EnquireButton pkg={UGC_CUSTOM.id} placement="pricing" size="md" variant={lead ? 'primary' : 'glass'} className="w-full lg:w-auto" />
      </div>
    </SpotlightCard>
  );

  return lead ? <div className={cn(RIM, 'lp-rim-wide')}>{body}</div> : body;
}
