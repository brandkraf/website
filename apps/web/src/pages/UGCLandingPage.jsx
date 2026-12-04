import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  BadgeCheck,
  Clapperboard,
  FileText,
  Gift,
  Info,
  PackageCheck,
  Quote,
  RefreshCw,
  ShieldCheck,
  Sparkle,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import LandingStyles, { PAGE_BG } from '@/components/ugc-landing/LandingStyles.jsx';
import { Eyebrow, GLOW, GRID, Glow, Reveal, SectionHeading, Serif, useIdleOffscreen } from '@/components/ugc-landing/primitives.jsx';
import LandingHeader from '@/components/ugc-landing/LandingHeader.jsx';
import EnquireButton from '@/components/ugc-landing/EnquireButton.jsx';
import LandingHero from '@/components/ugc-landing/LandingHero.jsx';
import { adoptStaticShell } from '@/components/ugc-landing/staticShell.js';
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
import { UGC_CUSTOM, UGC_PACKAGES, formatRM } from '@/data/ugcPackages.js';
import {
  LANDING_OFFER,
  PORTFOLIO_READY,
  RESHOOT_GUARANTEE,
  UGC_TESTIMONIALS,
  WALL_ROWS,
  offerDaysLeft,
  offerEndLabel,
} from '@/data/ugcLanding.js';
import { loadAdPixels } from '@/lib/adPixels.js';

// Standalone ads landing page for UGC packages: www.brandkraf.com/ugc-landing-page is
// the BM page ads link to, /en/ugc-landing-page the English one. No site navigation;
// every button opens WhatsApp with the package pre-filled. BM-first, noindexed and out
// of the sitemap via src/data/adLandingPages.js. Offer numbers come
// from src/data/ugcPackages.js (the <title> and description below repeat 40 videos /
// RM2,999 as literal text because the prerenderer reads them from source).

const [STARTER, GROWTH] = UGC_PACKAGES;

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
  const rootRef = useRef(null);
  const hasProof = UGC_TESTIMONIALS.length > 0;

  // Take over from the static first screen built into the HTML (see staticShell.js).
  useLayoutEffect(() => adoptStaticShell(rootRef.current), []);

  // Marquees and the rotating rim stop while off screen.
  useIdleOffscreen(rootRef);

  // Honour a #section in the URL (e.g. an ad linking to /ugc-landing-page#pakej). The browser
  // can't (this lazy page renders after the document has loaded), and the site-wide
  // ScrollToTop resets routes to the top. Jump straight there, as a browser would: a smooth
  // scroll down the whole page takes seconds on a slow phone and loads every lazy image it
  // passes on the way.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'instant' }));
  }, []);

  // Meta / TikTok / Google Ads tags, once the page has loaded (only those with an ID).
  useEffect(() => loadAdPixels(), []);

  // Dark page: match the body, so iOS overscroll doesn't flash white.
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = PAGE_BG;
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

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
      body: T('We send you the edited videos, with revisions included.', 'Kami hantar video yang dah siap edit, dengan revision termasuk.'),
    },
  ];

  const guaranteeDays = RESHOOT_GUARANTEE.days;
  const offerDays = offerDaysLeft();
  const offerEnd = offerEndLabel(lang);
  const offerLeft = offerDays > 1 ? T(`${offerDays} days left`, `Tinggal ${offerDays} hari`) : T('Last day', 'Hari terakhir');

  const assurances = [
    { icon: BadgeCheck, text: T('Usage rights included', 'Hak guna termasuk') },
    { icon: RefreshCw, text: T(`${STARTER.revisions}-${GROWTH.revisions} revision rounds`, `${STARTER.revisions}-${GROWTH.revisions} kali revision`) },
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
      q: T('Not sure which package to pick?', 'Tak pasti nak pilih pakej mana?'),
      a: T(
        "Just message us on WhatsApp. Tell us about your product, goals and budget and we'll suggest the right package. You can ask for examples from your industry too.",
        'Mesej je kami di WhatsApp. Ceritakan produk, target dan bajet anda, kami cadangkan pakej yang sesuai. Boleh minta contoh video dari industri anda sekali.',
      ),
    },
    {
      q: T('Can I choose the creator?', 'Boleh pilih creator?'),
      a: T(
        "Yes. We send you a roster of vetted creators that match your brand's audience, and you approve before filming starts.",
        'Boleh. Kami bagi senarai creator yang dah disaring dan sesuai dengan audience brand anda, dan anda approve dulu sebelum shooting.',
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
      q: T("What if I'm not happy with a video?", 'Kalau tak puas hati dengan video?'),
      a: T(
        `We reshoot it once at no extra charge: just tell us within ${guaranteeDays} days of delivery. For editing changes, Starter includes ${STARTER.revisions} round of revisions, Growth ${GROWTH.revisions}, and Custom unlimited.`,
        `Kami shoot semula sekali tanpa caj tambahan, cuma beritahu kami dalam masa ${guaranteeDays} hari selepas video dihantar. Untuk perubahan editing, Starter termasuk ${STARTER.revisions} kali revision, Growth ${GROWTH.revisions} kali, dan Custom tanpa had.`,
      ),
    },
    {
      q: T('Can I use the videos in my ads?', 'Video boleh guna untuk ads?'),
      a: T(
        'Yes. Usage rights are included in every package, so you can post the videos and run them as ads. Need perpetual rights? Choose the Custom package.',
        'Boleh. Hak guna termasuk dalam setiap pakej, jadi anda boleh post dan run sebagai ads. Nak hak guna kekal (perpetual)? Pilih pakej Custom.',
      ),
    },
    {
      q: T('Which platforms are the videos for?', 'Video ni untuk platform apa?'),
      a: T(
        'TikTok, Instagram Reels, YouTube Shorts and Facebook, delivered with basic editing and captions.',
        'TikTok, Instagram Reels, YouTube Shorts dan Facebook, siap dengan editing asas & caption.',
      ),
    },
  ];

  const hours = T(
    'We reply during business hours: Mon to Fri 9am to 6pm, Sat 10am to 4pm.',
    'Kami balas dalam waktu pejabat: Isnin hingga Jumaat 9 pagi hingga 6 petang, Sabtu 10 pagi hingga 4 petang.',
  );

  return (
    <VideoLightboxProvider>
      <div ref={rootRef} className="lp-root min-h-screen overflow-x-clip text-white antialiased" style={{ backgroundColor: PAGE_BG }}>
        <Helmet defer={false}>
          <title>{T('UGC Video Packages: 40 Videos a Month | BrandKraf', 'Pakej Video UGC: 40 Video Sebulan | BrandKraf')}</title>
          <meta name="description" content={T('40 UGC videos a month from RM2,999. Scripts, creators, filming and editing handled by the BrandKraf in-house team in Kuala Lumpur.', '40 video UGC sebulan dari RM2,999. Skrip, creator, shooting dan editing diuruskan team in-house BrandKraf di Kuala Lumpur.')} />
          <meta property="og:locale" content={lang === 'ms' ? 'ms_MY' : 'en_MY'} />
        </Helmet>
        <LandingStyles />
        <LandingHeader />

        <main>
          <LandingHero />

          {/* ── Video wall ───────────────────────────────────────────────────── */}
          <section className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28">
            <Glow className="left-1/2 top-24 -translate-x-1/2" w={960} h={480} rgb={GLOW.teal} alpha={0.1} />
            <div className="container-custom relative">
              <SectionHeading
                eyebrow={T('Real work', 'Kerja sebenar')}
                title={
                  <>
                    {T("This isn't stock footage.", 'Ini bukan stock footage.')}{' '}
                    <Serif gradient>{T('Every clip is real client work.', 'Semua video client sebenar.')}</Serif>
                  </>
                }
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

          {/* ── Portfolio (hidden until LANDING_PORTFOLIO has videos) ──────────── */}
          {PORTFOLIO_READY && (
            <section id="portfolio" className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#0a0a11] py-20 sm:py-28">
              <Glow className="-right-40 top-20" w={544} rgb={GLOW.purple} alpha={0.15} />
              <div className="container-custom relative">
                <SectionHeading
                  eyebrow={T('Our portfolio', 'Portfolio kami')}
                  title={
                    <>
                      {T('Our work,', 'Hasil kerja kami,')} <Serif gradient>{T('by category.', 'ikut kategori.')}</Serif>
                    </>
                  }
                  intro={T('Pick a category and tap a video to watch.', 'Pilih kategori, tekan video untuk tengok.')}
                />
                <PortfolioGrid />
              </div>
            </section>
          )}

          {/* ── Proof (light; hidden until UGC_TESTIMONIALS has entries) ────────── */}
          {hasProof && (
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
                />
                <ClientProof />
              </div>
            </section>
          )}

          {/* ── Team ─────────────────────────────────────────────────────────── */}
          <section className={`${hasProof ? `${SHEET} ${DARK_SHEET}` : 'relative border-t border-white/[0.06]'} overflow-hidden py-20 sm:py-28`}>
            <Glow className="-left-40 top-1/3" w={544} rgb={GLOW.teal} alpha={0.15} />
            <Glow className="-right-40 bottom-0" w={480} rgb={GLOW.purple} alpha={0.15} />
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
            {/* Teal on the left fading through cyan to purple on the right. */}
            <Glow className="left-1/2 top-40 -translate-x-1/2" w={700} h={576} rgb={GLOW.cyan} alpha={0.044} />
            <Glow className="left-1/2 top-40 -translate-x-1/2" style={{ marginLeft: -320 }} w={460} h={576} rgb={GLOW.teal} alpha={0.071} />
            <Glow className="left-1/2 top-40 -translate-x-1/2" style={{ marginLeft: 320 }} w={460} h={576} rgb={GLOW.purple} alpha={0.096} />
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
                  'Clear monthly pricing. The more videos, the less each one costs.',
                  'Harga bulanan yang jelas. Lagi banyak video, lagi murah sevideo.',
                )}
              />
              {offerDays > 0 && (
                <Reveal className="mx-auto mb-8 max-w-3xl">
                  <div className="flex flex-col items-center gap-3 rounded-[24px] border border-purple-300/25 bg-gradient-to-r from-teal-400/[0.08] via-purple-500/[0.10] to-purple-500/[0.06] px-5 py-4 text-center sm:flex-row sm:gap-4 sm:px-6 sm:text-left">
                    <Gift className="h-6 w-6 shrink-0 text-purple-200" />
                    <p className="text-[15px] leading-snug text-white/80">
                      <strong className="font-bold text-white">{T('Year-end offer:', 'Promo hujung tahun:')}</strong>{' '}
                      {T(
                        `confirm a package by ${offerEnd} and get bonus videos in your first month: +${LANDING_OFFER.bonus.starter} on Starter, +${LANDING_OFFER.bonus.growth} on Growth.`,
                        `confirm pakej sebelum ${offerEnd}, dapat bonus video untuk bulan pertama: +${LANDING_OFFER.bonus.starter} video untuk Starter, +${LANDING_OFFER.bonus.growth} untuk Growth.`,
                      )}
                    </p>
                    <span className="shrink-0 rounded-full bg-gradient-to-r from-[hsl(175_72%_41%)] to-[hsl(280_74%_56%)] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-white">
                      {offerLeft}
                    </span>
                  </div>
                </Reveal>
              )}
              <div className="mx-auto grid max-w-6xl items-stretch gap-5 pt-2 md:grid-cols-3 lg:gap-6">
                <Reveal className="h-full"><PackageCard pkg={STARTER} /></Reveal>
                <Reveal className="h-full" delay={0.08}><PackageCard pkg={GROWTH} /></Reveal>
                <Reveal className="h-full" delay={0.16}><PackageCard custom={UGC_CUSTOM} /></Reveal>
              </div>
              {/* The guarantee, in its own moment: what it is, how long, how to ask. */}
              <Reveal className="mx-auto mt-10 max-w-4xl">
                <div className="flex flex-col items-center gap-5 rounded-[28px] border border-teal-300/25 bg-gradient-to-br from-teal-400/[0.10] via-white/[0.03] to-purple-500/[0.10] p-6 text-center shadow-[0_30px_80px_-40px_rgba(45,212,191,0.55)] sm:flex-row sm:items-start sm:gap-6 sm:p-8 sm:text-left">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-300/15 ring-1 ring-teal-300/30">
                    <ShieldCheck className="h-7 w-7 text-teal-300" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300/90">{T('Reshoot guarantee', 'Jaminan shoot semula')}</p>
                    <p className="mt-2 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      {T('Not happy with a video? We reshoot it.', 'Tak puas hati dengan video? Kami shoot semula.')}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-white/65">
                      {T(
                        `If you're not happy with any video, we film it again once at no extra charge. Just tell us within ${guaranteeDays} days of delivery.`,
                        `Kalau anda tak puas hati dengan mana-mana video, kami shoot semula sekali tanpa caj tambahan. Cuma beritahu kami dalam masa ${guaranteeDays} hari selepas video dihantar.`,
                      )}
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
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
                    "Product cost, product shipping and transport charges aren't included.",
                    'Kos produk, penghantaran produk & caj transport tidak termasuk.',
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
                    'No briefs to write, no forms. Message us, approve the creator, send your product. We do the rest.',
                    'Takde brief panjang, takde borang. Mesej kami, approve creator, hantar produk. Selebihnya kami buat.',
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
                      {T('Chat with the BrandKraf team on WhatsApp. No forms.', 'Chat terus dengan team BrandKraf di WhatsApp. Takde borang.')}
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

              {/* A word from the founder before the last ask (adapted from the founder's
                  foreword on the About page). */}
              <Reveal className="mx-auto mt-20 max-w-3xl text-center sm:mt-28">
                <Quote className="mx-auto h-9 w-9 text-teal-600/35" />
                <blockquote className="mt-6 text-[1.3rem] font-semibold leading-snug tracking-[-0.01em] text-slate-900 sm:text-[1.7rem]">
                  {T(
                    "“When we started BrandKraf, we didn't want to be just another agency. A video that only looks good isn't enough: it has to make people buy. That's why our own team writes, films and edits every video, and if you're not happy with one, we reshoot it. Message us, and my team and I will take it from there.”",
                    '“Bila kami mulakan BrandKraf, kami tak nak jadi sekadar satu lagi agensi. Video yang cantik je tak cukup, ia kena buat orang beli. Sebab tu team kami sendiri yang tulis skrip, shoot dan edit setiap video, dan kalau anda tak puas hati, kami shoot semula. Mesej kami, saya dan team sedia bantu brand anda.”',
                  )}
                </blockquote>
                <p className="mx-auto mt-7 font-bold text-slate-950">Muhammad Marzuk</p>
                <p className="mx-auto text-sm text-slate-500">{T('Founder & CEO, BrandKraf', 'Pengasas & CEO, BrandKraf')}</p>
              </Reveal>
            </div>
          </section>

          {/* ── Closing CTA ──────────────────────────────────────────────────── */}
          <section id="final-cta" className={`${SHEET} ${DARK_SHEET} overflow-hidden py-24 sm:py-32`}>
            {/* Teal at the bottom left fading through cyan to purple at the top right. */}
            <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" w={736} rgb={GLOW.cyan} alpha={0.083} />
            <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ marginLeft: -148, marginTop: 148 }} w={560} rgb={GLOW.teal} alpha={0.05} />
            <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ marginLeft: 148, marginTop: -148 }} w={560} rgb={GLOW.purple} alpha={0.069} />
            <div className={`${GRID} [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_75%)]`} />
            <div className="container-custom relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal className="text-center lg:text-left">
                <h2 className="text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.6rem]">
                  {T("Let's make videos", 'Jom buat video')}
                  <Serif gradient className="block text-[1.06em]">{T('that make people buy.', 'yang buat orang beli.')}</Serif>
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65 lg:mx-0">
                  {T(
                    "Chat with our team on WhatsApp and we'll suggest the right package for your brand.",
                    'Chat dengan team kami di WhatsApp, kami cadangkan pakej yang sesuai untuk brand anda.',
                  )}
                </p>
                <div className="mt-9 flex flex-col items-center gap-4 lg:items-start">
                  <EnquireButton placement="final" />
                  <p className="flex items-center gap-2 text-sm font-semibold text-white/80">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-teal-300" />
                    {T('Not happy with a video? We reshoot it.', 'Tak puas hati dengan video? Kami shoot semula.')}
                  </p>
                  {offerDays > 0 && (
                    <p className="flex items-center gap-2 text-sm font-semibold text-purple-200">
                      <Gift className="h-4 w-4 shrink-0" />
                      {T(`Bonus videos if you confirm by ${offerEnd}`, `Bonus video kalau confirm sebelum ${offerEnd}`)}
                    </p>
                  )}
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
