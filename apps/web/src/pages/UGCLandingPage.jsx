import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Sparkle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx';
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
import PackageCard, { CustomPackageStrip } from '@/components/ugc-landing/PackageCard.jsx';
import ProcessTimeline from '@/components/ugc-landing/ProcessTimeline.jsx';
import ChatPreview from '@/components/ugc-landing/ChatPreview.jsx';
import StickyEnquireBar from '@/components/ugc-landing/StickyEnquireBar.jsx';
import LandingFooter from '@/components/ugc-landing/LandingFooter.jsx';
import { PriorityBanner, PriorityLine, PriorityProvider } from '@/components/ugc-landing/priority.jsx';
import {
  FounderNote,
  OfferAssurances,
  PriceExclusions,
  TalentGuaranteeCard,
  useBusinessHours,
  useUgcFaqs,
  useUgcSteps,
} from '@/components/ugc-landing/ugcOffer.jsx';
import { UGC_PACKAGES } from '@/data/ugcPackages.js';
import { PORTFOLIO_READY, UGC_TESTIMONIALS, WALL_ROWS } from '@/data/ugcLanding.js';
import { loadAdPixels } from '@/lib/adPixels.js';

// Standalone ads landing page for the video content packages:
// www.brandkraf.com/ugc-landing-page is the BM page ads link to, /en/ugc-landing-page the
// English one (the addresses keep "ugc" so running ads keep working; the page itself
// says "content"). No site navigation; every button opens WhatsApp with the package
// pre-filled. BM-first, noindexed and out of the sitemap via src/data/adLandingPages.js.
// Offer numbers come from src/data/ugcPackages.js (the <title> and description below
// repeat RM1,799 / 15 videos as literal text because the prerenderer reads them from
// source).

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

  const steps = useUgcSteps();
  const faqs = useUgcFaqs();
  const hours = useBusinessHours();

  return (
    <PriorityProvider>
      <VideoLightboxProvider>
        <div ref={rootRef} className="lp-root min-h-screen overflow-x-clip text-white antialiased" style={{ backgroundColor: PAGE_BG }}>
          <Helmet defer={false}>
            <title>{T('Video Content Packages from RM1,799 | BrandKraf', 'Pakej Video Content dari RM1,799 | BrandKraf')}</title>
            <meta name="description" content={T('Video content for your brand, talking head and more: 15 videos from RM1,799. Scripts, creators, filming and editing handled by the BrandKraf in-house team in Kuala Lumpur.', 'Video content untuk brand anda, talking head dan pelbagai lagi: 15 video dari RM1,799. Skrip, creator, shooting dan editing diuruskan team in-house BrandKraf di Kuala Lumpur.')} />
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
                  eyebrow={T('Content packages', 'Pakej content')}
                  title={
                    <>
                      {T('Pick a package.', 'Pilih pakej.')} <Serif gradient>{T('We start filming.', 'Kami terus shoot.')}</Serif>
                    </>
                  }
                  intro={T(
                    'Clear one-off pricing. The more videos, the less each one costs.',
                    'Harga sekali bayar yang jelas. Lagi banyak video, lagi murah sevideo.',
                  )}
                />
                {/* The visitor's own 3-day priority window (hidden once it has run out). */}
                <Reveal className="mx-auto mb-8 max-w-3xl empty:hidden">
                  <PriorityBanner />
                </Reveal>
                <div className="mx-auto grid max-w-xl items-stretch gap-5 pt-2 lg:max-w-6xl lg:grid-cols-3 lg:gap-6">
                  {UGC_PACKAGES.map((pkg, i) => (
                    <Reveal key={pkg.id} className="h-full" delay={i * 0.08}>
                      <PackageCard pkg={pkg} />
                    </Reveal>
                  ))}
                </div>
                <Reveal className="mx-auto mt-5 max-w-xl lg:mt-6 lg:max-w-6xl">
                  <CustomPackageStrip />
                </Reveal>
                <Reveal className="mx-auto mt-10 max-w-4xl">
                  <TalentGuaranteeCard />
                </Reveal>
                <OfferAssurances />
                <PriceExclusions />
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

                {/* A word from the founder before the last ask. */}
                <FounderNote />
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
                    <p className="text-sm font-semibold text-white/80">
                      <ShieldCheck className="mr-2 inline-block h-4 w-4 align-[-3px] text-teal-300" />
                      {T("Not the right talent? We'll propose others, free.", 'Talent tak sesuai? Kami cadangkan lain, percuma.')}
                    </p>
                    <PriorityLine />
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
    </PriorityProvider>
  );
}
