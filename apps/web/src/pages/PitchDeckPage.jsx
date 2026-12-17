import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clapperboard,
  Coffee,
  Eye,
  FileText,
  Handshake,
  Home,
  Info,
  Landmark,
  List,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Pause,
  MessageCircle,
  Mic,
  Monitor,
  Phone,
  Play,
  Presentation,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import LandingStyles, { PAGE_BG } from '@/components/ugc-landing/LandingStyles.jsx';
import { Eyebrow, GLOW, GRID, Glow, Reveal, SectionHeading, Serif, useIdleOffscreen } from '@/components/ugc-landing/primitives.jsx';
import LogoStrip from '@/components/ugc-landing/LogoStrip.jsx';
import PortfolioGrid from '@/components/ugc-landing/PortfolioGrid.jsx';
import { VideoLightboxProvider, useVideoLightbox } from '@/components/ugc-landing/VideoLightbox.jsx';
import SalesKitStyles from '@/components/sales-kit/SalesKitStyles.jsx';
import { CaseStudyCards } from '@/components/sales-kit/AdsResults.jsx';
import QrCode from '@/components/sales-kit/QrCode.jsx';
import { NotesView, isNotesView, usePresenterSync } from '@/components/sales-kit/notes.jsx';
import {
  AgendaDialog,
  PresenterBar,
  SalesKitHeader,
  useFullscreen,
  useIdle,
  usePresenter,
  usePresenterKeys,
} from '@/components/sales-kit/presenter.jsx';
import PitchStyles from '@/components/pitch-deck/PitchStyles.jsx';
import PosterWall from '@/components/pitch-deck/PosterWall.jsx';
import InvestorTools, { useInvestor } from '@/components/pitch-deck/InvestorTools.jsx';
import { clearPrint, fitForPrint, useBlankScreen, useFitSlides, useWakeLock } from '@/components/pitch-deck/present.js';
import { Fig, FiguresContext, Kpi, Meters, PlanBar, PriceBars, RevenueChart, Todo, compactRM, has, pct, useFigures } from '@/components/pitch-deck/figures.jsx';
import { UGC_PACKAGES, perVideoPrice, shortName } from '@/data/ugcPackages.js';
import { BRAND_STATS, LANDING_PORTFOLIO, posterUrl } from '@/data/ugcLanding.js';
import { FOUNDER, TEAM_GROUPS, TEAM_SIZE } from '@/data/team.js';
import { COMPANY } from '@/data/salesKit.js';
import { EMAIL, OFFICE, OFFICE_FULL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY, whatsappUrl } from '@/data/office.js';
import {
  BENCHMARK_FLOOR,
  COMPARABLES,
  DEAL_OPTIONS,
  DECK_DATE,
  DISCLAIMER,
  FAQS,
  FIGURES,
  FOUNDER_FACTS,
  FUND_PLANS,
  MARKET_FACTS,
  MILESTONES,
  NEXT_STEPS,
  PITCH_SLIDES,
  PRICE_BENCHMARKS,
  RAISE,
  REPORTING,
  RISKS,
  SOURCES,
  USE_OF_FUNDS,
  WHY_NOW,
  benchmarkPerVideo,
  investorMessage,
  raiseText,
  rm,
} from '@/data/pitchDeck.js';
import { PITCH_BEFORE, PITCH_NOTES } from '@/data/pitchDeckNotes.js';

// The investor presentation: www.brandkraf.com/pitch-deck. Built on the sales kit's
// presenter (keys and clickers, agenda, full screen, a notes window that follows the
// slides), English only. Content and figures: src/data/pitchDeck.js; the founder's
// script: src/data/pitchDeckNotes.js. Fifteen slides make the presentation, three more
// are the appendix. Private by design: noindexed and out of the sitemap
// (src/data/adLandingPages.js), no ad tags, Google Analytics off on this address
// (index.html), no tracked contact buttons, and only the site's origin is sent as the
// referrer, so an investor's name in a personal link (?for=Name) stays in the browser.

// The investor a personal link was made for (?for=Name): on the cover and on every
// printed page.
const DeckContext = React.createContext({ name: '' });

const SLIDES = PITCH_SLIDES.map(({ id, title }) => ({ id, title }));
const SLIDE_IDS = SLIDES.map((s) => s.id);
const slideNo = (id) => SLIDE_IDS.indexOf(id) + 1;
const slideTitle = (id) => (SLIDES.find((sl) => sl.id === id) || {}).title;
const pad = (n) => String(n).padStart(2, '0');
const SOURCE_KEYS = Object.keys(SOURCES);

const SHEET = 'relative z-10 -mt-8 rounded-t-[2rem] sm:-mt-10 sm:rounded-t-[2.75rem]';
const DARK_SHEET = 'bg-[#07070c] shadow-[0_-28px_60px_-28px_rgba(15,23,42,0.45)]';
const LIGHT_SHEET = 'bg-[#f4f4f7] text-slate-950';
const CARD = 'rounded-3xl border border-white/[0.08] bg-white/[0.03]';
const LABEL = 'text-[11px] font-bold uppercase tracking-[0.22em]';

const pillBtn =
  'inline-flex h-14 shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2.5 rounded-full px-8 text-base font-bold transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 sm:text-[17px]';
const gradientBtn =
  'lp-shine bg-gradient-to-r from-[hsl(175_72%_41%)] via-[hsl(220_75%_58%)] to-[hsl(280_74%_56%)] text-white shadow-[0_10px_40px_-10px_rgba(45,212,191,0.65)] hover:shadow-[0_14px_50px_-10px_rgba(168,85,247,0.7)]';

// The packages, cheapest per video first.
const PACKAGES = [...UGC_PACKAGES].sort((a, b) => perVideoPrice(a) - perVideoPrice(b));
const LOWEST = perVideoPrice(PACKAGES[0]);
const HIGHEST = perVideoPrice(PACKAGES[PACKAGES.length - 1]);
// The package the where-we-fit chart compares: like for like with the 30-video benchmarks.
const COMPARED = UGC_PACKAGES.find((p) => p.videos === 30) || PACKAGES[Math.floor(PACKAGES.length / 2)];
const PRICE_SOURCES = PRICE_BENCHMARKS.map((b) => b.source);
const SALES_TEAM = (TEAM_GROUPS.find((g) => g.department === 'Sales') || { members: [] }).members.length;

// Real client videos for the "what we sell" slide: every category in turn.
function pickReel() {
  const lists = LANDING_PORTFOLIO.map((c) => c.videos.map((v) => ({ guid: v.guid, client: v.client, categoryId: c.id, categoryLabel: c.en })));
  const longest = Math.max(0, ...lists.map((l) => l.length));
  const out = [];
  for (let i = 0; i < longest; i += 1) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

const STUDIO_SETS = [
  { id: 'office', icon: Briefcase, title: 'Office set', uses: 'Explainers, B2B and talking-head videos', alt: 'Concept image of the office set: a desk, shelves and soft lighting in a small corner' },
  { id: 'home', icon: Home, title: 'Home set', uses: 'Lifestyle, family and home products', alt: 'Concept image of the home set: a cosy living room corner with a sofa' },
  { id: 'cafe', icon: Coffee, title: 'Cafe corner', uses: 'F&B, lifestyle and reviews', alt: 'Concept image of the cafe corner: a small counter and seating like a cafe' },
  { id: 'podcast', icon: Mic, title: 'Podcast set', uses: 'Podcasts and interviews', alt: 'Concept image of the podcast set: two chairs, microphones and acoustic panels' },
];

// A slide: at least a screen tall on laptops and bigger, content centred in it. Phones
// and tablets in portrait just scroll. Presenting full screen, each one fits the screen
// (useFitSlides). In the PDF each one starts a page and carries a footer with the
// investor's name, the date and its number.
function Slide({ id, className, light = false, children }) {
  const { name } = React.useContext(DeckContext);
  return (
    <section id={id} data-slide="" aria-label={slideTitle(id)} className={cn('relative lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center', className)}>
      {children}
      <p aria-hidden="true" className={cn('pd-print-footer absolute inset-x-0 bottom-0 hidden max-w-none items-center justify-between gap-8 px-12 pb-5 text-xs', light ? 'text-slate-600' : 'text-white/60')}>
        <span>
          BrandKraf · Investor presentation{name ? ` · Prepared for ${name}` : ''} · {DECK_DATE} · Private and confidential
        </span>
        <span className="tabular-nums">
          {pad(slideNo(id))} / {pad(SLIDES.length)}
        </span>
      </p>
    </section>
  );
}

// Source numbers for a market fact: they link to the sources slide.
function Src({ keys, light = false }) {
  return (
    <sup className="ml-0.5 whitespace-nowrap text-[0.62em] font-bold not-italic tracking-normal">
      {keys.map((k, i) => (
        <React.Fragment key={k}>
          {i > 0 && <span className={light ? 'text-slate-600' : 'text-white/55'}>,</span>}
          <a
            href={`#src-${k}`}
            className={cn('hover:underline', light ? 'text-teal-700' : 'text-teal-300/90')}
            aria-label={`Source ${SOURCE_KEYS.indexOf(k) + 1}: ${SOURCES[k].label}`}
          >
            {SOURCE_KEYS.indexOf(k) + 1}
          </a>
        </React.Fragment>
      ))}
    </sup>
  );
}

// The address decides what shows: the presentation, or (?notes=1, in its own window)
// the presenter's notes for it.
export default function PitchDeckPage() {
  const { search } = useLocation();
  const investor = useInvestor();
  if (isNotesView(search)) {
    return (
      <NotesView
        slides={SLIDES}
        notes={PITCH_NOTES}
        before={PITCH_BEFORE}
        channel="brandkraf-pitch-deck"
        summary={investor.name ? [`Prepared for ${investor.name}`] : []}
        title="Presenter notes | BrandKraf investor deck"
        waitingText="Waiting for the presentation. Open the investor deck in another window of this browser: these notes then follow it on their own."
      />
    );
  }
  return (
    <FiguresContext.Provider value={{ hide: investor.hideFigures }}>
      <PitchDeck name={investor.name} />
    </FiguresContext.Provider>
  );
}

function PitchDeck({ name }) {
  const rootRef = useRef(null);
  const { hide } = useFigures();

  // Full screen changes the slides' shape (present mode), so it returns to the top of
  // the slide that was showing.
  const presenter = usePresenter(SLIDE_IDS, { snap: true });
  const { index, count, next, prev, goTo } = presenter;
  const fullscreen = useFullscreen();
  const idle = useIdle();
  const [agendaOpen, setAgendaOpen] = useState(false);
  const [blank, setBlank] = useBlankScreen();
  usePresenterKeys({ next, prev, toggleFullscreen: fullscreen.supported ? fullscreen.toggle : null });
  usePresenterSync({ index, count, next, prev, goTo, channel: 'brandkraf-pitch-deck' });

  // Present mode: full screen, each slide fits the screen (present.js), and the screen
  // stays awake.
  const indexRef = useRef(index);
  indexRef.current = index;
  const realign = useCallback((i) => goTo(i, { instant: true }), [goTo]);
  useFitSlides(rootRef, fullscreen.on, indexRef, realign);
  useWakeLock(fullscreen.on);

  // Printing, from the button or with Ctrl+P: every picture loads, each slide is scaled to
  // fit its page (present.js), and the PDF is named for the investor ("BrandKraf investor
  // presentation, prepared for …, December 2026"). Afterwards the slides go back as they
  // were, fitted to the screen again if the deck is presenting.
  useEffect(() => {
    let saved = null;
    const before = () => {
      document.querySelectorAll('.pd-root img[loading="lazy"]').forEach((img) => {
        img.loading = 'eager';
      });
      if (rootRef.current) fitForPrint(rootRef.current);
      saved = document.title;
      document.title = pdfTitle(name);
    };
    const after = () => {
      if (rootRef.current) clearPrint(rootRef.current);
      window.dispatchEvent(new Event('resize'));
      if (saved !== null) document.title = saved;
      saved = null;
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, [name]);

  // Sharper videos on laptops and TVs; phones keep the lighter file.
  const [quality] = useState(() => (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches ? '720p' : '480p'));

  useIdleOffscreen(rootRef);

  // Google Analytics stays off here, also when the deck is reached without a page load
  // (index.html covers the usual case, a link opened directly).
  useLayoutEffect(() => {
    window['ga-disable-G-PYXG7BHCNC'] = true;
  }, []);

  // A #slide in the link opens the presentation there.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'instant' }));
  }, []);

  // Dark page: match the body, so overscroll doesn't flash white.
  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = PAGE_BG;
    return () => {
      document.body.style.backgroundColor = prevBg;
    };
  }, []);

  // "Start": full screen on a laptop or desktop, then on to the second slide (once the
  // screen has settled, or straight away if full screen isn't on offer).
  const start = useCallback(() => {
    const wantFull = fullscreen.supported && !fullscreen.on && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!wantFull) {
      goTo(1);
      return;
    }
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      goTo(1);
    };
    const onChange = () => setTimeout(go, 250);
    document.addEventListener('fullscreenchange', onChange, { once: true });
    document.addEventListener('webkitfullscreenchange', onChange, { once: true });
    setTimeout(go, 900);
    fullscreen.toggle();
  }, [fullscreen, goTo]);

  const jump = useCallback(
    (i) => {
      setAgendaOpen(false);
      // After the agenda has closed (it locks page scrolling while open).
      setTimeout(() => goTo(i, { instant: Math.abs(i - index) > 2 }), 120);
    },
    [goTo, index],
  );

  const message = investorMessage(name);
  const deck = useMemo(() => ({ name }), [name]);

  return (
    <DeckContext.Provider value={deck}>
    <VideoLightboxProvider quality={quality} enquire={false}>
      <div
        ref={rootRef}
        className="pd-root sk-root lp-root min-h-screen overflow-x-clip text-white antialiased"
        style={{ backgroundColor: PAGE_BG }}
        data-sk-idle={idle && !agendaOpen ? '' : undefined}
        data-sk-fs={fullscreen.on ? '' : undefined}
      >
        <Helmet defer={false}>
          <title>BrandKraf | Investor Presentation</title>
          {/* A typographic apostrophe (’), not a straight one: tools/prerender-head.js reads
              this text up to the first straight quote mark, and the link preview
              (WhatsApp, Facebook) comes from what it writes. */}
          <meta
            name="description"
            content="BrandKraf’s investor presentation: our business, clients, team and the plan for a new studio. For invited investors."
          />
          <meta property="og:locale" content="en_MY" />
          {/* Only the origin goes out as the referrer, never the path and its ?for=Name. */}
          <meta name="referrer" content="strict-origin" />
        </Helmet>
        <LandingStyles />
        <SalesKitStyles />
        <PitchStyles />
        <SalesKitHeader slides={SLIDES} index={index} goTo={goTo} onAgenda={() => setAgendaOpen(true)} fullscreen={fullscreen} showLanguage={false} />

        <main>
          <CoverSlide name={name} onStart={start} onAgenda={() => setAgendaOpen(true)} />
          <SnapshotSlide />
          <ProblemSlide />
          <WhyNowSlide />
          <SolutionSlide />
          <ResultsSlide />
          <TractionSlide hide={hide} />
          <GrowthSlide />
          <FitSlide />
          <TeamSlide />
          <StudioSlide />
          <FundsSlide hide={hide} />
          <DealSlide />
          <RisksSlide />
          <NextStepsSlide message={message} />
          <WorkSlide />
          <FaqSlide />
          <SourcesSlide />
        </main>

        <footer className="border-t border-white/[0.06] px-4 pb-24 pt-8 text-center text-xs leading-relaxed text-white/60 md:pb-8">
          <p className="mx-auto max-w-3xl">{DISCLAIMER}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} BrandKraf · Registered business {COMPANY.registration} ·{' '}
            <a href="https://www.brandkraf.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              www.brandkraf.com
            </a>
          </p>
        </footer>

        <PresenterBar index={index} count={count} next={next} prev={prev} onAgenda={() => setAgendaOpen(true)} />
        <AgendaDialog open={agendaOpen} onOpenChange={setAgendaOpen} slides={SLIDES} index={index} onSelect={jump} tools={<InvestorTools onDone={() => setAgendaOpen(false)} />} />
        {blank && (
          <button
            type="button"
            onClick={() => setBlank(false)}
            className="pd-noprint fixed inset-0 z-[80] cursor-none bg-black focus:outline-none"
            aria-label="The screen is blank. Press any key or click to show the slide again."
            autoFocus
          />
        )}
      </div>
    </VideoLightboxProvider>
    </DeckContext.Provider>
  );
}

// The PDF's file name (browsers suggest the page title): no characters a file name
// can't hold.
function pdfTitle(name) {
  const title = `BrandKraf investor presentation, ${name ? `prepared for ${name}, ` : ''}${DECK_DATE}`;
  return title.replace(/[\\/:*?"<>|]/g, '');
}

/* ── 1. Cover ─────────────────────────────────────────────────────────────────────── */
function CoverSlide({ name, onStart, onAgenda }) {
  const [still, setStill] = useState(false);
  const stats = [
    { value: BRAND_STATS.videos, label: 'videos produced' },
    { value: BRAND_STATS.brands, label: 'brands served' },
    { value: String(TEAM_SIZE), label: 'people in-house' },
  ];
  return (
    <Slide id="cover" className="flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 lg:py-24">
      <PosterWall paused={still} className="opacity-50 lg:opacity-60" />
      {/* Darker in the middle, so the headline reads over the posters. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgba(7,7,12,0.94),rgba(7,7,12,0.72)_55%,rgba(7,7,12,0.4))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#07070c] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#07070c] to-transparent" />
      <Glow className="-left-48 -top-48" w={640} rgb={GLOW.teal} alpha={0.18} />
      <Glow className="-right-48 top-0" w={704} rgb={GLOW.purple} alpha={0.22} />
      <div className="container-custom relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#0b0b13]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/65 sm:text-xs">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
            <span className="truncate">{name ? `Prepared for ${name}` : `Investor presentation · ${DECK_DATE}`}</span>
          </p>
          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.3rem] xl:text-[5rem]">
            We make the videos Malaysian businesses
            <Serif gradient className="mt-1 block text-[1.06em] leading-[1]">
              sell with.
            </Serif>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
            Short videos for brands, from the script to the final edit, from RM{LOWEST} a video. We are raising {raiseText()} to build our own studio and grow.
          </p>
          <dl className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse bg-[#0b0b13]/90 px-3 py-4 sm:px-5">
                <dt className="mt-1 text-xs text-white/60 sm:text-sm">{s.label}</dt>
                <dd className="bg-gradient-to-r from-teal-200 to-purple-300 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-[2rem]">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="pd-noprint mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button type="button" onClick={onStart} className={cn(pillBtn, gradientBtn, 'w-full sm:w-auto')}>
              <Presentation className="relative z-[2] h-5 w-5" />
              <span className="relative z-[2]">Start the presentation</span>
            </button>
            <button
              type="button"
              onClick={onAgenda}
              aria-haspopup="dialog"
              className={cn(pillBtn, 'w-full border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.09] sm:w-auto')}
            >
              <List className="h-5 w-5" />
              Agenda
            </button>
          </div>
          <p className="pd-noprint mx-auto mt-4 hidden text-sm text-white/60 [@media(hover:hover)_and_(pointer:fine)]:block">
            Tip: → and ← (or a presentation clicker) move between slides. F: full screen. B: blank screen.
          </p>
          <p className="mx-auto max-w-none mt-6 flex items-center justify-center gap-2 text-xs text-white/60">
            <Lock className="h-3.5 w-3.5" /> For invited investors only. Private and confidential.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setStill((v) => !v)}
        aria-pressed={still}
        className="pd-noprint motion-reduce:hidden absolute bottom-5 right-5 z-10 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#0b0b13]/80 px-3.5 text-xs font-semibold text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 sm:bottom-6 sm:right-6"
      >
        {still ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5 fill-current" />}
        {still ? 'Play the background' : 'Pause the background'}
      </button>
    </Slide>
  );
}

/* ── 2. The short version ─────────────────────────────────────────────────────────── */
// The raise, as the first cell of the snapshot's figures row.
function Raise({ className }) {
  return (
    <div className={cn('flex flex-col-reverse justify-end', className)}>
      <dt className="mt-1.5 text-xs text-white/60 sm:text-sm">we are raising</dt>
      <dd className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">{RAISE.min === RAISE.max ? rm(RAISE.max) : `${compactRM(RAISE.min)} to ${compactRM(RAISE.max)}`}</dd>
    </div>
  );
}

// Columns for the snapshot's figures row, by how many cells it has (the raise plus the
// figures shown), so a hidden figure never leaves an empty cell.
const ROW_COLS = ['grid-cols-1', 'grid-cols-2', 'grid-cols-1 sm:grid-cols-3', 'grid-cols-2 lg:grid-cols-4'];

function SnapshotSlide() {
  const { hide } = useFigures();
  const latest = [...FIGURES.revenue].reverse().find((y) => has(y.value) && !y.partial);
  // A figure that isn't in the deck yet is left out of a link sent with figures hidden.
  const kpis = [
    { label: latest ? `revenue in ${latest.label}` : 'revenue, latest full year', value: latest ? latest.value : null, format: compactRM },
    { label: FIGURES.netProfitYear ? `net profit in ${FIGURES.netProfitYear}` : 'net profit, latest full year', value: FIGURES.netProfit, format: compactRM },
    { label: 'in business since', value: FIGURES.foundedYear },
  ].filter((k) => has(k.value) || !hide);
  const kpiValue = 'text-xl font-extrabold tracking-tight text-white sm:text-2xl';
  const reasons = [
    {
      icon: BadgeCheck,
      title: 'A working business',
      body: `${BRAND_STATS.videos} videos for ${BRAND_STATS.brands} brands, a team of ${TEAM_SIZE} and clients across Peninsular Malaysia.`,
    },
    {
      icon: TrendingUp,
      title: 'A market that keeps growing',
      body: 'Every business now sells with short videos on social media, and ad money has followed.',
    },
    {
      icon: Clapperboard,
      title: 'A clear use for the money',
      body: 'Our own four-set studio: more videos a day at a lower cost. Plus crews, marketing and a reserve.',
    },
    {
      icon: Handshake,
      title: 'Hands-off for you',
      body: 'Shares or a profit share. The team runs the business; you get a report every month.',
    },
  ];
  return (
    <Slide id="snapshot" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-12"
          eyebrow="The short version"
          title={
            <>
              A working business with real clients, a team of {TEAM_SIZE} <Serif gradient>and a plan to grow.</Serif>
            </>
          }
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.06} className={cn(CARD, 'p-6')}>
              <span className="flex items-center justify-between">
                <r.icon className="h-6 w-6 text-teal-300" />
                <span className="text-sm font-bold tabular-nums text-white/60">{pad(i + 1)}</span>
              </span>
              <h3 className="mt-5 text-xl font-extrabold tracking-tight text-white">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{r.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-5">
          {kpis.length ? (
            <dl className={cn('grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10', ROW_COLS[kpis.length])}>
              <Raise className="bg-[#0b0b13] px-5 py-5" />
              {kpis.map((k) => (
                <Kpi key={k.label} className="bg-[#0b0b13] px-5 py-5" label={k.label} value={k.value} format={k.format} valueClassName={kpiValue} />
              ))}
            </dl>
          ) : (
            <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-[#0b0b13] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <dl className="shrink-0">
                <Raise />
              </dl>
              <p className="max-w-xl text-balance text-sm leading-relaxed text-white/60 sm:text-right">
                Revenue, profit and our accounts are shared in full after a first conversation.
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </Slide>
  );
}

/* ── 3. The problem ───────────────────────────────────────────────────────────────── */
function ProblemSlide() {
  const pains = [
    { icon: UserRound, who: 'The owner', body: 'No time, no crew and no one to put on camera. The posts slow down, then stop, and customers go to whoever shows up.' },
    { icon: Users, who: 'A video team of its own', body: 'A videographer, an editor and talent on the payroll: more than most small businesses can carry, and idle between shoots.' },
    {
      icon: Building2,
      who: 'An agency or creator platform',
      body: (
        <>
          The published packages we found start at RM{BENCHMARK_FLOOR} a video, and agencies often bill monthly.
          <Src keys={PRICE_SOURCES} />
        </>
      ),
    },
  ];
  return (
    <Slide id="problem" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
      <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_20%,transparent_75%)]`} />
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-10"
          eyebrow="The problem"
          title={
            <>
              Every business now sells on social media. <Serif>Most can&rsquo;t make the videos it takes.</Serif>
            </>
          }
          intro="A small business needs new videos every week to sell online, and has no affordable way to get them made well."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {pains.map((p, i) => (
            <Reveal key={p.who} delay={i * 0.06} className={cn(CARD, 'p-6')}>
              <p.icon className="h-6 w-6 text-purple-300" />
              <h3 className="mt-4 text-lg font-extrabold tracking-tight text-white">{p.who}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{p.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <p className={cn(LABEL, 'mx-auto text-center text-white/60')}>The market we sell to</p>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {MARKET_FACTS.map((f) => (
              <div key={f.value} className="flex flex-col-reverse justify-end bg-[#0b0b13] px-4 py-5 sm:px-6">
                <dt className="mt-1.5 text-xs leading-snug text-white/55 sm:text-sm">
                  {f.label}
                  <Src keys={f.sources} />
                </dt>
                <dd className="bg-gradient-to-r from-teal-200 to-purple-300 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-[2rem]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ── 4. Why now ───────────────────────────────────────────────────────────────────── */
function WhyNowSlide() {
  const icons = { digital: TrendingUp, social: Megaphone, commerce: Wallet };
  return (
    <Slide id="why-now" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-12"
          eyebrow="Why now"
          title={
            <>
              The money and the shoppers have <Serif>moved to short video.</Serif>
            </>
          }
          intro="Five years ago a few photos were enough. Today a business without video doesn't show up where its customers spend their time."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {WHY_NOW.map((w, i) => {
            const Icon = icons[w.id] || TrendingUp;
            return (
              <Reveal key={w.id} delay={i * 0.06} className={cn(CARD, 'flex flex-col p-6 sm:p-7')}>
                <Icon className="h-6 w-6 text-teal-300" />
                <h3 className="mt-4 text-xl font-extrabold tracking-tight text-white">
                  {w.title}
                  <Src keys={w.sources} />
                </h3>
                {w.meters && (
                  <div className="mt-6">
                    <Meters items={w.meters} />
                    {w.caption && <p className="mt-4 text-sm text-white/60">{w.caption}</p>}
                  </div>
                )}
                {w.body && <p className="mt-3 text-[15px] leading-relaxed text-white/60">{w.body}</p>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}

/* ── 5. What we sell ──────────────────────────────────────────────────────────────── */
function SolutionSlide() {
  const { open } = useVideoLightbox();
  const reel = useMemo(pickReel, []);
  const shown = reel.slice(0, 6);
  const included = [
    'Script and storyboard',
    'A professional talent, approved by the client before filming',
    'Filming by our crew',
    'Editing and captions',
    'Usage rights included',
  ];
  return (
    <Slide id="solution" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
      <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_20%,transparent_75%)]`} />
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-12"
          eyebrow="What we sell"
          title={
            <>
              Done-for-you videos, at a price <Serif>small businesses can afford.</Serif>
            </>
          }
          intro="We plan, film and edit short videos for a business's social media and ads. One payment per package, no monthly contract."
        />
        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <Reveal className="flex flex-col gap-4">
            <ul className="divide-y divide-white/[0.07] overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b13]">
              {[...UGC_PACKAGES].map((p) => (
                <li key={p.id} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-extrabold tracking-tight text-white">{shortName(p)}</span>
                    <span className="block text-sm text-white/60">{p.videos} videos</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-lg font-extrabold tabular-nums tracking-tight text-white">{rm(p.price)}</span>
                    <span className="block text-sm tabular-nums text-teal-300">RM{perVideoPrice(p)} a video</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className={cn(CARD, 'p-5 sm:p-6')}>
              <p className={cn(LABEL, 'text-teal-300/90')}>Every package includes</p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {included.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[15px] leading-snug text-white/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {shown.map((v, i) => (
                <button
                  key={v.guid}
                  type="button"
                  onClick={() => open(reel, i, 'pitch-deck')}
                  className="group relative block cursor-pointer overflow-hidden rounded-2xl ring-1 ring-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50"
                  aria-label={`Play a ${v.categoryLabel.toLowerCase()} video`}
                >
                  <img src={posterUrl(v.guid)} alt="" width="360" height="640" loading="lazy" decoding="async" className="aspect-[9/16] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-950">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                </button>
              ))}
            </div>
            <p data-detail="" className="pd-noprint mx-auto mt-3 text-center text-sm text-white/60">
              Real client videos. Tap one to watch it with sound.
            </p>
          </Reveal>
        </div>
        <div data-detail="" className="mt-6 grid gap-4 md:grid-cols-2">
          <Reveal className={cn(CARD, 'p-5 sm:p-6')}>
            <p className={cn(LABEL, 'text-purple-300/90')}>What it is</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/70">
              A done-for-you service: finished vertical videos, ready for TikTok, Instagram Reels, YouTube Shorts, Facebook and ads.{' '}
              <span className="text-white/90">Not an app, not a freelancer marketplace, not a monthly retainer.</span>
            </p>
          </Reveal>
          <Reveal delay={0.06} className={cn(CARD, 'p-5 sm:p-6')}>
            <p className={cn(LABEL, 'text-purple-300/90')}>Who buys</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/70">
              Owners and marketing teams of small and mid-sized businesses: products, services, food and drink, fashion, education and personal brands.{' '}
              <span className="text-white/90">Most urgent: businesses running ads, which need fresh videos every few weeks.</span>
            </p>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ── 6. Client results (light) ────────────────────────────────────────────────────── */
function ResultsSlide() {
  return (
    <Slide id="results" light className={`${SHEET} ${LIGHT_SHEET} py-20 sm:py-24`}>
      <div className="container-custom">
        <SectionHeading
          light
          className="md:mb-12"
          eyebrow="Client results"
          title={
            <>
              Our work shows up <Serif>in our clients&rsquo; sales.</Serif>
            </>
          }
          intro="Four Meta Ads campaigns we ran for clients: an F&B brand, an aircond service, a bridal business and a training college."
        />
        <CaseStudyCards />
      </div>
    </Slide>
  );
}

/* ── 7. The numbers ───────────────────────────────────────────────────────────────── */
function TractionSlide({ hide }) {
  const rev = FIGURES.revenue;
  const y24 = rev.find((y) => y.label === '2024');
  const y25 = rev.find((y) => y.label === '2025');
  const growth = y24 && y25 && has(y24.value) && has(y25.value) && y24.value > 0 ? Math.round(((y25.value - y24.value) / y24.value) * 100) : null;
  const chartable = rev.filter((y) => has(y.value)).length >= 2;
  const anyFigure =
    chartable || [FIGURES.grossMargin, FIGURES.netProfit, FIGURES.clients, FIGURES.repeatRate, FIGURES.averageOrder, FIGURES.videosPerMonth].some(has);

  let title;
  if (growth !== null && growth > 0) {
    title = (
      <>
        Revenue grew {growth}% <Serif gradient>from 2024 to 2025.</Serif>
      </>
    );
  } else if (hide && !anyFigure) {
    title = (
      <>
        The numbers, <Serif gradient>in full after a first conversation.</Serif>
      </>
    );
  } else {
    title = (
      <>
        The numbers behind <Serif gradient>the business.</Serif>
      </>
    );
  }

  const kpis = [
    { label: 'gross margin', value: FIGURES.grossMargin, format: pct },
    { label: FIGURES.netProfitYear ? `net profit in ${FIGURES.netProfitYear}` : 'net profit, latest full year', value: FIGURES.netProfit, format: compactRM },
    { label: 'paying clients, latest full year', value: FIGURES.clients },
    { label: 'clients who bought again', value: FIGURES.repeatRate, format: pct },
    { label: 'average order', value: FIGURES.averageOrder, format: rm },
    { label: 'videos delivered a month', value: FIGURES.videosPerMonth },
  ];
  const kpiValue = 'text-2xl font-extrabold tracking-tight text-white sm:text-[1.7rem]';

  return (
    <Slide id="traction" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-12"
          eyebrow="The numbers"
          title={title}
          intro="Revenue here is BrandKraf's own income. Ad budgets that clients pay through us to Meta and Google are not counted."
        />
        {hide && !anyFigure ? (
          <Reveal className={cn(CARD, 'mx-auto max-w-2xl p-7 text-center')}>
            <FileText className="mx-auto h-7 w-7 text-teal-300" />
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Revenue by year, margins, profit and clients: we go through each one with you, with our accounts and bank statements.
            </p>
          </Reveal>
        ) : (
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
            <Reveal className={cn(CARD, 'p-6 sm:p-8')}>
              <p className={cn(LABEL, 'text-teal-300/90')}>Revenue by year</p>
              <div className="mt-6">
                {chartable ? (
                  <RevenueChart years={rev} />
                ) : (
                  <div className="pd-todo flex h-[230px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 text-center">
                    <Todo>Revenue by year to come</Todo>
                    <p className="max-w-xs text-sm text-white/60">{rev.map((y) => y.label).join(', ')}</p>
                  </div>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <dl className="grid h-full grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
                {kpis.map((k) => (
                  <Kpi key={k.label} className="bg-[#0b0b13] px-5 py-5" label={k.label} value={k.value} format={k.format} valueClassName={kpiValue} />
                ))}
              </dl>
            </Reveal>
          </div>
        )}
        {!(hide && !anyFigure) && (
          <p className="mx-auto mt-6 flex max-w-none items-start justify-center gap-2 text-center text-sm text-white/60">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
            After a first conversation we share our accounts and bank statements, so you can check every figure.
          </p>
        )}
      </div>
    </Slide>
  );
}

/* ── 8. How we win clients ────────────────────────────────────────────────────────── */
function GrowthSlide() {
  const { hide } = useFigures();
  const steps = [
    { icon: Megaphone, title: 'Ads', body: 'Meta and Google, in English and BM, since December 2026.' },
    { icon: Monitor, title: 'Landing page', body: 'Our packages and real videos, in both languages.' },
    { icon: MessageCircle, title: 'WhatsApp', body: 'Each chat carries a reference that ties it to the ad.' },
    { icon: Users, title: 'Sales team', body: `${SALES_TEAM} people follow up every enquiry and close.` },
    { icon: Wallet, title: 'Paid order', body: 'Real leads and paid orders are marked against the ad.' },
  ];
  const showCost = has(FIGURES.costPerClient) || !hide;
  return (
    <Slide id="growth-engine" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-12"
          eyebrow="How we win clients"
          title={
            <>
              Every enquiry is tracked, <Serif>from the ad to the payment.</Serif>
            </>
          }
          intro="So we know what a new client costs us, campaign by campaign, and where more marketing money will work."
        />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.05} className={cn(CARD, 'relative p-5')}>
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400/20 to-purple-500/20 ring-1 ring-white/10">
                  <s.icon className="h-5 w-5 text-teal-200" />
                </span>
                <span className="text-sm font-bold tabular-nums text-white/55">{pad(i + 1)}</span>
              </span>
              <h3 className="mt-4 text-lg font-extrabold tracking-tight text-white">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{s.body}</p>
              {i < steps.length - 1 && <ArrowRight aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-white/55 lg:block" />}
            </Reveal>
          ))}
        </ol>
        <div className={cn('mt-5 grid gap-4', showCost ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
          <Reveal className={cn(CARD, 'p-6')}>
            <BadgeCheck className="h-6 w-6 text-teal-300" />
            <h3 className="mt-3 text-lg font-extrabold tracking-tight text-white">Our own tools</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/60">
              We built the tracking and the enquiry dashboard ourselves, and run the ads in-house: no agency between us and our numbers.
            </p>
          </Reveal>
          {showCost && (
            <Reveal delay={0.05} className={cn(CARD, 'p-6')}>
              <dl>
                <Kpi label="ad spend for each new paying client" value={FIGURES.costPerClient} format={rm} valueClassName="text-[1.7rem] font-extrabold tracking-tight text-white" />
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-white/60">From our enquiry dashboard. The tracking started in December 2026.</p>
            </Reveal>
          )}
          <Reveal delay={0.1} className={cn(CARD, 'p-6')}>
            <MapPin className="h-6 w-6 text-purple-300" />
            <h3 className="mt-3 text-lg font-extrabold tracking-tight text-white">All of Peninsular Malaysia</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/60">Clients across the peninsula, not just the Klang Valley. Our crews travel when a shoot needs it.</p>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ── 9. Where we fit ──────────────────────────────────────────────────────────────── */
function FitSlide() {
  const ours = perVideoPrice(COMPARED);
  const priceRows = [
    { label: `BrandKraf ${shortName(COMPARED)}`, sub: `${COMPARED.videos} videos, ${rm(COMPARED.price)}`, value: ours, us: true },
    ...PRICE_BENCHMARKS.map((b) => ({
      label: b.name,
      sub: `${b.kind[0].toUpperCase()}${b.kind.slice(1)}, ${b.videos} videos, ${rm(b.price)}${b.terms === 'a month' ? ' a month' : ''}`,
      value: benchmarkPerVideo(b),
    })),
  ];
  // The headline claims "less than half" only while it is true of every price shown.
  const underHalf = PRICE_BENCHMARKS.every((b) => ours * 2 < benchmarkPerVideo(b));
  const options = [
    { icon: UserRound, who: 'Do it yourself', what: 'Cheapest on paper. It costs the owner’s time, and quality and posting slip.' },
    { icon: Users, who: 'Freelancers', what: 'Flexible, but the owner writes the brief, finds the people and checks the work.' },
    { icon: Building2, who: 'Creator platforms and agencies', what: `Managed for you, from RM${BENCHMARK_FLOOR} a video in the packages we found. Agencies often bill monthly.` },
    { icon: Sparkles, who: 'BrandKraf', what: `Managed by our own crew and team: one payment, RM${LOWEST} to RM${HIGHEST} a video.`, us: true },
  ];
  return (
    <Slide id="where-we-fit" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-12"
          eyebrow="Where we fit"
          title={
            <>
              {COMPARED.videos} videos, fully produced, <Serif>{underHalf ? 'for less than half the published price.' : 'for less than others charge.'}</Serif>
            </>
          }
          intro={`Script, talent, filming and editing: RM${ours} a video in our ${COMPARED.videos}-video package. Other sellers’ ${COMPARED.videos}-video packages cost RM${BENCHMARK_FLOOR} a video and up.`}
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <Reveal className={cn(CARD, 'p-6 sm:p-8')}>
            <p className={cn(LABEL, 'text-teal-300/90')}>Price per video</p>
            <div className="mt-6">
              <PriceBars
                rows={priceRows}
                caption={
                  <>
                    Package price divided by its videos. Other sellers&rsquo; prices are from their own websites, read 17 Dec 2026, before 8% SST.
                    <Src keys={PRICE_SOURCES} /> What each includes differs: our packages use one talent, creator platforms several creators.
                  </>
                }
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="grid gap-3">
              {options.map((o) => (
                <li
                  key={o.who}
                  className={cn(
                    'flex items-start gap-4 rounded-2xl border p-4 sm:p-5',
                    o.us ? 'border-teal-300/35 bg-gradient-to-br from-teal-400/[0.12] to-purple-500/[0.08]' : 'border-white/[0.08] bg-white/[0.03]',
                  )}
                >
                  <o.icon className={cn('mt-0.5 h-5 w-5 shrink-0', o.us ? 'text-teal-300' : 'text-white/60')} />
                  <span>
                    <span className={cn('block font-extrabold tracking-tight', o.us ? 'text-white' : 'text-white/85')}>{o.who}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/60">{o.what}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-8">
          <p className={cn(LABEL, 'mx-auto text-center text-white/60')}>Investors already back this market</p>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {COMPARABLES.map((c) => (
              <li key={c.name} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-extrabold tracking-tight text-white">{c.name}</span>
                  <span className="text-xs text-white/60">{c.when}</span>
                </p>
                <p className="mt-1 text-sm text-white/55">
                  {c.model} · {c.where}
                </p>
                <p className="mt-2 text-sm font-semibold text-teal-200">
                  Raised {c.raised}
                  {c.from ? `, ${c.from}` : ''}
                  <Src keys={[c.source]} />
                </p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-3 text-center text-sm text-white/60">Different models from ours, the same demand.</p>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ── 10. The team ─────────────────────────────────────────────────────────────────── */
function TeamSlide() {
  const { hide } = useFigures();
  const facts = FOUNDER_FACTS.filter((f) => has(f.value) || !hide);
  return (
    <Slide id="team" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-12"
          eyebrow="The team"
          title={
            <>
              A team of {TEAM_SIZE} runs the work, <Serif>so the business doesn&rsquo;t rest on one person.</Serif>
            </>
          }
        />
        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          <Reveal className={cn(CARD, 'flex flex-col p-6 sm:p-7')}>
            <div className="flex items-center gap-4">
              <img src={FOUNDER.image} alt={FOUNDER.name} width="800" height="800" loading="lazy" decoding="async" className="h-20 w-20 rounded-2xl object-cover ring-1 ring-white/15" />
              <div>
                <p className="text-xl font-extrabold tracking-tight text-white">{FOUNDER.name}</p>
                <p className="text-sm text-teal-300">{FOUNDER.role}</p>
              </div>
            </div>
            <blockquote className="mt-5 border-l-2 border-teal-300/40 pl-4 text-[15px] italic leading-relaxed text-white/70">
              &ldquo;When we started BrandKraf, the goal wasn&rsquo;t just to be another agency. We wanted to be the growth engine for brands that dare to think bigger.&rdquo;
            </blockquote>
            {facts.length > 0 && (
              <dl className="mt-5 grid gap-3 border-t border-white/10 pt-5">
                {facts.map((f) => (
                  <div key={f.id}>
                    <dt className="text-xs text-white/60">{f.label}</dt>
                    <dd className="mt-0.5 font-semibold text-white/90">
                      <Fig value={f.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
          <Reveal delay={0.08} className="grid gap-4">
            {TEAM_GROUPS.map((g) => (
              <div key={g.department} className={cn(CARD, 'p-5')}>
                <p className={cn(LABEL, 'text-purple-300/90')}>
                  {g.department} · {g.members.length}
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                  {g.members.map((m) => (
                    <li key={m.name} className="flex min-w-0 items-center gap-3">
                      <img src={m.image} alt="" width="400" height="400" loading="lazy" decoding="async" className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-white/10" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-white">{m.name}</span>
                        <span className="block truncate text-xs text-white/60">{m.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ── 11. The studio plan ──────────────────────────────────────────────────────────── */
function StudioSlide() {
  const { hide } = useFigures();
  return (
    <Slide id="studio" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-10"
          eyebrow="The studio plan"
          title={
            <>
              Our own studio: <Serif>more videos a day, no location to book.</Serif>
            </>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className={cn(CARD, 'p-6')}>
            <p className={cn(LABEL, 'text-white/60')}>Today</p>
            <p className="mt-2 text-lg font-extrabold tracking-tight text-white">Every shoot needs a location: the client&rsquo;s premises, a cafe or a rented space.</p>
            <ul className="mt-3 space-y-1.5 text-[15px] text-white/60">
              <li>· Travel time between shoots</li>
              <li>· Location fees and bookings</li>
              <li>· Fewer videos per crew per day</li>
            </ul>
            {(has(FIGURES.locationSpend) || !hide) && (
              <dl className="mt-4 border-t border-white/10 pt-4">
                <Kpi label="spent on shoot locations a year" value={FIGURES.locationSpend} format={rm} valueClassName="text-xl font-extrabold tracking-tight text-white" />
              </dl>
            )}
          </Reveal>
          <Reveal delay={0.06} className="rounded-3xl border border-teal-300/30 bg-gradient-to-br from-teal-400/[0.1] via-white/[0.03] to-purple-500/[0.1] p-6">
            <p className={cn(LABEL, 'text-teal-300/90')}>With the studio</p>
            <p className="mt-2 text-lg font-extrabold tracking-tight text-white">Four small sets in our office, ready every day.</p>
            <ul className="mt-3 space-y-1.5 text-[15px] text-white/75">
              <li>· More videos per crew per day</li>
              <li>· A lower cost per video</li>
              <li>· Clients can come to us and watch</li>
            </ul>
          </Reveal>
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STUDIO_SETS.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 0.05} className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b0b13]">
              <div className="relative">
                <img
                  src={`/pitch-deck-media/studio-${s.id}.webp`}
                  srcSet={`/pitch-deck-media/studio-${s.id}-800.webp 800w, /pitch-deck-media/studio-${s.id}.webp 1600w`}
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 46vw, 92vw"
                  alt={s.alt}
                  width="1600"
                  height="1195"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#07070c] px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/20">
                  <Eye className="h-3.5 w-3.5" /> Concept image (AI)
                </span>
              </div>
              <div className="flex items-start gap-3 p-4">
                <s.icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                <span>
                  <span className="block font-extrabold tracking-tight text-white">{s.title}</span>
                  <span className="block text-sm leading-snug text-white/55">{s.uses}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mx-auto max-w-none mt-4 flex items-start justify-center gap-2 text-center text-xs text-white/60">
          <Info className="mt-px h-3.5 w-3.5 shrink-0" />
          Concept images of the planned sets, made with an AI image tool. The finished sets will differ.
        </p>
      </div>
    </Slide>
  );
}

/* ── 12. Use of funds ─────────────────────────────────────────────────────────────── */
// What each end of the raise pays for: one stacked bar per amount, on one scale, so the
// difference between them shows at a glance.
function FundsSlide({ hide }) {
  const top = Math.max(...FUND_PLANS.map((p) => p.total));
  const first = FUND_PLANS[0];
  const last = FUND_PLANS[FUND_PLANS.length - 1];
  const twoPlans = FUND_PLANS.length > 1;
  // Sent with figures hidden before the split is in: the four parts on their own, with
  // no empty plan bars.
  const split = !hide || FUND_PLANS.some((plan) => has(plan.buys) || USE_OF_FUNDS.some((u) => has(plan[u.id])));
  const parts = (
    <>
      {USE_OF_FUNDS.map((u) => (
        <li key={u.id} className={cn('rounded-2xl border border-white/[0.08] bg-white/[0.03]', split ? 'p-4' : 'p-5')}>
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-[3px]" style={{ backgroundColor: u.color }} />
            <span className="font-extrabold tracking-tight text-white">{u.title}</span>
          </span>
          <p data-detail={split ? '' : undefined} className="mt-1.5 text-sm leading-relaxed text-white/60">
            {u.body}
          </p>
        </li>
      ))}
    </>
  );
  let intro;
  if (!split) intro = `Raising ${raiseText()} from one or two investors, for four things.`;
  else if (twoPlans) intro = `What ${rm(first.total)} pays for, and what ${rm(last.total)} adds.`;
  return (
    <Slide id="use-of-funds" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-10"
          eyebrow="Use of funds"
          title={
            <>
              Where the money goes: <Serif>studio, people, marketing and a reserve.</Serif>
            </>
          }
          intro={intro}
        />
        {split ? (
          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr] lg:gap-6">
            <Reveal className={cn(CARD, 'p-6 sm:p-7')}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Raising {raiseText()}</p>
                <p className="text-sm text-white/60">from one or two investors</p>
              </div>
              <ol className="mt-6 space-y-6">
                {FUND_PLANS.map((plan, i) => (
                  <li key={plan.total}>
                    <p className="text-lg font-extrabold tabular-nums tracking-tight text-white">{rm(plan.total)}</p>
                    <div className="mt-2">
                      <PlanBar parts={USE_OF_FUNDS.map((u) => ({ id: u.id, title: u.title, color: u.color, value: plan[u.id] }))} total={plan.total} scale={plan.total / top} />
                    </div>
                    {(has(plan.buys) || !hide) && (
                      <p className="mt-2.5 text-[15px] leading-relaxed text-white/70">
                        <span className="font-semibold text-white">{i === 0 ? 'Pays for: ' : 'Adds: '}</span>
                        <Fig value={plan.buys} />
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal as="ul" delay={0.06} className="grid content-start gap-3" aria-label="The four parts">
              {parts}
            </Reveal>
          </div>
        ) : (
          <>
            <Reveal as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="The four parts">
              {parts}
            </Reveal>
            <p className="mx-auto mt-4 max-w-none text-center text-sm text-white/60">How the money splits between the four is shared with the full figures, after a first conversation.</p>
          </>
        )}
        <Reveal className="mt-8">
          <p className={cn(LABEL, 'text-white/60')}>What the next 12 months should show</p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m, i) => (
              <li key={m.id} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                <span className="text-sm font-bold tabular-nums text-teal-300">{pad(i + 1)}</span>
                <p className="mt-2 font-extrabold tracking-tight text-white">{m.title}</p>
                {'target' in m && (has(m.target) || !hide) && (
                  <p className="mt-1.5">
                    <Fig
                      value={m.target}
                      format={(v) => (
                        <span className="text-lg font-extrabold tracking-tight text-teal-200">
                          Target: {m.unit === 'RM' ? compactRM(v) : m.unit === 'date' ? v : `${v} ${m.unit}`}
                        </span>
                      )}
                    />
                  </p>
                )}
                <p data-detail="" className="mt-1.5 text-sm leading-relaxed text-white/60">
                  {m.body}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ── 13. Two ways to invest ───────────────────────────────────────────────────────── */
// Both options with the same rows in the same order: side by side in one table on a
// tablet or bigger, one card each on a phone.
// Rows the presenter says out loud: hidden in present mode so the table fits one screen.
const DETAIL_ROWS = new Set(['Suits']);

function DealSlide() {
  const either = [
    { icon: Handshake, text: 'You don’t run anything: the founder and the team do.' },
    { icon: Landmark, text: 'The money goes into BrandKraf Sdn Bhd, with its own bank account and accounts.' },
    { icon: TriangleAlert, text: 'Capital is at risk. Returns come from profits and are not guaranteed.' },
  ];
  const rowLabels = DEAL_OPTIONS[0].rows.map(([k]) => k);
  const cell = (o, label) => (o.rows.find(([k]) => k === label) || [])[1];
  const tagColour = (i) => (i === 0 ? 'text-teal-300' : 'text-purple-300');
  return (
    <Slide id="deal" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
      <Glow className="left-1/2 top-32 -translate-x-1/2" w={900} h={520} rgb={GLOW.teal} alpha={0.08} />
      <div className="container-custom relative">
        <SectionHeading
          className="pd-intro-detail md:mb-10"
          eyebrow="Two ways to invest"
          title={
            <>
              You choose the deal. <Serif gradient>We run the business.</Serif>
            </>
          }
          intro="Two simple structures. The terms are open: we agree them together, and a lawyer puts them in writing."
        />
        <div className="grid gap-5 md:hidden">
          {DEAL_OPTIONS.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.08} className={cn(CARD, 'flex flex-col p-6')}>
              <p className={cn(LABEL, tagColour(i))}>{o.tag}</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">{o.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{o.summary}</p>
              <dl className="mt-5 divide-y divide-white/[0.07] border-t border-white/[0.07]">
                {o.rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
                    <dt className="text-sm font-semibold text-white/60">{k}</dt>
                    <dd className="text-sm leading-relaxed text-white/85">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
        <Reveal className={cn(CARD, 'hidden overflow-hidden md:block')}>
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">The two ways to invest, side by side</caption>
            <colgroup>
              <col className="w-[8.5rem] lg:w-[10.5rem]" />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr className="align-top">
                <td />
                {DEAL_OPTIONS.map((o, i) => (
                  <th key={o.id} scope="col" className="border-l border-white/[0.07] px-6 pb-5 pt-6 font-normal lg:px-7">
                    <span className={cn(LABEL, 'block', tagColour(i))}>{o.tag}</span>
                    <span className="mt-2 block text-2xl font-extrabold tracking-tight text-white lg:text-[1.65rem]">{o.title}</span>
                    <span data-detail="" className="mt-2 block text-[15px] leading-relaxed text-white/65">
                      {o.summary}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowLabels.map((label) => (
                <tr key={label} data-detail={DETAIL_ROWS.has(label) ? '' : undefined} className="border-t border-white/[0.07] align-top">
                  <th scope="row" className="px-6 py-3.5 text-sm font-semibold text-white/60 lg:px-7">
                    {label}
                  </th>
                  {DEAL_OPTIONS.map((o) => (
                    <td key={o.id} className="border-l border-white/[0.07] px-6 py-3.5 text-[15px] leading-relaxed text-white/85 lg:px-7">
                      {cell(o, label)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal className="mt-5 rounded-3xl border border-white/10 bg-[#0b0b13] p-6">
          <p className={cn(LABEL, 'text-white/60')}>Either way</p>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {either.map((e) => (
              <li key={e.text} className="flex items-start gap-3 text-[15px] leading-snug text-white/80">
                <e.icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                {e.text}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-white/60">{DISCLAIMER}</p>
      </div>
    </Slide>
  );
}

/* ── 14. Risks and reporting ──────────────────────────────────────────────────────── */
function RisksSlide() {
  const { hide } = useFigures();
  const reportIcons = { monthly: FileText, quarterly: Users, yearly: CalendarDays, anytime: Building2 };
  return (
    <Slide id="risks" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-10"
          eyebrow="Risks and reporting"
          title={
            <>
              The risks, <Serif>and what we do about each.</Serif>
            </>
          }
        />
        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:gap-6">
          <Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {RISKS.map((r) => (
                <li key={r.id} className={cn(CARD, 'p-5')}>
                  <p className="flex items-start gap-2.5 font-extrabold leading-snug tracking-tight text-white">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    {r.risk}
                  </p>
                  <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-white/65">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                    <span>
                      {r.answer}
                      {r.figure && (has(FIGURES[r.figure.key]) || !hide) && (
                        <span className="mt-1.5 block text-white/80">
                          {r.figure.label}: <Fig value={FIGURES[r.figure.key]} format={(v) => <strong className="font-extrabold">{`${pct(v)} ${r.figure.unit}`}</strong>} />
                        </span>
                      )}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-3xl border border-teal-300/30 bg-gradient-to-br from-teal-400/[0.1] via-white/[0.03] to-purple-500/[0.1] p-6">
            <p className={cn(LABEL, 'text-teal-300/90')}>How you stay informed</p>
            <ul className="mt-4 space-y-4">
              {REPORTING.map((r) => {
                const Icon = reportIcons[r.id] || FileText;
                return (
                  <li key={r.id} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                    <span>
                      <span className="block font-extrabold tracking-tight text-white">{r.when}</span>
                      <span className="block text-sm leading-relaxed text-white/65">{r.what}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ── 15. Next steps ───────────────────────────────────────────────────────────────── */
function NextStepsSlide({ message }) {
  const link = whatsappUrl(message);
  return (
    <Slide id="next-steps" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
      <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" w={736} rgb={GLOW.cyan} alpha={0.08} />
      <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ marginLeft: 148, marginTop: -148 }} w={560} rgb={GLOW.purple} alpha={0.07} />
      <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_75%)]`} />
      <div className="container-custom relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal className="text-center lg:text-left">
          <Eyebrow>Next steps</Eyebrow>
          <h2 className="mt-6 text-[2.5rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4rem]">
            Come and meet the team.
            <Serif gradient className="block text-[1.06em]">
              Then let&rsquo;s talk numbers.
            </Serif>
          </h2>
          <ol className="mx-auto mt-8 grid max-w-xl gap-3 text-left lg:mx-0">
            {NEXT_STEPS.map((s, i) => (
              <li key={s.title} className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#0b0b13]/80 px-4 py-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500 text-sm font-extrabold text-white">{i + 1}</span>
                <span>
                  <span className="block font-bold text-white">{s.title}</span>
                  <span className="block text-sm leading-relaxed text-white/55">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-4">
          <div className="flex items-center gap-5 rounded-[28px] bg-white p-5 text-slate-950 shadow-[0_30px_80px_-30px_rgba(45,212,191,0.45)] sm:p-6">
            <QrCode value={link} title="QR code: message BrandKraf's founder on WhatsApp" className="h-36 w-36 shrink-0 sm:h-40 sm:w-40" />
            <div>
              <p className="flex items-center gap-2 font-extrabold tracking-tight">
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                Scan to message us
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">Point your phone camera at the code. WhatsApp opens with a message ready to send.</p>
              <p className="mt-2 text-sm font-bold">{WHATSAPP_DISPLAY}</p>
            </div>
          </div>
          <a href={link} target="_blank" rel="noopener noreferrer" className={cn(pillBtn, gradientBtn, 'pd-noprint w-full')}>
            <WhatsAppIcon className="relative z-[2] h-5 w-5" />
            <span className="relative z-[2]">Message us on WhatsApp</span>
          </a>
          <ul className="space-y-2.5 rounded-[28px] border border-white/[0.08] bg-[#0b0b13]/80 p-5 text-[15px] text-white/75 sm:p-6">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-teal-300" /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-teal-300" /> {EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-teal-300" />
              <span>
                {OFFICE_FULL}
                <span className="mt-1 flex gap-4 text-sm font-semibold">
                  <a href={OFFICE.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:underline">
                    Google Maps
                  </a>
                  <a href={OFFICE.wazeUrl} target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:underline">
                    Waze
                  </a>
                </span>
              </span>
            </li>
          </ul>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ── Appendix: our work ───────────────────────────────────────────────────────────── */
function WorkSlide() {
  return (
    <Slide id="work" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
      <div className="container-custom relative">
        <SectionHeading
          className="pd-intro-noprint md:mb-12"
          eyebrow="Appendix: our work"
          title={
            <>
              {BRAND_STATS.videos} videos, made for <Serif>{BRAND_STATS.brands} brands.</Serif>
            </>
          }
          intro="Pick a category and tap a video to watch it with sound."
        />
        <PortfolioGrid enquire={false} />
      </div>
      <div className="relative mt-14 lg:mt-16">
        <LogoStrip title="Brands that have worked with BrandKraf" />
      </div>
    </Slide>
  );
}

/* ── Appendix: investor questions (light) ─────────────────────────────────────────── */
// Every answer in plain view: an appendix is read, not clicked through, and it prints whole.
function FaqSlide() {
  return (
    <Slide id="faq" light className={`${SHEET} ${LIGHT_SHEET} py-20 sm:py-24`}>
      <div className="container-custom">
        <SectionHeading
          light
          className="md:mb-12"
          eyebrow="Appendix: investor questions"
          title={
            <>
              Questions, <Serif>answered.</Serif>
            </>
          }
          intro="Anything else, ask the founder directly: we answer every question in writing."
        />
        <dl className="grid gap-4 md:grid-cols-2">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={(i % 2) * 0.05} className="rounded-2xl bg-white p-6 shadow-[0_14px_40px_-30px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/[0.06]">
              <dt className="text-base font-bold text-slate-950 sm:text-[17px]">{f.q}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.a}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Slide>
  );
}

/* ── Appendix: sources ────────────────────────────────────────────────────────────── */
function SourcesSlide() {
  return (
    <Slide id="sources" className={`${SHEET} ${DARK_SHEET} py-20 sm:py-24`}>
      <div className="container-custom relative">
        <SectionHeading
          className="md:mb-10"
          align="left"
          eyebrow="Appendix: sources"
          title="Where the numbers come from."
          intro="Market facts and other sellers’ prices, checked on 17 December 2026. The small numbers on the slides link here."
        />
        <ol className="grid gap-x-10 gap-y-3 text-sm lg:grid-cols-2">
          {SOURCE_KEYS.map((k, i) => {
            const s = SOURCES[k];
            return (
              <li key={k} id={`src-${k}`} className="flex scroll-mt-28 gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <span className="w-6 shrink-0 font-bold tabular-nums text-teal-300">{i + 1}</span>
                <span className="min-w-0">
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-white/85 hover:text-white hover:underline">
                    {s.label}
                    <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 align-[-2px] text-white/60" />
                  </a>
                  <span className="mt-0.5 block text-xs text-white/60">
                    {s.date}
                    {s.note ? ` · ${s.note}` : ''}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        <div className="mt-8 grid gap-3 text-sm leading-relaxed text-white/55 md:grid-cols-3">
          <p className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
            BrandKraf&rsquo;s own figures come from our accounts and records and are shared in full after a first conversation.
          </p>
          <p className="flex items-start gap-2.5">
            <Eye className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
            The studio pictures are concept images made with an AI image tool, not photos of a finished studio.
          </p>
          <p className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
            Not an offer or invitation to the public, and not reviewed or approved by any regulator. No return or repayment is guaranteed.
          </p>
        </div>
      </div>
    </Slide>
  );
}
