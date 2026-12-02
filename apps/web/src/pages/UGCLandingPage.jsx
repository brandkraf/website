import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  ArrowDown,
  Clapperboard,
  Clock,
  FileText,
  Info,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Sparkle,
  UserCheck,
  Video,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx';
import AnimatedCounter from '@/components/AnimatedCounter.jsx';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import LandingStyles from '@/components/ugc-landing/LandingStyles.jsx';
import { Eyebrow, Grain, Reveal, SectionHeading, Serif } from '@/components/ugc-landing/primitives.jsx';
import LandingHeader from '@/components/ugc-landing/LandingHeader.jsx';
import EnquireButton from '@/components/ugc-landing/EnquireButton.jsx';
import HeroStage from '@/components/ugc-landing/HeroStage.jsx';
import LogoStrip from '@/components/ugc-landing/LogoStrip.jsx';
import VideoWall from '@/components/ugc-landing/VideoWall.jsx';
import { VideoLightboxProvider } from '@/components/ugc-landing/VideoLightbox.jsx';
import WhyBento from '@/components/ugc-landing/WhyBento.jsx';
import PortfolioGrid from '@/components/ugc-landing/PortfolioGrid.jsx';
import ClientProof from '@/components/ugc-landing/ClientProof.jsx';
import TeamShowcase from '@/components/ugc-landing/TeamShowcase.jsx';
import PackageCard from '@/components/ugc-landing/PackageCard.jsx';
import ProcessTimeline from '@/components/ugc-landing/ProcessTimeline.jsx';
import ChatPreview from '@/components/ugc-landing/ChatPreview.jsx';
import StickyEnquireBar from '@/components/ugc-landing/StickyEnquireBar.jsx';
import LandingFooter from '@/components/ugc-landing/LandingFooter.jsx';
import { UGC_CUSTOM, UGC_PACKAGES, UGC_TURNAROUND, formatRM, perVideoPrice } from '@/data/ugcPackages.js';
import { HERO_VIDEOS, PORTFOLIO_TOTALS, WALL_ROWS } from '@/data/ugcLanding.js';

// Standalone ads landing page for UGC packages: www.brandkraf.com/ugc-landing-page is
// the BM page ads link to, /en/ugc-landing-page the English one. No site navigation;
// every button opens WhatsApp with the package pre-filled. BM-first, noindexed and out
// of the sitemap via src/data/adLandingPages.js. Offer numbers come
// from src/data/ugcPackages.js (the <title> and description below repeat 40 videos /
// RM2,999 as literal text because the prerenderer reads them from source).

const [STARTER, GROWTH] = UGC_PACKAGES;
const PAGE_BG = '#07070c';

// Grid lines that fade out from the centre — a quiet texture behind dark sections.
const GRID =
  'pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:72px_72px]';

// Where the page switches between dark and light, the next section slides over the
// previous one like a sheet: rounded top corners, pulled up into its padding.
const SHEET = 'relative z-10 -mt-8 rounded-t-[2rem] sm:-mt-10 sm:rounded-t-[2.75rem]';
const DARK_SHEET = 'bg-[#07070c] shadow-[0_-28px_60px_-28px_rgba(15,23,42,0.45)]';

function WordBand({ words }) {
  const items = [...words, ...words];
  return (
    <div aria-hidden="true" className="lp-marquee relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-7 sm:py-9">
      <div className="lp-marquee-track flex w-max items-center" style={{ '--lp-dur': '50s' }}>
        {items.map((w, i) => (
          <span key={`${w}-${i}`} className="flex items-center gap-8 pr-8 text-[2.6rem] font-extrabold leading-none tracking-[-0.04em] sm:gap-12 sm:pr-12 sm:text-7xl">
            <span className={i % 2 ? 'text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.4)]' : 'text-white'}>{w}</span>
            <Sparkle className="h-6 w-6 shrink-0 fill-teal-300/80 text-teal-300/80 sm:h-8 sm:w-8" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function UGCLandingPage() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  // Honour a #section in the URL (e.g. an ad linking to /ugc-landing-page#pakej). The site-wide
  // ScrollToTop resets every route to the top, and this lazy page renders after it.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, []);

  // Dark page: match the body, so iOS overscroll doesn't flash white.
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = PAGE_BG;
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  const heroChips = [
    { icon: FileText, text: T('Scripts & storyboards', 'Skrip & storyboard') },
    { icon: ShieldCheck, text: T('Usage rights included', 'Hak guna termasuk') },
    { icon: Video, text: T(`${STARTER.videos} videos / month`, `${STARTER.videos} video / bulan`) },
  ];

  const steps = [
    {
      icon: WhatsAppIcon,
      title: T('Enquire on WhatsApp', 'Enquire di WhatsApp'),
      body: T("Tell us about your product and goals. We'll suggest the right package.", 'Ceritakan produk & target anda. Kami cadangkan pakej yang sesuai.'),
    },
    {
      icon: FileText,
      title: T('Scripts & creator', 'Skrip & creator'),
      body: T('We write the scripts and storyboards, and send you a roster of creators to approve.', 'Kami tulis skrip & storyboard, dan bagi senarai creator untuk anda approve.'),
    },
    {
      icon: Clapperboard,
      title: T('Send product, we film', 'Hantar produk, kami shoot'),
      body: T('You send your product to the creator. We film and edit to the script.', 'Anda hantar produk kepada creator. Kami shoot & edit ikut skrip.'),
    },
    {
      icon: PackageCheck,
      title: T('Get your videos', 'Terima video'),
      body: T(
        `Videos are ready ${UGC_TURNAROUND.en} after the product arrives, with revisions included.`,
        `Video siap ${UGC_TURNAROUND.ms} selepas produk sampai, dengan revision termasuk.`,
      ),
    },
  ];

  const assurances = [
    { icon: ShieldCheck, text: T('Usage rights included', 'Hak guna termasuk') },
    { icon: RefreshCw, text: T(`${STARTER.revisions}–${GROWTH.revisions} revision rounds`, `${STARTER.revisions}–${GROWTH.revisions} kali revision`) },
    { icon: Clock, text: T(`Ready in ${UGC_TURNAROUND.en}`, `Siap ${UGC_TURNAROUND.ms}`) },
    { icon: UserCheck, text: T('You approve the creator', 'Anda approve creator') },
  ];

  const faqs = [
    {
      q: T('Is the price per month or one-off?', 'Harga ni sebulan ke sekali bayar?'),
      a: T(
        `The package prices are monthly: ${formatRM(STARTER.price)} for ${STARTER.videos} videos (Starter) or ${formatRM(GROWTH.price)} for ${GROWTH.videos} videos (Growth).`,
        `Harga pakej dikira sebulan: ${formatRM(STARTER.price)} untuk ${STARTER.videos} video (Starter) atau ${formatRM(GROWTH.price)} untuk ${GROWTH.videos} video (Growth).`,
      ),
    },
    {
      q: T('When do I get the videos?', 'Bila saya dapat video?'),
      a: T(
        `Usually ${UGC_TURNAROUND.en} from when the creator receives your product.`,
        `Biasanya ${UGC_TURNAROUND.ms} dari masa creator terima produk anda.`,
      ),
    },
    {
      q: T('Can I choose the creator?', 'Boleh pilih creator?'),
      a: T(
        "Yes. We send you a roster of vetted creators that match your brand's audience, and you approve before filming starts.",
        'Boleh. Kami bagi senarai creator yang dah disaring dan sesuai dengan audience brand anda — anda approve dulu sebelum shooting.',
      ),
    },
    {
      q: T('How many creators are in a package?', 'Berapa ramai creator dalam satu pakej?'),
      a: T(
        "Starter and Growth use 1 professional creator/talent. Want several creators with different looks? That's the Custom package.",
        'Starter & Growth guna 1 creator/talent profesional. Nak ramai creator dengan profil berbeza? Ambil pakej Custom.',
      ),
    },
    {
      q: T('Do I need to send my product?', 'Perlu hantar produk ke?'),
      a: T(
        "Yes, the creator needs your product. Product cost and shipping aren't included in the package price.",
        'Ya, creator perlukan produk anda. Kos produk dan penghantaran tidak termasuk dalam harga pakej.',
      ),
    },
    {
      q: T('Is transport included?', 'Caj transport termasuk?'),
      a: T("No, transport charges aren't included.", 'Tidak, caj transport tidak termasuk.'),
    },
    {
      q: T('Can I ask for revisions?', 'Boleh minta revision?'),
      a: T(
        `Yes. Starter includes ${STARTER.revisions} round of revisions and Growth ${GROWTH.revisions}. Custom comes with unlimited revisions.`,
        `Boleh. Starter termasuk ${STARTER.revisions} kali revision, Growth ${GROWTH.revisions} kali, dan Custom tanpa had.`,
      ),
    },
    {
      q: T('Can I use the videos in my ads?', 'Video boleh guna untuk ads?'),
      a: T(
        'Yes — usage rights are included in every package, so you can post the videos and run them as ads. Need perpetual rights? Choose the Custom package.',
        'Boleh — hak guna termasuk dalam setiap pakej, jadi anda boleh post dan run sebagai ads. Nak hak guna kekal (perpetual)? Pilih pakej Custom.',
      ),
    },
    {
      q: T('Which platforms are the videos for?', 'Video ni untuk platform apa?'),
      a: T(
        'TikTok, Instagram Reels, YouTube Shorts and Facebook — delivered with basic editing and captions.',
        'TikTok, Instagram Reels, YouTube Shorts dan Facebook — siap dengan editing asas & caption.',
      ),
    },
  ];

  const hours = T(
    'We reply during business hours: Mon–Fri 9am–6pm, Sat 10am–4pm.',
    'Kami balas dalam waktu pejabat: Isnin–Jumaat 9 pagi–6 petang, Sabtu 10 pagi–4 petang.',
  );

  return (
    <VideoLightboxProvider>
      <div className="lp-root min-h-screen overflow-x-clip text-white antialiased" style={{ backgroundColor: PAGE_BG }}>
        <Helmet defer={false}>
          <title>{T('UGC Video Packages: 40 Videos a Month | BrandKraf', 'Pakej Video UGC: 40 Video Sebulan | BrandKraf')}</title>
          <meta name="description" content={T('40 UGC videos a month from RM2,999. Scripts, creators, filming and editing handled by the BrandKraf in-house team in Kuala Lumpur.', '40 video UGC sebulan dari RM2,999. Skrip, creator, shooting dan editing diuruskan team in-house BrandKraf di Kuala Lumpur.')} />
          <meta property="og:locale" content={lang === 'ms' ? 'ms_MY' : 'en_MY'} />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap" />
        </Helmet>
        <LandingStyles />
        <LandingHeader />

        <main>
          {/* ── Hero ─────────────────────────────────────────────────────────── */}
          <section id="top" className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-40">
            <div className="pointer-events-none absolute -left-48 -top-48 h-[40rem] w-[40rem] rounded-full bg-teal-500/20 blur-[130px]" />
            <div className="pointer-events-none absolute -right-48 top-0 h-[44rem] w-[44rem] rounded-full bg-purple-600/25 blur-[140px]" />
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,#000_25%,transparent_80%)]`} />
            <Grain />

            <div className="container-custom relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <Reveal>
                  <Eyebrow>{T('UGC video agency · Kuala Lumpur', 'Agensi video UGC · Kuala Lumpur')}</Eyebrow>
                </Reveal>

                <Reveal delay={0.05}>
                  <h1 className="mt-7 text-[2.95rem] font-extrabold leading-[0.95] tracking-[-0.05em] text-white sm:text-[4.3rem] lg:text-[4.75rem]">
                    <span className="block">{T(`${STARTER.videos} UGC videos`, `${STARTER.videos} video UGC`)}</span>
                    <span className="block">{T('a month —', 'sebulan —')}</span>
                    <Serif gradient className="mt-1 block text-[1.1em] leading-[1]">
                      {T('we handle everything.', 'semua kami handle.')}
                    </Serif>
                  </h1>
                </Reveal>

                <Reveal delay={0.1}>
                  <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/65 sm:text-xl lg:mx-0">
                    {T(
                      'Scripts, creators, filming and editing — our in-house team makes TikTok & Reels videos that are ready for your ads. You just send the product.',
                      'Skrip, creator, shooting sampai editing — team in-house kami siapkan video TikTok & Reels yang ready untuk ads brand anda. Anda cuma hantar produk.',
                    )}
                  </p>
                </Reveal>

                <Reveal delay={0.15} className="w-full">
                  <div id="hero-cta" className="mt-9 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                    <EnquireButton placement="hero" className="w-full sm:w-auto" />
                    <a
                      href="#pakej"
                      className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-8 text-base font-bold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/[0.09] sm:w-auto sm:text-[17px]"
                    >
                      {T('See packages', 'Tengok pakej')}
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="mt-4 flex items-center justify-center gap-2 text-sm text-white/50 lg:justify-start">
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    {T('Opens WhatsApp straight away — no forms.', 'Terus chat di WhatsApp — takde borang.')}
                  </p>
                </Reveal>

                <Reveal delay={0.2} className="w-full">
                  <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-7 lg:mx-0">
                    <div className="flex flex-col-reverse px-2 text-center lg:pl-0 lg:text-left">
                      <dt className="mt-1 text-xs text-white/50">{T('videos made', 'video dihasilkan')}</dt>
                      <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        <AnimatedCounter value={PORTFOLIO_TOTALS.videos} />
                      </dd>
                    </div>
                    <div className="flex flex-col-reverse px-2 text-center lg:px-5 lg:text-left">
                      <dt className="mt-1 text-xs text-white/50">{T('Malaysian brands', 'brand Malaysia')}</dt>
                      <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        <AnimatedCounter value={PORTFOLIO_TOTALS.brands} />
                      </dd>
                    </div>
                    <div className="flex flex-col-reverse px-2 text-center lg:px-5 lg:text-left">
                      <dt className="mt-1 text-xs text-white/50">{T('per video (Starter)', 'sevideo (Starter)')}</dt>
                      <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">≈RM{perVideoPrice(STARTER)}</dd>
                    </div>
                  </dl>
                </Reveal>
              </div>

              <HeroStage videos={HERO_VIDEOS} chips={heroChips} badgeText={T('Real client video', 'Video client sebenar')} />
            </div>

            <div className="relative mt-16 lg:mt-24">
              <LogoStrip title={T('Brands that have worked with BrandKraf', 'Brand yang pernah bekerjasama dengan BrandKraf')} />
            </div>
          </section>

          {/* ── Video wall ───────────────────────────────────────────────────── */}
          <section className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28">
            <div className="pointer-events-none absolute left-1/2 top-24 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-teal-500/10 blur-[140px]" />
            <div className="container-custom relative">
              <SectionHeading
                eyebrow={T('Real work', 'Kerja sebenar')}
                title={
                  <>
                    {T("This isn't stock footage.", 'Ini bukan stock footage.')}{' '}
                    <Serif gradient>{T('Every clip is real client work.', 'Semua video client sebenar.')}</Serif>
                  </>
                }
                intro={T('Tap any video to watch it — with sound.', 'Tekan mana-mana video untuk tengok — siap dengan bunyi.')}
              />
            </div>
            <VideoWall rows={WALL_ROWS} />
          </section>

          {/* ── Why ──────────────────────────────────────────────────────────── */}
          <section className="relative py-20 sm:py-28">
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_20%,transparent_75%)]`} />
            <div className="container-custom relative">
              <SectionHeading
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
          </section>

          {/* ── Portfolio ────────────────────────────────────────────────────── */}
          <section id="portfolio" className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-28">
            <div className="pointer-events-none absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-purple-600/15 blur-[140px]" />
            <div className="container-custom relative">
              <SectionHeading
                eyebrow={T('Our portfolio', 'Portfolio kami')}
                title={
                  <>
                    {T(
                      `${PORTFOLIO_TOTALS.videos} videos for ${PORTFOLIO_TOTALS.brands} brands.`,
                      `${PORTFOLIO_TOTALS.videos} video untuk ${PORTFOLIO_TOTALS.brands} brand.`,
                    )}{' '}
                    <Serif gradient>{T('Pick your niche.', 'Pilih niche anda.')}</Serif>
                  </>
                }
                intro={T(
                  'From F&B and skincare to clinics and property — hover to preview, tap to watch.',
                  'Dari F&B, skincare, klinik sampai hartanah — tekan mana-mana video untuk tengok.',
                )}
              />
              <PortfolioGrid />
            </div>
          </section>

          {/* ── Proof (light) ────────────────────────────────────────────────── */}
          <section className={`${SHEET} bg-[#f4f4f7] py-20 text-slate-950 sm:py-28`}>
            <div className="container-custom">
              <SectionHeading
                light
                eyebrow={T('Real results', 'Bukti sebenar')}
                title={
                  <>
                    {T('Messages from our clients,', 'Mesej daripada client kami,')}{' '}
                    <Serif gradient="onLight">{T('straight from WhatsApp.', 'terus dari WhatsApp.')}</Serif>
                  </>
                }
                intro={T(
                  'Results from Meta Ads campaigns run by the BrandKraf team: numbers from Ads Manager, messages exactly as the clients sent them.',
                  'Hasil kempen Meta Ads yang diurus oleh team BrandKraf: nombor dari Ads Manager, mesej asal dari client.',
                )}
              />
              <ClientProof />
            </div>
          </section>

          {/* ── Team ─────────────────────────────────────────────────────────── */}
          <section className={`${SHEET} ${DARK_SHEET} overflow-hidden py-20 sm:py-28`}>
            <div className="pointer-events-none absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-teal-500/15 blur-[140px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-purple-600/15 blur-[140px]" />
            <div className="container-custom relative">
              <TeamShowcase />
            </div>
          </section>

          <WordBand
            words={
              lang === 'ms'
                ? ['Skrip', 'Creator', 'Shooting', 'Editing', 'Caption', 'Hak guna']
                : ['Scripts', 'Creators', 'Filming', 'Editing', 'Captions', 'Usage rights']
            }
          />

          {/* ── Pricing ──────────────────────────────────────────────────────── */}
          <section id="pakej" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
            <div className="pointer-events-none absolute left-1/2 top-40 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-500/15 via-cyan-500/5 to-purple-600/20 blur-[140px]" />
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_20%,transparent_75%)]`} />
            <div className="container-custom relative">
              <SectionHeading
                eyebrow={T('UGC packages', 'Pakej UGC')}
                title={
                  <>
                    {T('Pick a package.', 'Pilih pakej.')} <Serif gradient>{T('We start filming.', 'Kami terus shoot.')}</Serif>
                  </>
                }
                intro={T(
                  'Clear monthly pricing — the more videos, the less each one costs.',
                  'Harga bulanan yang jelas — lagi banyak video, lagi murah sevideo.',
                )}
              />
              <div className="mx-auto grid max-w-6xl items-stretch gap-5 pt-2 md:grid-cols-3 lg:gap-6">
                <Reveal className="h-full"><PackageCard pkg={STARTER} /></Reveal>
                <Reveal className="h-full" delay={0.08}><PackageCard pkg={GROWTH} /></Reveal>
                <Reveal className="h-full" delay={0.16}><PackageCard custom={UGC_CUSTOM} /></Reveal>
              </div>
              <Reveal className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-2.5">
                {assurances.map(({ icon: Icon, text }) => (
                  <span key={text} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/75">
                    <Icon className="h-4 w-4 text-teal-300" />
                    {text}
                  </span>
                ))}
              </Reveal>
              <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 text-center text-sm leading-relaxed text-white/45">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {T(
                    `Product cost, product shipping and transport charges aren't included. Videos are ready ${UGC_TURNAROUND.en} after the creator receives your product.`,
                    `Kos produk, penghantaran produk & caj transport tidak termasuk. Video siap ${UGC_TURNAROUND.ms} selepas creator terima produk anda.`,
                  )}
                </span>
              </p>
            </div>
          </section>

          {/* ── How it works (light) ─────────────────────────────────────────── */}
          <section className={`${SHEET} bg-[#f4f4f7] py-20 text-slate-950 sm:py-28`}>
            <div className="container-custom grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <Reveal className="lg:sticky lg:top-32 lg:self-start">
                <Eyebrow light>{T('How it works', 'Cara ia berfungsi')}</Eyebrow>
                <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-[3.4rem]">
                  {T('From WhatsApp to finished videos,', 'Dari WhatsApp ke video siap,')}{' '}
                  <Serif gradient="onLight">{T('in 4 steps.', 'dalam 4 langkah.')}</Serif>
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
                  {T(
                    'No briefs to write, no forms. Message us, approve the creator, send your product — we do the rest.',
                    'Takde brief panjang, takde borang. Mesej kami, approve creator, hantar produk — selebihnya kami buat.',
                  )}
                </p>
                <EnquireButton placement="process" className="mt-8" />
              </Reveal>
              <ProcessTimeline steps={steps} />
            </div>
          </section>

          {/* ── FAQ (light) ──────────────────────────────────────────────────── */}
          <section id="faq" className="relative scroll-mt-24 bg-[#f4f4f7] pb-24 text-slate-950 sm:pb-32">
            <div className="container-custom">
              <div className="grid gap-12 border-t border-slate-900/10 pt-20 sm:pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                <Reveal className="lg:sticky lg:top-32 lg:self-start">
                  <Eyebrow light>FAQ</Eyebrow>
                  <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-[3.4rem]">
                    {T('Questions,', 'Soalan')} <Serif gradient="onLight">{T('answered.', 'lazim.')}</Serif>
                  </h2>
                  <div className="mt-8 rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.06]">
                    <p className="text-lg font-bold text-slate-950">{T('Still have a question?', 'Masih ada soalan?')}</p>
                    <p className="mt-2 leading-relaxed text-slate-600">
                      {T('Chat with the BrandKraf team on WhatsApp — no forms.', 'Chat terus dengan team BrandKraf di WhatsApp — takde borang.')}
                    </p>
                    <EnquireButton placement="faq" size="md" className="mt-6" />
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
            </div>
          </section>

          {/* ── Closing CTA ──────────────────────────────────────────────────── */}
          <section id="final-cta" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-24 sm:py-32`}>
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-teal-500/25 via-cyan-500/10 to-purple-600/30 blur-[140px]" />
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_75%)]`} />
            <Grain />
            <div className="container-custom relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal className="text-center lg:text-left">
                <h2 className="text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.6rem]">
                  {T("Let's make videos", 'Jom buat video')}
                  <Serif gradient className="block text-[1.06em]">{T('that make people buy.', 'yang buat orang beli.')}</Serif>
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65 lg:mx-0">
                  {T(
                    "Chat with our team on WhatsApp — we'll suggest the right package for your brand.",
                    'Chat dengan team kami di WhatsApp — kami cadangkan pakej yang sesuai untuk brand anda.',
                  )}
                </p>
                <div className="mt-9 flex flex-col items-center gap-4 lg:items-start">
                  <EnquireButton placement="final" />
                  <p className="text-sm text-white/45">{hours}</p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="relative flex justify-center">
                <ChatPreview />
                <img
                  src="/krafina-camera.webp"
                  alt=""
                  width="355"
                  height="560"
                  loading="lazy"
                  decoding="async"
                  className="lp-float pointer-events-none absolute -right-2 -top-20 hidden h-56 w-auto drop-shadow-[0_25px_45px_rgba(0,0,0,0.6)] xl:block"
                />
              </Reveal>
            </div>
          </section>
        </main>

        <LandingFooter />
        <StickyEnquireBar heroId="hero-cta" finalId="final-cta" />
      </div>
    </VideoLightboxProvider>
  );
}
