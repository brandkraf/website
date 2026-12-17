import React from 'react';
import { ArrowRight, ArrowUpRight, Coins, Eye, MessageCircle, Play, TrendingUp, Wallet } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { adsCaseStudies, adsTotals, costPerResult } from '@/data/adsCaseStudies.js';
import { CASE_NOTES, CASE_VIDEOS } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import { useVideoLightbox } from '@/components/ugc-landing/VideoLightbox.jsx';

// The Meta Ads results (src/data/adsCaseStudies.js: the clients' Ads Manager reports,
// campaign goal "messaging conversations"), for two slides: the numbers at a glance
// (ResultsBoard), then each client's story (CaseStudyCards).

const num = (n) => n.toLocaleString('en-MY');
const rm = (n, digits = 2) => `RM${n.toLocaleString('en-MY', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;

// A bar never fills its track: room for the number at its end.
const BAR_MAX = 80;

export function ResultsBoard() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  const kpis = [
    { icon: MessageCircle, value: num(adsTotals.results), label: T('messaging conversations started', 'perbualan mesej dimulakan') },
    { icon: Coins, value: rm(adsTotals.spend / adsTotals.results), label: T('average cost per conversation', 'purata kos setiap perbualan') },
    { icon: Eye, value: num(adsTotals.impressions), label: T('ad impressions', 'paparan iklan (impressions)') },
    { icon: Wallet, value: rm(adsTotals.spend, 0), label: T('total ad spend, 4 clients', 'jumlah belanja iklan, 4 client') },
  ];

  const rows = [...adsCaseStudies].sort((a, b) => b.results - a.results);
  const max = rows[0].results;

  return (
    <>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {kpis.map((k, i) => (
          <Reveal key={k.label} delay={i * 0.05} className="h-full">
            <div className="flex h-full flex-col-reverse justify-end rounded-3xl bg-white/[0.035] p-5 ring-1 ring-white/10 sm:p-6">
              <dt className="mt-1.5 text-sm leading-snug text-white/55">{k.label}</dt>
              <dd className="text-[1.75rem] font-extrabold leading-none tracking-tight text-white sm:text-4xl">{k.value}</dd>
              <k.icon aria-hidden="true" className="mb-4 h-5 w-5 text-teal-300" />
            </div>
          </Reveal>
        ))}
      </dl>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <figure className="h-full rounded-3xl bg-white/[0.035] p-5 ring-1 ring-white/10 sm:p-7">
            <figcaption>
              <p className="font-bold text-white">{T('Conversations by client', 'Perbualan ikut client')}</p>
              <p className="mt-1 text-sm text-white/45">
                {T('Point at a bar for its cost per conversation.', 'Tunjuk pada bar untuk kos setiap perbualan.')}
              </p>
            </figcaption>
            <ul className="mt-6 space-y-5">
              {rows.map((c) => {
                const cost = costPerResult(c.spend, c.results);
                const pct = (c.results / max) * BAR_MAX;
                const detail = `${rm(cost)} ${T('per conversation', 'setiap perbualan')} · ${rm(c.spend, 0)} ${T('ad spend', 'belanja iklan')}`;
                return (
                  <li
                    key={c.slug}
                    tabIndex={0}
                    aria-label={`${c.client}: ${num(c.results)} ${T('conversations', 'perbualan')}, ${detail}`}
                    className="group grid grid-cols-[minmax(0,8.5rem)_1fr] items-center gap-4 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-teal-300/60 sm:grid-cols-[minmax(0,10rem)_1fr]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white/85">{c.client}</p>
                      <p className="truncate text-xs text-white/45">{c.industry[lang]}</p>
                    </div>
                    <div className="relative h-5">
                      <div className="absolute inset-y-0 left-0 rounded-r-[4px] bg-teal-400 transition-opacity group-hover:opacity-90" style={{ width: `${pct}%` }} />
                      <span className="absolute top-1/2 -translate-y-1/2 pl-2.5 text-sm font-bold text-white" style={{ left: `${pct}%` }}>
                        {num(c.results)}
                      </span>
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-0 z-10 mb-2 whitespace-nowrap rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        {detail}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </figure>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="h-full rounded-3xl bg-gradient-to-br from-teal-400/[0.09] via-white/[0.03] to-purple-500/[0.10] p-5 ring-1 ring-teal-300/20 sm:p-7">
            <p className="font-bold text-white">{T("What it did for the business", 'Kesan pada bisnes client')}</p>
            <ul className="mt-5 space-y-4">
              {adsCaseStudies.map((c) => (
                <li key={c.slug} className="flex gap-3">
                  <TrendingUp aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                  <p className="text-[15px] leading-snug text-white/70">
                    <span className="font-bold text-white">{c.client}:</span> {CASE_NOTES[c.slug].outcome[lang]}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-white/40">{T('As the clients told us on WhatsApp.', 'Seperti yang client beritahu kami di WhatsApp.')}</p>
          </div>
        </Reveal>
      </div>

      <p className="mx-auto mt-5 text-center text-xs leading-relaxed text-white/40">
        {T(
          "Source: the clients' Meta Ads Manager reports. Campaign goal: messaging conversations with customers.",
          'Sumber: laporan Meta Ads Manager client. Matlamat kempen: perbualan mesej dengan pelanggan.',
        )}
      </p>
    </>
  );
}

// Each client's story on a light slide: what changed, the numbers, their own words.
export function CaseStudyCards() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const { open } = useVideoLightbox();

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {adsCaseStudies.map((c, i) => {
          const note = CASE_NOTES[c.slug];
          const vids = CASE_VIDEOS[c.slug];
          const metrics = [
            { label: T('conversations', 'perbualan'), value: num(c.results) },
            { label: T('per conversation', 'setiap perbualan'), value: rm(costPerResult(c.spend, c.results)) },
            { label: T('ad spend', 'belanja iklan'), value: rm(c.spend, 0) },
          ];
          return (
            <Reveal key={c.slug} delay={(i % 2) * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-[28px] bg-white p-5 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06] sm:p-7">
                <header className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500 text-xs font-extrabold text-white">
                    {c.initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-950 md:text-[1.35rem] lg:text-2xl">{c.client}</h3>
                    <p className="truncate text-sm text-slate-500">{c.industry[lang]}</p>
                  </div>
                  <span className="ml-auto shrink-0 rounded-full bg-slate-900/[0.05] px-3 py-1 text-xs font-bold text-slate-600">Meta Ads</span>
                </header>

                <p className="mt-5 text-xl font-extrabold leading-snug tracking-tight text-slate-950 sm:text-[1.4rem]">{note.outcome[lang]}</p>

                <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-slate-900/[0.07] ring-1 ring-slate-900/[0.07]">
                  {metrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse bg-[#f8f8fa] px-3 py-3 sm:px-4">
                      <dt className="mt-0.5 text-xs text-slate-500">{m.label}</dt>
                      <dd className="text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">{m.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* data-detail: left out when the investor deck is presented full screen. */}
                <blockquote data-detail="" className="mt-5 rounded-2xl rounded-tl-md bg-[#efeae2] px-4 py-3 text-[15px] leading-relaxed text-slate-800">
                  “{lang === 'ms' ? note.quote : note.quoteEn}”
                </blockquote>

                <p data-detail="" className="mt-4 flex items-start gap-2 text-sm leading-snug text-slate-500">
                  <ArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  {note.next[lang]}
                </p>

                {vids && (
                  <button
                    type="button"
                    onClick={() => open(vids.videos.map((guid) => ({ guid, client: c.client, categoryLabel: vids.kind[lang] })), 0, 'sales-kit-case')}
                    className="pd-noprint mt-5 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    {T(`Watch the videos we made for ${c.client}`, `Tonton video yang kami buat untuk ${c.client}`)}
                  </button>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-7 flex flex-col items-center gap-3 text-center">
        <a
          href="/portfolio/paid-advertising"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-teal-700 transition hover:bg-teal-600/10"
        >
          {T('Full case studies on our website', 'Kajian kes penuh di website kami')}
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <p className="max-w-2xl text-xs leading-relaxed text-slate-500">
          {T(
            "Numbers from each client's Meta Ads Manager report. Sales results and quotes are the clients' own, from WhatsApp.",
            'Angka dari laporan Meta Ads Manager setiap client. Hasil jualan dan petikan adalah kata-kata client sendiri, dari WhatsApp.',
          )}
        </p>
      </div>
    </>
  );
}
