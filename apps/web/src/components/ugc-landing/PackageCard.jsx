import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import CountdownTimer from '@/components/CountdownTimer.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { UGC_PACKAGES, formatRM, packageFeatures, perVideoPrice } from '@/data/ugcPackages.js';

const MAX_PACKAGE_VIDEOS = Math.max(...UGC_PACKAGES.map((p) => p.videos));
import { isPromoActive, promoEndTime } from '@/data/promo.js';
import EnquireButton from './EnquireButton.jsx';

// A UGC package (from src/data/ugcPackages.js). Pass `pkg` for Starter/Growth, or
// `custom` for the quote-based package.
export default function PackageCard({ pkg, custom }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const isCustom = Boolean(custom);
  const item = pkg || custom;
  const popular = Boolean(pkg && pkg.popular);
  const promo = !isCustom && isPromoActive();
  const features = isCustom ? custom.features[lang] || custom.features.en : packageFeatures(pkg, lang);

  const body = (
    <div
      className={cn(
        'relative flex h-full flex-col rounded-[1.65rem] p-7 sm:p-8',
        isCustom ? 'bg-slate-950 text-white' : 'bg-white text-slate-900',
      )}
    >
      {popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-brandkraf-teal to-brandkraf-purple px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-brandkraf-purple/30">
          {T('Most popular', 'Paling popular')}
        </span>
      )}

      <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">{item.name[lang] || item.name.en}</h3>
      <p className={cn('mt-1.5 min-h-[2.5rem] text-sm', isCustom ? 'text-slate-400' : 'text-slate-500')}>
        {item.tagline[lang] || item.tagline.en}
      </p>

      <div className="mt-6 min-h-[7.5rem]">
        {isCustom ? (
          <>
            <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">{T('Custom quote', 'Harga ikut keperluan')}</p>
            <p className="mt-3 text-sm text-slate-400">
              {T(
                `More than ${MAX_PACKAGE_VIDEOS} videos, or several creators? We'll price it for you.`,
                `Nak lebih dari ${MAX_PACKAGE_VIDEOS} video, atau ramai creator? Kami sebut harga untuk anda.`,
              )}
            </p>
          </>
        ) : (
          <>
            {promo && <p className="text-sm font-semibold text-slate-400 line-through">{formatRM(pkg.originalPrice)}</p>}
            <p className="flex items-baseline gap-1.5">
              <span className="bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-[2.6rem] font-extrabold leading-none tracking-tight text-transparent sm:text-5xl">
                {formatRM(pkg.price)}
              </span>
              <span className="font-semibold text-slate-500">{T('/month', '/bulan')}</span>
            </p>
            <p className="mt-4 inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-sm font-bold text-teal-800 ring-1 ring-teal-600/15">
              ≈ RM{perVideoPrice(pkg)} {T('per video', 'sevideo')}
            </p>
            {promo && <CountdownTimer endsAt={promoEndTime()} />}
          </>
        )}
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brandkraf-teal to-brandkraf-purple text-white">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className={cn('text-[15px]', isCustom ? 'text-slate-200' : 'text-slate-700')}>{f}</span>
          </li>
        ))}
      </ul>

      <EnquireButton
        pkg={item.id}
        placement="pricing"
        size="md"
        variant={isCustom ? 'white' : 'gradient'}
        className="mt-8 w-full"
      />
    </div>
  );

  if (popular) {
    return (
      <div className="relative h-full rounded-[1.8rem] bg-gradient-to-b from-brandkraf-teal to-brandkraf-purple p-[2px] shadow-[0_30px_60px_-24px_rgba(139,92,246,0.45)] lg:-translate-y-4">
        {body}
      </div>
    );
  }
  return (
    <div
      className={cn(
        'relative h-full overflow-hidden rounded-[1.8rem]',
        isCustom
          ? 'shadow-[0_30px_60px_-28px_rgba(15,23,42,0.6)]'
          : 'border border-slate-200 shadow-[0_24px_50px_-30px_rgba(15,23,42,0.35)]',
      )}
    >
      {body}
    </div>
  );
}
