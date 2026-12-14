import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Compass,
  Eye,
  List,
  Mail,
  MapPin,
  Phone,
  Presentation,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import AnimatedCounter from '@/components/AnimatedCounter.jsx';
import LandingStyles, { PAGE_BG } from '@/components/ugc-landing/LandingStyles.jsx';
import { Eyebrow, GLOW, GRID, Glow, Reveal, SectionHeading, Serif, useIdleOffscreen } from '@/components/ugc-landing/primitives.jsx';
import EnquireButton from '@/components/ugc-landing/EnquireButton.jsx';
import LogoStrip from '@/components/ugc-landing/LogoStrip.jsx';
import { VideoLightboxProvider } from '@/components/ugc-landing/VideoLightbox.jsx';
import WhyBento from '@/components/ugc-landing/WhyBento.jsx';
import PortfolioGrid from '@/components/ugc-landing/PortfolioGrid.jsx';
import PackageCard, { CustomPackageStrip } from '@/components/ugc-landing/PackageCard.jsx';
import ProcessTimeline from '@/components/ugc-landing/ProcessTimeline.jsx';
import {
  FounderNote,
  OfferAssurances,
  PriceExclusions,
  TalentGuaranteeCard,
  useBusinessHours,
  useUgcFaqs,
  useUgcSteps,
} from '@/components/ugc-landing/ugcOffer.jsx';
import SalesKitStyles from '@/components/sales-kit/SalesKitStyles.jsx';
import Backdrop from '@/components/sales-kit/Backdrop.jsx';
import ServicesGrid from '@/components/sales-kit/ServicesGrid.jsx';
import PosterGallery from '@/components/sales-kit/PosterGallery.jsx';
import PhotoVideo from '@/components/sales-kit/PhotoVideo.jsx';
import EventsBts from '@/components/sales-kit/EventsBts.jsx';
import LiveShowcase from '@/components/sales-kit/LiveShowcase.jsx';
import PodcastShowcase from '@/components/sales-kit/PodcastShowcase.jsx';
import JingleStudio from '@/components/sales-kit/JingleStudio.jsx';
import WebShowcase from '@/components/sales-kit/WebShowcase.jsx';
import { CaseStudyCards, ResultsBoard } from '@/components/sales-kit/AdsResults.jsx';
import TikTokCase from '@/components/sales-kit/TikTokCase.jsx';
import TestimonialWall from '@/components/sales-kit/TestimonialWall.jsx';
import PortfolioLinks from '@/components/sales-kit/PortfolioLinks.jsx';
import QrCode from '@/components/sales-kit/QrCode.jsx';
import { PresenterTools, usePrep } from '@/components/sales-kit/prepare.jsx';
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
import { UGC_CUSTOM, UGC_PACKAGES } from '@/data/ugcPackages.js';
import { BRAND_STATS } from '@/data/ugcLanding.js';
import { TEAM_SIZE } from '@/data/team.js';
import { COMPANY, PROFILE, SLIDES, TIKTOK_CASE, salesKitMessage } from '@/data/salesKit.js';
import { EMAIL, OFFICE, OFFICE_FULL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY, whatsappUrl } from '@/data/office.js';
import { packageName } from '@/lib/salesKitPrep.js';
import { trackEnquiry } from '@/lib/track.js';

// The sales kit: www.brandkraf.com/sales-kit (BM) and /en/sales-kit, the presentation the
// sales team opens in client meetings, and the link they send afterwards. Built from the
// ads landing page (src/pages/UGCLandingPage.jsx) plus the company: who we are, every
// service, results, case studies, testimonials, links and a closing ask. Each section is
// a slide (presenter.jsx: keys and clickers, agenda, full screen); the videos play.
// Noindexed and out of the sitemap via src/data/adLandingPages.js; its contact clicks are
// recorded as `sales_kit_contact`, not as ad leads. Content: src/data/salesKit.js.

const SLIDE_IDS = SLIDES.map((s) => s.id);

// Light and dark sections meet like sheets, as on the landing page.
const SHEET = 'relative z-10 -mt-8 rounded-t-[2rem] sm:-mt-10 sm:rounded-t-[2.75rem]';
const DARK_SHEET = 'bg-[#07070c] shadow-[0_-28px_60px_-28px_rgba(15,23,42,0.45)]';

// A slide: at least a screen tall on laptops and bigger, content centred in it. Phones
// and tablets in portrait just scroll.
function Slide({ id, className, children }) {
  return (
    <section id={id} data-slide="" className={cn('relative lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center', className)}>
      {children}
    </section>
  );
}

const pillBtn =
  'inline-flex h-14 shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2.5 rounded-full px-8 text-base font-bold transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 sm:text-[17px]';

// The address decides what shows: the presentation, or (?notes=1, in its own window)
// the presenter's notes for it.
export default function SalesKitPage() {
  const { search } = useLocation();
  return isNotesView(search) ? <NotesView /> : <SalesKitPresentation />;
}

function SalesKitPresentation() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const rootRef = useRef(null);
  const { pathname } = useLocation();

  const presenter = usePresenter(SLIDE_IDS);
  const { index, count, next, prev, goTo, restore } = presenter;
  const fullscreen = useFullscreen();
  const idle = useIdle();
  const [agendaOpen, setAgendaOpen] = useState(false);
  usePresenterKeys({ next, prev, toggleFullscreen: fullscreen.supported ? fullscreen.toggle : null });
  usePresenterSync({ index, count, next, prev, goTo });

  // Prepared for one client (Agenda > Prepare for a client; src/lib/salesKitPrep.js):
  // their name on the cover, their videos first, one recommended package, and a
  // WhatsApp message that names them and the presenter.
  const prep = usePrep();
  const recommended = prep.pkg;
  const cardProps = (id) => (recommended ? { featured: recommended === id, badge: recommended === id ? T('Our pick', 'Cadangan kami') : undefined } : {});

  // Sharper videos on laptops and TVs; phones keep the lighter file.
  const [quality] = useState(() => (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches ? '720p' : '480p'));

  const steps = useUgcSteps();
  const ugcFaqs = useUgcFaqs();
  const hours = useBusinessHours();
  const slides = SLIDES.map((s) => ({ id: s.id, title: T(s.en, s.ms) }));

  useIdleOffscreen(rootRef);

  // Switching language swaps /sales-kit and /en/sales-kit, and the site scrolls a new
  // address to the top: put the presentation back where it was.
  const lastPath = useRef(pathname);
  useLayoutEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    restore();
  }, [pathname, restore]);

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

  // The services grid's chips jump to the showcase slide for that service.
  const jumpTo = useCallback(
    (id) => {
      const i = SLIDE_IDS.indexOf(id);
      if (i >= 0) goTo(i, { instant: Math.abs(i - index) > 2 });
    },
    [goTo, index],
  );

  const message = salesKitMessage(lang, { client: prep.client, rep: prep.rep, pkgName: packageName(prep.pkg, lang) });

  const faqs = [
    {
      q: T('Can you handle content, ads and our website together?', 'Boleh urus content, iklan dan website sekali?'),
      a: T(
        "Yes. We're a full-service agency: content, ads, social media, websites and branding are all done by the same in-house team, so your brand says the same thing everywhere.",
        'Boleh. Kami agensi servis penuh: content, iklan, media sosial, website dan branding semuanya dibuat oleh team in-house yang sama, jadi mesej brand anda selari di semua tempat.',
      ),
    },
    {
      q: T('Where is BrandKraf?', 'BrandKraf di mana?'),
      a: T(`Our office is at ${OFFICE_FULL}.`, `Pejabat kami di ${OFFICE_FULL}.`),
    },
    ...ugcFaqs,
  ];

  const nextSteps = [
    { title: T('Tell us about your brand', 'Ceritakan pasal brand anda'), body: T('Your product, your customers and what you want to achieve.', 'Produk, pelanggan dan apa yang anda nak capai.') },
    { title: T('Get our proposal', 'Terima cadangan kami'), body: T('The services that fit, with a clear quotation.', 'Servis yang sesuai, dengan sebut harga yang jelas.') },
    { title: T('We get to work', 'Kami terus mula'), body: T('Say yes, and our in-house team takes it from there.', 'Setuju, dan team in-house kami uruskan selebihnya.') },
  ];

  const aboutStats = [
    { node: BRAND_STATS.videos, label: T('videos produced', 'video dihasilkan') },
    { node: BRAND_STATS.brands, label: T('brands', 'brand') },
    { node: <AnimatedCounter value={TEAM_SIZE} />, label: T('in-house team', 'team in-house') },
  ];

  return (
    <VideoLightboxProvider quality={quality}>
      <div
        ref={rootRef}
        className="sk-root lp-root min-h-screen overflow-x-clip text-white antialiased"
        style={{ backgroundColor: PAGE_BG }}
        data-sk-idle={idle && !agendaOpen ? '' : undefined}
        data-sk-fs={fullscreen.on ? '' : undefined}
      >
        <Helmet defer={false}>
          <title>{T('BrandKraf Company Presentation | Content, Ads & Websites', 'Presentation Syarikat BrandKraf | Content, Ads & Website')}</title>
          <meta name="description" content={T('Meet BrandKraf: our services, real client videos, Meta Ads results, case studies and testimonials. A digital marketing agency in Kuala Lumpur.', 'Kenali BrandKraf: servis kami, video client sebenar, hasil Meta Ads, kajian kes dan testimoni. Agensi pemasaran digital di Kuala Lumpur.')} />
          <meta property="og:locale" content={lang === 'ms' ? 'ms_MY' : 'en_MY'} />
        </Helmet>
        <LandingStyles />
        <SalesKitStyles />
        <SalesKitHeader slides={slides} index={index} goTo={goTo} onAgenda={() => setAgendaOpen(true)} fullscreen={fullscreen} />

        <main>
          {/* ── 1. Cover ──────────────────────────────────────────────────────── */}
          <Slide id="cover" className="flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 lg:py-24">
            <Backdrop
              name="cover"
              video="/sales-kit-media/cover-loop.mp4"
              eager
              className="opacity-50 [mask-image:linear-gradient(to_bottom,#000_50%,transparent)] lg:opacity-70"
              mediaClassName="object-[72%_50%]"
            />
            <Glow className="-left-48 -top-48" w={640} rgb={GLOW.teal} alpha={0.2} />
            <Glow className="-right-48 top-0" w={704} rgb={GLOW.purple} alpha={0.25} />
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_25%,transparent_80%)]`} />
            {/* A calmer centre behind the headline, so it reads well over the background loop. */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(6,6,11,0.6),transparent_75%)]" />
            <div className="container-custom relative">
              <div className="mx-auto max-w-4xl text-center">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                  {prep.client
                    ? T(`Prepared for ${prep.client}`, `Disediakan untuk ${prep.client}`)
                    : T('Digital marketing agency · Kuala Lumpur', 'Agensi pemasaran digital · Kuala Lumpur')}
                </p>
                <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[0.97] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.3rem] xl:text-[5rem]">
                  {T('We build brands people', 'Kami bina brand yang orang')}
                  <Serif gradient className="mt-1 block text-[1.06em] leading-[1]">
                    {T('notice, trust and buy from.', 'nampak, percaya & beli.')}
                  </Serif>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">
                  {T(
                    'Content, ads, websites and branding under one roof. Our in-house team in Kuala Lumpur takes your brand from strategy to results.',
                    'Content, iklan, website dan branding di bawah satu bumbung. Team in-house kami di Kuala Lumpur bawa brand anda dari strategi sampai hasil.',
                  )}
                </p>
                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <button
                    type="button"
                    onClick={start}
                    className={cn(
                      pillBtn,
                      'lp-shine w-full bg-gradient-to-r from-[hsl(175_72%_41%)] via-[hsl(220_75%_58%)] to-[hsl(280_74%_56%)] text-white shadow-[0_10px_40px_-10px_rgba(45,212,191,0.65)] hover:shadow-[0_14px_50px_-10px_rgba(168,85,247,0.7)] sm:w-auto',
                    )}
                  >
                    <Presentation className="relative z-[2] h-5 w-5" />
                    <span className="relative z-[2]">{T('Start the presentation', 'Mula presentation')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAgendaOpen(true)}
                    aria-haspopup="dialog"
                    className={cn(pillBtn, 'w-full border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.09] sm:w-auto')}
                  >
                    <List className="h-5 w-5" />
                    {T('Agenda', 'Agenda')}
                  </button>
                </div>
                <p className="mx-auto mt-4 hidden text-sm text-white/40 [@media(hover:hover)_and_(pointer:fine)]:block">
                  {T('Tip: → and ← (or a presentation clicker) move between slides. F for full screen.', 'Tip: → dan ← (atau clicker presentation) untuk tukar slaid. F untuk skrin penuh.')}
                </p>
              </div>
            </div>
          </Slide>

          {/* ── 2. About ──────────────────────────────────────────────────────── */}
          <Slide id="about" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
            <Backdrop
              name="kl"
              className="top-auto h-[78%] opacity-40 [mask-image:linear-gradient(to_bottom,transparent,#000_55%)]"
              mediaClassName="object-bottom"
            />
            <Glow className="-right-40 top-10" w={544} rgb={GLOW.purple} alpha={0.14} />
            <Glow className="-left-40 bottom-0" w={480} rgb={GLOW.teal} alpha={0.12} />
            <div className="container-custom relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <Reveal>
                <Eyebrow>{T('About BrandKraf', 'Tentang BrandKraf')}</Eyebrow>
                <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.4rem]">
                  {T('Your partner for turning ideas', 'Rakan anda untuk ubah idea')}{' '}
                  <Serif gradient>{T('into market impact.', 'jadi impak di pasaran.')}</Serif>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">{COMPANY.intro[lang]}</p>
                <ul className="mt-7 space-y-3 text-[15px] text-white/70">
                  <li className="flex items-start gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                    <span>
                      {T('Registered business no.', 'No. pendaftaran perniagaan')} <span className="font-semibold text-white">{COMPANY.registration}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                    <span>{T('Office in Taman Kencana, Cheras, Kuala Lumpur', 'Pejabat di Taman Kencana, Cheras, Kuala Lumpur')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                    <span>
                      {T(
                        `${TEAM_SIZE} people in-house: project managers, videographers, editors, a web developer and sales`,
                        `${TEAM_SIZE} orang team in-house: project manager, videographer, editor, web developer dan sales`,
                      )}
                    </span>
                  </li>
                </ul>
              </Reveal>
              <div className="flex flex-col gap-4">
                <Reveal delay={0.05}>
                  <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-7">
                    <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300/90">
                      <Eye className="h-4 w-4" /> {T('Vision', 'Visi')}
                    </p>
                    <p className="mt-3 text-lg font-semibold leading-snug text-white">{COMPANY.vision[lang]}</p>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-7">
                    <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-purple-300/90">
                      <Compass className="h-4 w-4" /> {T('Mission', 'Misi')}
                    </p>
                    <p className="mt-3 text-lg font-semibold leading-snug text-white">{COMPANY.mission[lang]}</p>
                  </div>
                </Reveal>
                <Reveal delay={0.15}>
                  <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
                    {aboutStats.map((s) => (
                      <div key={s.label} className="flex flex-col-reverse justify-end bg-[#0b0b13] px-3 py-5 sm:px-5">
                        <dt className="mt-1 text-xs text-white/50 sm:text-sm">{s.label}</dt>
                        <dd className="bg-gradient-to-r from-teal-200 to-purple-300 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-[2rem]">
                          {s.node}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>
            </div>
            <div className="relative mt-14 lg:mt-16">
              <LogoStrip title={T('Brands that have worked with BrandKraf', 'Brand yang pernah bekerjasama dengan BrandKraf')} />
            </div>
          </Slide>

          {/* ── 3. Portfolio ──────────────────────────────────────────────────── */}
          <Slide id="portfolio" className="overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-24">
            <Glow className="-right-40 top-20" w={544} rgb={GLOW.purple} alpha={0.15} />
            <div className="container-custom relative">
              <SectionHeading
                className="md:mb-12"
                eyebrow={T('Our portfolio', 'Portfolio kami')}
                title={
                  <>
                    {T('Our work,', 'Hasil kerja kami,')} <Serif gradient>{T('by category.', 'ikut kategori.')}</Serif>
                  </>
                }
                intro={T('Pick a category and tap a video to watch it with sound.', 'Pilih kategori, tekan video untuk tengok dengan bunyi.')}
              />
              <PortfolioGrid initialCategory={prep.cat || undefined} />
            </div>
          </Slide>

          {/* ── 4. Why (from the landing page) ────────────────────────────────── */}
          <Slide id="why" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_20%,transparent_75%)]`} />
            <div className="container-custom relative">
              <SectionHeading
                className="md:mb-12"
                eyebrow={T('Why BrandKraf', 'Kenapa BrandKraf')}
                title={
                  <>
                    {T('Struggling to post content every week?', 'Susah nak keluarkan content setiap minggu?')}{' '}
                    <Serif gradient>{T('Let us make it.', 'Biar kami yang buat.')}</Serif>
                  </>
                }
              />
              <WhyBento />
            </div>
          </Slide>

          {/* ── 5. Performance results ────────────────────────────────────────── */}
          <Slide id="results" className="overflow-hidden border-t border-white/[0.06] py-20 sm:py-24">
            <Glow className="left-1/2 top-24 -translate-x-1/2" w={900} h={480} rgb={GLOW.teal} alpha={0.09} />
            <div className="container-custom relative">
              <SectionHeading
                className="md:mb-12"
                eyebrow={T('Performance results', 'Hasil prestasi')}
                title={
                  <>
                    {T('Real numbers,', 'Angka sebenar,')} <Serif gradient>{T('from real campaigns.', 'dari kempen sebenar.')}</Serif>
                  </>
                }
                intro={T(
                  'Meta Ads we ran for four clients: an F&B brand, an aircond service, a bridal and fashion business and a TVET college. The goal: customers messaging them.',
                  'Meta Ads yang kami jalankan untuk empat client: brand F&B, servis aircond, bisnes pengantin & fesyen dan kolej TVET. Matlamatnya: pelanggan mesej mereka terus.',
                )}
              />
              <ResultsBoard />
            </div>
          </Slide>

          {/* ── 6. Content packages (from the landing page) ───────────────────── */}
          <Slide id="packages" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
            <Glow className="left-1/2 top-40 -translate-x-1/2" w={700} h={576} rgb={GLOW.cyan} alpha={0.044} />
            <Glow className="left-1/2 top-40 -translate-x-1/2" style={{ marginLeft: -320 }} w={460} h={576} rgb={GLOW.teal} alpha={0.071} />
            <Glow className="left-1/2 top-40 -translate-x-1/2" style={{ marginLeft: 320 }} w={460} h={576} rgb={GLOW.purple} alpha={0.096} />
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_20%,transparent_75%)]`} />
            <div className="container-custom relative">
              <SectionHeading
                className="md:mb-12"
                eyebrow={T('Content packages', 'Pakej content')}
                title={
                  <>
                    {T('Pick a package.', 'Pilih pakej.')} <Serif gradient>{T('We start filming.', 'Kami terus shoot.')}</Serif>
                  </>
                }
                intro={
                  recommended
                    ? T(
                        `${prep.client ? `For ${prep.client}, we` : 'We'} recommend the ${packageName(recommended, 'en')}. Clear one-off pricing: the more videos, the less each one costs.`,
                        `${prep.client ? `Untuk ${prep.client}, kami` : 'Kami'} cadangkan ${packageName(recommended, 'ms')}. Harga sekali bayar yang jelas: lagi banyak video, lagi murah sevideo.`,
                      )
                    : T('Clear one-off pricing. The more videos, the less each one costs.', 'Harga sekali bayar yang jelas. Lagi banyak video, lagi murah sevideo.')
                }
              />
              <div className="mx-auto grid max-w-xl items-stretch gap-5 pt-2 lg:max-w-6xl lg:grid-cols-3 lg:gap-6">
                {UGC_PACKAGES.map((pkg, i) => (
                  <Reveal key={pkg.id} className="h-full" delay={i * 0.08}>
                    <PackageCard pkg={pkg} {...cardProps(pkg.id)} />
                  </Reveal>
                ))}
              </div>
              <Reveal className="mx-auto mt-5 max-w-xl lg:mt-6 lg:max-w-6xl">
                <CustomPackageStrip {...cardProps(UGC_CUSTOM.id)} />
              </Reveal>
              <Reveal className="mx-auto mt-10 max-w-4xl">
                <TalentGuaranteeCard />
              </Reveal>
              <OfferAssurances />
              <PriceExclusions />
              <p className="mx-auto mt-6 text-center">
                <a
                  href="/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-teal-300 transition hover:bg-white/[0.06]"
                >
                  {T('Prices for our other services', 'Harga servis kami yang lain')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </p>
            </div>
          </Slide>

          {/* ── 7. Case studies: ads (light) ──────────────────────────────────── */}
          <Slide id="case-studies" className={`${SHEET} bg-[#f4f4f7] py-20 text-slate-950 sm:py-24`}>
            <div className="container-custom">
              <SectionHeading
                light
                className="md:mb-12"
                eyebrow={T('Case studies: ads', 'Kajian kes: iklan')}
                title={
                  <>
                    {T('What happened', 'Apa jadi')} <Serif gradient="onLight">{T('after the ads went live.', 'selepas iklan berjalan.')}</Serif>
                  </>
                }
              />
              <CaseStudyCards />
            </div>
          </Slide>

          {/* ── 8. Case study: content (a client's TikTok, from their screenshots) ── */}
          <Slide id="case-content" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24 lg:pb-12 lg:pt-24`}>
            <Glow className="-left-40 top-1/3" w={544} rgb={GLOW.teal} alpha={0.14} />
            <Glow className="-right-40 bottom-0" w={480} rgb={GLOW.purple} alpha={0.14} />
            <div className="container-custom relative">
              <SectionHeading
                compact
                className="lg:max-w-6xl"
                eyebrow={T(`Case study: ${TIKTOK_CASE.client}`, `Kajian kes: ${TIKTOK_CASE.client}`)}
                title={
                  <>
                    {T(
                      `From ${TIKTOK_CASE.before.toLocaleString('en-MY')} to ${TIKTOK_CASE.after.label} followers`,
                      `Dari ${TIKTOK_CASE.before.toLocaleString('en-MY')} ke ${TIKTOK_CASE.after.label} followers`,
                    )}{' '}
                    <Serif gradient>{T(`in ${TIKTOK_CASE.months} months.`, `dalam ${TIKTOK_CASE.months} bulan.`)}</Serif>
                  </>
                }
                intro={T(
                  `${TIKTOK_CASE.industry.en}, after ${TIKTOK_CASE.months} months of content from our team.`,
                  `${TIKTOK_CASE.industry.ms}, ${TIKTOK_CASE.months} bulan dengan content dari team kami.`,
                )}
              />
              <TikTokCase />
            </div>
          </Slide>

          {/* ── 9. Testimonials (light) ───────────────────────────────────────── */}
          <Slide id="testimonials" className={`${SHEET} bg-[#f4f4f7] py-20 text-slate-950 sm:py-24`}>
            <div className="container-custom">
              <SectionHeading
                light
                className="md:mb-12"
                eyebrow={T('Client testimonials', 'Testimoni client')}
                title={
                  <>
                    {T('Real clients,', 'Client sebenar,')}{' '}
                    <Serif gradient="onLight">
                      {T(
                        'in their own words.',
                        <>
                          <span className="whitespace-nowrap">kata-kata</span> mereka sendiri.
                        </>,
                      )}
                    </Serif>
                  </>
                }
              />
              <TestimonialWall />
            </div>
          </Slide>

          {/* ── 10. Services (light) ──────────────────────────────────────────── */}
          <Slide id="services" className="border-t border-slate-900/[0.08] bg-[#f4f4f7] py-20 text-slate-950 sm:py-24">
            <div className="container-custom">
              <SectionHeading
                light
                className="md:mb-12"
                eyebrow={T('What we do', 'Apa kami buat')}
                title={
                  <>
                    {T('One team for content,', 'Satu team untuk content,')} <Serif gradient="onLight">{T('ads, web and brand.', 'iklan, web & brand.')}</Serif>
                  </>
                }
                intro={T(
                  'Take one service or combine them. Tap a card for that work on our website, or a chip below for examples on the next slides.',
                  'Ambil satu servis atau gabungkan. Tekan kad untuk hasil kerja di website kami, atau chip di bawah untuk contoh di slaid seterusnya.',
                )}
              />
              <ServicesGrid onJump={jumpTo} />
            </div>
          </Slide>

          {/* ── 11. Design: posters & social media (from the company profile) ─── */}
          <Slide id="design" className={`${SHEET} ${DARK_SHEET} overflow-hidden pt-24 pb-16`}>
            <Glow className="-left-40 top-1/3" w={544} rgb={GLOW.purple} alpha={0.14} />
            <Glow className="-right-40 bottom-0" w={480} rgb={GLOW.teal} alpha={0.12} />
            <div className="container-custom relative">
              <SectionHeading
                compact
                eyebrow={T('Poster & social media design', 'Design poster & media sosial')}
                title={
                  <>
                    {T('Designs that', 'Design yang')} <Serif gradient>{T('stop the scroll.', 'buat orang berhenti scroll.')}</Serif>
                  </>
                }
                intro={T(
                  'Poster and social media design samples by our design team. Tap one to enlarge it.',
                  'Contoh poster dan post media sosial dari team design kami. Tekan untuk besarkan.',
                )}
              />
              <PosterGallery />
            </div>
          </Slide>

          {/* ── 12. Photography & videography (light) ─────────────────────────── */}
          <Slide id="photo-video" className={`${SHEET} bg-[#f4f4f7] pt-24 pb-16 text-slate-950`}>
            <div className="container-custom">
              <SectionHeading
                light
                compact
                eyebrow={T('Photography & videography', 'Fotografi & videografi')}
                title={
                  <>
                    {T('From the studio to the sky,', 'Dari studio ke udara,')} <Serif gradient="onLight">{T('we shoot it all.', 'kami rakam semuanya.')}</Serif>
                  </>
                }
                intro={T(
                  'Product photos, corporate portraits, brand films, event teasers and drone footage, by our own photographers and videographers.',
                  'Gambar produk, potret korporat, filem brand, teaser event dan rakaman dron, oleh photographer dan videographer kami sendiri.',
                )}
              />
              <PhotoVideo />
            </div>
          </Slide>

          {/* ── 13. Events & behind the scenes ────────────────────────────────── */}
          <Slide id="events" className={`${SHEET} ${DARK_SHEET} overflow-hidden pt-24 pb-16`}>
            <Glow className="-right-40 top-10" w={544} rgb={GLOW.purple} alpha={0.14} />
            <Glow className="-left-40 bottom-0" w={480} rgb={GLOW.teal} alpha={0.1} />
            <div className="container-custom relative">
              <SectionHeading
                compact
                eyebrow={T('Events & behind the scenes', 'Event & di sebalik tabir')}
                title={
                  <>
                    {T('Our team on location,', 'Team kami di lokasi,')} <Serif gradient>{T('from set to stage.', 'dari set sampai pentas.')}</Serif>
                  </>
                }
                intro={T(
                  'Corporate events, studio shoots and podcast sets: real footage of how we work. Tap a video to watch.',
                  'Event korporat, shooting studio dan set podcast: rakaman sebenar cara kami bekerja. Tekan video untuk tengok.',
                )}
              />
              <EventsBts />
            </div>
          </Slide>

          {/* ── 14. TikTok Live (light) ───────────────────────────────────────── */}
          <Slide id="live" className={`${SHEET} bg-[#f4f4f7] pt-24 pb-16 text-slate-950`}>
            <div className="container-custom">
              <SectionHeading
                light
                compact
                eyebrow="TikTok Live"
                title={
                  <>
                    {T('Live sessions', 'Sesi live')} <Serif gradient="onLight">{T('that sell.', 'yang menjual.')}</Serif>
                  </>
                }
                intro={T(
                  'From planning and script to the host, the moderator and the lighting set: a full service. You just bring the product.',
                  'Dari perancangan dan skrip sampai host, moderator dan set lampu: servis penuh. Anda cuma sediakan produk.',
                )}
              />
              <LiveShowcase />
            </div>
          </Slide>

          {/* ── 15. Podcast ───────────────────────────────────────────────────── */}
          <Slide id="podcast" className={`${SHEET} ${DARK_SHEET} overflow-hidden pt-24 pb-16`}>
            <Glow className="left-1/2 top-24 -translate-x-1/2" w={900} h={480} rgb={GLOW.teal} alpha={0.09} />
            <div className="container-custom relative">
              <SectionHeading
                compact
                eyebrow={T('Podcast production', 'Produksi podcast')}
                title={
                  <>
                    {T('Podcasts,', 'Podcast,')} <Serif gradient>{T('from the set to the finished episode.', 'dari set sampai episod siap.')}</Serif>
                  </>
                }
                intro={T('Three episodes we produced, on YouTube. Tap one to play it right here.', 'Tiga episod yang kami terbitkan, di YouTube. Tekan untuk main terus di sini.')}
              />
              <PodcastShowcase />
            </div>
          </Slide>

          {/* ── 16. Jingles & voice-over (light) ──────────────────────────────── */}
          <Slide id="jingle" className={`${SHEET} bg-[#f4f4f7] pt-24 pb-16 text-slate-950`}>
            <div className="container-custom">
              <SectionHeading
                light
                compact
                eyebrow={T('Jingles & voice-over', 'Jingle & voice-over')}
                title={
                  <>
                    {T('Your brand in sound,', 'Bunyi brand anda,')} <Serif gradient="onLight">{T('composed to order.', 'digubah khas.')}</Serif>
                  </>
                }
                intro={T(
                  `Jingles we composed for clients, with a ${PROFILE.jinglePreviewSeconds}-second preview of each, and voice-over by professional talent or AI voices.`,
                  `Jingle yang kami gubah untuk client, dengan preview ${PROFILE.jinglePreviewSeconds} saat setiap satu, dan voice-over oleh talent profesional atau suara AI.`,
                )}
              />
              <JingleStudio />
            </div>
          </Slide>

          {/* ── 17. Website development (light) ───────────────────────────────── */}
          <Slide id="web" className="border-t border-slate-900/[0.08] bg-[#f4f4f7] pt-24 pb-16 text-slate-950">
            <div className="container-custom">
              <SectionHeading
                light
                compact
                eyebrow={T('Website development', 'Pembangunan website')}
                title={
                  <>
                    {T('Websites that', 'Website yang')} <Serif gradient="onLight">{T('turn visitors into customers.', 'tukar pelawat jadi pelanggan.')}</Serif>
                  </>
                }
                intro={T(
                  'Fast, mobile-friendly and built for enquiries. Two full-page designs: hover (or scroll) to see each page from top to bottom.',
                  'Laju, mesra telefon dan dibina untuk pertanyaan. Dua design page penuh: hover (atau scroll) untuk tengok dari atas sampai bawah.',
                )}
              />
              <WebShowcase />
            </div>
          </Slide>

          {/* ── 18. How it works (light) ──────────────────────────────────────── */}
          <Slide id="process" className="border-t border-slate-900/[0.08] bg-[#f4f4f7] py-20 text-slate-950 sm:py-24">
            <div className="container-custom grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <Reveal className="lg:self-center">
                <Eyebrow light>{T('How it works', 'Cara ia berfungsi')}</Eyebrow>
                <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-[3.4rem]">
                  {T('From WhatsApp to finished videos,', 'Dari WhatsApp ke video siap,')} <Serif gradient="onLight">{T('in 4 steps.', 'dalam 4 langkah.')}</Serif>
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
                  {T(
                    'No briefs to write, no forms. Message us, approve the creator, send your product. We do the rest.',
                    'Takde brief panjang, takde borang. Mesej kami, approve creator, hantar produk. Selebihnya kami buat.',
                  )}
                </p>
                <EnquireButton placement="sales-kit-process" className="mt-8" />
              </Reveal>
              <ProcessTimeline steps={steps} />
            </div>
          </Slide>

          {/* ── 19. FAQ (light) ───────────────────────────────────────────────── */}
          <Slide id="faq" className="bg-[#f4f4f7] pb-24 text-slate-950 sm:pb-28">
            <div className="container-custom">
              <div className="grid gap-12 border-t border-slate-900/10 pt-20 sm:pt-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                <Reveal className="lg:sticky lg:top-32 lg:self-start">
                  <Eyebrow light>FAQ</Eyebrow>
                  <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-[3.4rem]">
                    {T('Questions,', 'Soalan')} <Serif gradient="onLight">{T('answered.', 'lazim.')}</Serif>
                  </h2>
                  <div className="mt-8 rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06]">
                    <p className="text-lg font-bold text-slate-950">{T('Still have a question?', 'Masih ada soalan?')}</p>
                    <p className="mt-2 leading-relaxed text-slate-600">
                      {T('Chat with the BrandKraf team on WhatsApp. No forms.', 'Chat terus dengan team BrandKraf di WhatsApp. Takde borang.')}
                    </p>
                    <EnquireButton placement="sales-kit-faq" size="md" className="mt-6" message={message} label={T('Ask on WhatsApp', 'Tanya di WhatsApp')} />
                  </div>
                </Reveal>
                <Reveal>
                  <Accordion type="single" collapsible className="space-y-3">
                    {faqs.map((f, i) => (
                      <AccordionItem
                        key={f.q}
                        value={`faq-${i}`}
                        className="overflow-hidden rounded-2xl border-0 bg-white px-6 shadow-[0_14px_40px_-30px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/[0.06] transition data-[state=open]:ring-teal-500/30"
                      >
                        <AccordionTrigger className="py-5 text-left text-base font-bold tracking-normal text-slate-950 hover:no-underline sm:text-[17px]">
                          {f.q}
                        </AccordionTrigger>
                        <AccordionContent className="pb-5 text-base leading-relaxed text-slate-600">{f.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </Reveal>
              </div>
              <FounderNote />
            </div>
          </Slide>

          {/* ── 20. More of our work ──────────────────────────────────────────── */}
          <Slide id="more-work" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-24`}>
            <Glow className="-right-40 top-10" w={544} rgb={GLOW.purple} alpha={0.14} />
            <div className="container-custom relative">
              <SectionHeading
                className="md:mb-12"
                eyebrow={T('More of our work', 'Lagi hasil kerja kami')}
                title={
                  <>
                    {T('See more', 'Tengok lagi')} <Serif gradient>{T('on our website.', 'di website kami.')}</Serif>
                  </>
                }
                intro={T('Every portfolio, our prices and our social media, a tap away.', 'Semua portfolio, harga dan media sosial kami, sekali tekan.')}
              />
              <PortfolioLinks />
            </div>
          </Slide>

          {/* ── 21. Closing: let's get started ────────────────────────────────── */}
          <Slide id="contact" className="overflow-hidden border-t border-white/[0.06] py-20 sm:py-24">
            <Backdrop name="closing" video="/sales-kit-media/closing-loop.mp4" className="opacity-60 lg:opacity-80" mediaClassName="object-[60%_100%]" />
            <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" w={736} rgb={GLOW.cyan} alpha={0.083} />
            <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ marginLeft: -148, marginTop: 148 }} w={560} rgb={GLOW.teal} alpha={0.05} />
            <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ marginLeft: 148, marginTop: -148 }} w={560} rgb={GLOW.purple} alpha={0.069} />
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_75%)]`} />
            <div className="container-custom relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <Reveal className="text-center lg:text-left">
                <h2 className="text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.4rem]">
                  {T("Let's grow", 'Jom besarkan')}
                  <Serif gradient className="block text-[1.06em]">{T('your brand together.', 'brand anda bersama.')}</Serif>
                </h2>
                <ol className="mx-auto mt-8 grid max-w-xl gap-3 text-left lg:mx-0">
                  {nextSteps.map((s, i) => (
                    <li key={s.title} className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#0b0b13]/70 px-4 py-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500 text-sm font-extrabold text-white">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block font-bold text-white">{s.title}</span>
                        <span className="block text-sm leading-relaxed text-white/55">{s.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
                  <EnquireButton placement="sales-kit-final" message={message} label={T('Chat with us on WhatsApp', 'Chat dengan kami di WhatsApp')} />
                  <p className="text-sm font-semibold text-white/75">
                    <ShieldCheck className="mr-2 inline-block h-4 w-4 align-[-3px] text-teal-300" />
                    {T('No forms. You talk straight to our team.', 'Takde borang. Terus bercakap dengan team kami.')}
                  </p>
                  {/* The same priority slot the landing page offers (ugc-landing/priority.jsx): a
                      promise BrandKraf keeps in its filming schedule. */}
                  <p className="text-sm font-semibold text-white/75">
                    <Zap className="mr-2 inline-block h-4 w-4 align-[-3px] text-teal-300" />
                    {T(
                      'Confirm within 3 days of this presentation and your brand gets a priority slot in our filming schedule.',
                      'Sahkan dalam 3 hari dari presentation ini, dan brand anda dapat slot keutamaan dalam jadual shooting kami.',
                    )}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="flex flex-col gap-4">
                <div className="flex items-center gap-5 rounded-[28px] bg-white p-5 text-slate-950 shadow-[0_30px_80px_-30px_rgba(45,212,191,0.45)] sm:p-6">
                  <QrCode
                    value={whatsappUrl(message)}
                    title={T('QR code: chat with BrandKraf on WhatsApp', 'Kod QR: chat dengan BrandKraf di WhatsApp')}
                    className="h-36 w-36 shrink-0 sm:h-40 sm:w-40 lg:h-44 lg:w-44"
                  />
                  <div>
                    <p className="flex items-center gap-2 font-extrabold tracking-tight">
                      <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                      {T('Scan to WhatsApp us', 'Imbas untuk WhatsApp kami')}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {T('Point your phone camera at the code. The chat opens with a message ready to send.', 'Halakan kamera telefon ke kod ini. Chat terus terbuka dengan mesej sedia dihantar.')}
                    </p>
                    <p className="mt-2 text-sm font-bold">{WHATSAPP_DISPLAY}</p>
                  </div>
                </div>
                {/* Solid enough to read over the moving backdrop. */}
                <ul className="space-y-2.5 rounded-[28px] border border-white/[0.08] bg-[#0b0b13]/80 p-5 text-[15px] text-white/75 sm:p-6">
                  <li>
                    <a href={`tel:${PHONE_TEL}`} onClick={() => trackEnquiry({ placement: 'sales-kit-contact', method: 'phone', lang })} className="flex items-center gap-3 hover:text-white">
                      <Phone className="h-4 w-4 shrink-0 text-teal-300" /> {PHONE_DISPLAY}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${EMAIL}`} onClick={() => trackEnquiry({ placement: 'sales-kit-contact', method: 'email', lang })} className="flex items-center gap-3 hover:text-white">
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
                  <li className="flex items-start gap-3">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-teal-300" />
                    <span>{hours}</span>
                  </li>
                </ul>
              </Reveal>
            </div>
          </Slide>
        </main>

        <footer className="border-t border-white/[0.06] px-4 pb-24 pt-8 text-center text-xs leading-relaxed text-white/40 md:pb-8">
          © {new Date().getFullYear()} BrandKraf · {T('Registered business', 'Perniagaan berdaftar')} {COMPANY.registration} ·{' '}
          <a href="https://www.brandkraf.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            www.brandkraf.com
          </a>
        </footer>

        <PresenterBar index={index} count={count} next={next} prev={prev} onAgenda={() => setAgendaOpen(true)} />
        <AgendaDialog
          open={agendaOpen}
          onOpenChange={setAgendaOpen}
          slides={slides}
          index={index}
          onSelect={jump}
          tools={<PresenterTools onDone={() => setAgendaOpen(false)} />}
        />
      </div>
    </VideoLightboxProvider>
  );
}
