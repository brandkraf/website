import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import CountdownTimer from '@/components/CountdownTimer.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { UGC_PACKAGES, formatNumber, formatRM, packageFeatures, perVideoPrice } from '@/data/ugcPackages.js';
import { isPromoActive, promoEndTime } from '@/data/promo.js';
import EnquireButton from './EnquireButton.jsx';
import { SpotlightCard } from './primitives.jsx';

const MAX_PACKAGE_VIDEOS = Math.max(...UGC_PACKAGES.map((p) => p.videos));

// A UGC package (from src/data/ugcPackages.js). Pass `pkg` for Starter/Growth, or
// `custom` for the quote-based package. The popular package is drawn as the one to
// pick; a page that recommends a package to its reader (the sales kit, prepared for a
// client) passes `featured` to every card and `badge` for the recommended one.
export default function PackageCard({ pkg, custom, featured, badge }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const isCustom = Boolean(custom);
  const item = pkg || custom;
  const popular = Boolean(pkg && pkg.popular);
  const lead = featured === undefined ? popular : Boolean(featured);
  const badgeText = badge || (popular ? T('Most popular', 'Paling popular') : null);
  const promo = !isCustom && isPromoActive();
  const features = isCustom ? custom.features[lang] || custom.features.en : packageFeatures(pkg, lang);

  const body = (
    <SpotlightCard
      className={cn(
        'flex h-full flex-col rounded-[28px] p-7 sm:p-8',
        lead ? 'bg-[#0e0e18]' : 'border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.015]',
      )}
    >
      <div className="relative z-[1] flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <h3 className="text-xl font-bold tracking-tight text-white">{item.name[lang] || item.name.en}</h3>
          {badgeText && (
            <span
              className={cn(
                'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white',
                lead ? 'bg-gradient-to-r from-teal-400 to-purple-500' : 'border border-white/15 bg-white/[0.06] text-white/80',
              )}
            >
              <Sparkles className="h-3 w-3" /> {badgeText}
            </span>
          )}
        </div>
        <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-white/55">{item.tagline[lang] || item.tagline.en}</p>

        <div className="mt-7 min-h-[8.5rem]">
          {isCustom ? (
            <>
              <p className="text-[2rem] font-extrabold leading-tight tracking-tight text-white">{T('Custom quote', 'Harga ikut keperluan')}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                {T(
                  `More than ${MAX_PACKAGE_VIDEOS} videos, or several creators? We'll price it for you.`,
                  `Nak lebih dari ${MAX_PACKAGE_VIDEOS} video, atau ramai creator? Kami sebut harga untuk anda.`,
                )}
              </p>
            </>
          ) : (
            <>
              {promo && <p className="text-sm font-semibold text-white/40 line-through">{formatRM(pkg.originalPrice)}</p>}
              {/* Sized to fit three cards across a small laptop; "/month" wraps under rather than spill out. */}
              <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                <span className="text-sm font-bold text-white/60">RM</span>
                <span className="text-[3.25rem] font-extrabold leading-none tracking-[-0.04em] text-white tabular-nums sm:text-6xl lg:text-[3.4rem] xl:text-6xl">
                  {formatNumber(pkg.price)}
                </span>
                <span className="font-semibold text-white/50">{T('/month', '/bulan')}</span>
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-teal-300/[0.08] px-3 py-1 text-sm font-bold text-teal-200">
                ≈ RM{perVideoPrice(pkg)} {T('per video', 'sevideo')}
                <span className="text-white/35">·</span>
                <span className="text-white/70">
                  {pkg.videos} {T('videos', 'video')}
                </span>
              </p>
              {promo && <CountdownTimer endsAt={promoEndTime()} />}
            </>
          )}
        </div>

        <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <ul className="flex-1 space-y-3.5">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500">
                <Check className="h-3 w-3 text-white" strokeWidth={3} />
              </span>
              <span className="text-[15px] text-white/75">{f}</span>
            </li>
          ))}
        </ul>

        <EnquireButton
          pkg={item.id}
          placement="pricing"
          size="md"
          variant={lead ? 'primary' : isCustom ? 'white' : 'glass'}
          className="mt-8 w-full"
        />
      </div>
    </SpotlightCard>
  );

  if (lead) {
    return (
      <div className="lp-rim relative h-full rounded-[30px] p-[1.5px] shadow-[0_40px_100px_-40px_rgba(168,85,247,0.7)] lg:-translate-y-5">
        {body}
      </div>
    );
  }
  return <div className="h-full">{body}</div>;
}
