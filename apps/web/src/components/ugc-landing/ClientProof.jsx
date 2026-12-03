import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { MessageCircle, TrendingUp, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedCounter from '@/components/AnimatedCounter.jsx';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { adsCaseStudies, adsTotals, costPerResult } from '@/data/adsCaseStudies.js';
import { UGC_TESTIMONIALS } from '@/data/ugcLanding.js';
import { formatNumber } from '@/data/ugcPackages.js';
import { Reveal } from './primitives.jsx';

// WhatsApp chat wallpaper, drawn in CSS (no image request).
const CHAT_BG = {
  backgroundColor: '#efeae2',
  backgroundImage:
    'radial-gradient(rgba(15,23,42,0.055) 1px, transparent 1px), radial-gradient(rgba(15,23,42,0.035) 1px, transparent 1px)',
  backgroundSize: '18px 18px, 18px 18px',
  backgroundPosition: '0 0, 9px 9px',
};

// A client's message, arriving the way it does on WhatsApp: "typing…", then the bubble.
// The bubble holds its place from the start (invisible until it arrives), so the cards
// don't grow when the messages come in — which would push the rest of the page down
// under the visitor, and throw off a jump to #pakej.
function IncomingMessage({ text }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(Boolean(reduce));

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const t = setTimeout(() => setShown(true), 1100);
    return () => clearTimeout(t);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="grid flex-1 content-start items-start px-4 py-5 sm:px-5" style={CHAT_BG}>
      {/* Always laid out, and read by screen readers straight away. */}
      <motion.blockquote
        initial={false}
        animate={shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 8, scale: 0.97 }}
        transition={{ duration: 0.35, delay: shown ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
        className="relative col-start-1 row-start-1 max-w-[94%] origin-top-left rounded-2xl rounded-tl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-slate-800 shadow-[0_1px_1px_rgba(15,23,42,0.12)]"
      >
        <span className="absolute -left-1.5 top-0 h-3 w-3 bg-white [clip-path:polygon(100%_0,0_0,100%_100%)]" />
        {text}
      </motion.blockquote>
      <AnimatePresence initial={false}>
        {!shown && (
          <motion.div
            key="typing"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="col-start-1 row-start-1 inline-flex items-center gap-1 justify-self-start rounded-2xl rounded-tl-md bg-white px-4 py-3.5 shadow-[0_1px_1px_rgba(15,23,42,0.12)]"
            aria-hidden="true"
          >
            {[0, 1, 2].map((i) => (
              <span key={i} className="lp-dot h-2 w-2 rounded-full bg-slate-400" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ChatCard({ initials, name, subtitle, text, children, className }) {
  return (
    <figure
      className={cn(
        'flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-38px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06]',
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500 text-xs font-extrabold text-white">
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
      <IncomingMessage text={text} />
      {children}
    </figure>
  );
}

// Real client messages: the Meta Ads case studies (numbers from Ads Manager, quotes as
// the clients typed them) plus any UGC testimonials added in src/data/ugcLanding.js.
export default function ClientProof() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const avg = adsTotals.spend / adsTotals.results;

  const summary = [
    { value: <AnimatedCounter value={adsTotals.results} />, label: T('messaging conversations from Meta Ads', 'perbualan mesej dari Meta Ads') },
    { value: <AnimatedCounter value={avg} decimals={2} prefix="RM" />, label: T('average cost per conversation', 'purata kos setiap perbualan') },
    { value: <AnimatedCounter value={adsTotals.clients} />, label: T('client campaigns shown here', 'kempen client di bawah') },
  ];

  const card = 'w-[86%] shrink-0 snap-center sm:w-[70%] md:w-auto';

  return (
    <div>
      <Reveal className="mx-auto mb-10 grid max-w-4xl grid-cols-3 divide-x divide-slate-900/10 rounded-[28px] bg-white px-2 py-6 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/[0.06] sm:py-8">
        {summary.map((s, i) => (
          <div key={i} className="px-3 text-center sm:px-6">
            <div className="bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1.5 text-[11px] font-medium leading-snug text-slate-500 sm:text-sm">{s.label}</div>
          </div>
        ))}
      </Reveal>

      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {UGC_TESTIMONIALS.map((t) => (
          <ChatCard
            key={`${t.company}-${t.name}`}
            className={card}
            initials={(t.company || t.name).slice(0, 2).toUpperCase()}
            name={t.company || t.name}
            subtitle={t.company ? t.name : null}
            text={(t.quote && (t.quote[lang] || t.quote.en || t.quote.ms)) || ''}
          />
        ))}

        {adsCaseStudies.map((c) => (
          <ChatCard
            key={c.slug}
            className={card}
            initials={c.initials}
            name={c.client}
            subtitle={c.industry[lang] || c.industry.en}
            text={lang === 'ms' ? c.quote : c.quoteEn}
          >
            <figcaption className="space-y-3 border-t border-slate-100 px-5 py-4">
              <p className="flex items-start gap-2 text-sm font-semibold text-slate-800">
                <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                {c.outcome[lang] || c.outcome.en}
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
                  <MessageCircle className="h-3.5 w-3.5 text-teal-600" />
                  {formatNumber(c.results)} {T('conversations', 'perbualan')}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
                  <Wallet className="h-3.5 w-3.5 text-purple-600" />
                  RM{costPerResult(c.spend, c.results).toFixed(2)} {T('each', 'setiap satu')}
                </span>
              </div>
            </figcaption>
          </ChatCard>
        ))}
      </div>
    </div>
  );
}
