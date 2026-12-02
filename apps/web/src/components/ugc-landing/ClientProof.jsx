import React from 'react';
import { MessageCircle, TrendingUp, Wallet } from 'lucide-react';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { adsCaseStudies, costPerResult } from '@/data/adsCaseStudies.js';
import { UGC_TESTIMONIALS } from '@/data/ugcLanding.js';
import { formatNumber } from '@/data/ugcPackages.js';

// Subtle WhatsApp chat wallpaper, drawn in CSS (no image request).
const CHAT_BG = {
  backgroundColor: '#efeae2',
  backgroundImage:
    'radial-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), radial-gradient(rgba(15,23,42,0.035) 1px, transparent 1px)',
  backgroundSize: '18px 18px, 18px 18px',
  backgroundPosition: '0 0, 9px 9px',
};

function ChatHeader({ initials, name, subtitle }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 bg-white px-5 py-3.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brandkraf-teal to-brandkraf-purple text-xs font-extrabold text-white">
        {initials}
      </span>
      <div className="min-w-0">
        <p className="truncate font-bold text-slate-900">{name}</p>
        {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
      </div>
      <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-[#25D366]/12 px-2.5 py-1 text-[11px] font-bold text-[#128C4A]">
        <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
      </span>
    </div>
  );
}

function Bubble({ children }) {
  return (
    <div className="flex-1 px-4 py-5 sm:px-5" style={CHAT_BG}>
      <blockquote className="relative max-w-[94%] rounded-2xl rounded-tl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-slate-800 shadow-[0_1px_1px_rgba(15,23,42,0.12)]">
        <span className="absolute -left-1.5 top-0 h-3 w-3 bg-white [clip-path:polygon(100%_0,0_0,100%_100%)]" />
        {children}
      </blockquote>
    </div>
  );
}

// Real client messages: the Meta Ads case studies (numbers from Ads Manager, quotes as
// the clients typed them) plus any UGC testimonials added in src/data/ugcLanding.js.
export default function ClientProof() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
      {UGC_TESTIMONIALS.map((t) => (
        <figure key={`${t.company}-${t.name}`} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_22px_45px_-28px_rgba(15,23,42,0.4)]">
          <ChatHeader
            initials={(t.company || t.name).slice(0, 2).toUpperCase()}
            name={t.company || t.name}
            subtitle={t.company ? t.name : null}
          />
          <Bubble>{(t.quote && (t.quote[lang] || t.quote.en || t.quote.ms)) || ''}</Bubble>
        </figure>
      ))}

      {adsCaseStudies.map((c) => (
        <figure key={c.slug} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_22px_45px_-28px_rgba(15,23,42,0.4)]">
          <ChatHeader initials={c.initials} name={c.client} subtitle={c.industry[lang] || c.industry.en} />
          <Bubble>{lang === 'ms' ? c.quote : c.quoteEn}</Bubble>
          <figcaption className="mt-auto space-y-3 border-t border-slate-100 px-5 py-4">
            <p className="flex items-start gap-2 text-sm font-semibold text-slate-800">
              <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              {c.outcome[lang] || c.outcome.en}
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
                <MessageCircle className="h-3.5 w-3.5 text-teal-600" />
                {formatNumber(c.results)} {T('messaging conversations', 'perbualan mesej')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
                <Wallet className="h-3.5 w-3.5 text-purple-600" />
                RM{costPerResult(c.spend, c.results).toFixed(2)} {T('per conversation', 'setiap perbualan')}
              </span>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
