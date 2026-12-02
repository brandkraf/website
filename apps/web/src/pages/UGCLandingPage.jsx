import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Clapperboard,
  Clock,
  FileText,
  Info,
  Lightbulb,
  PackageCheck,
  Repeat2,
  ShieldCheck,
  Tag,
  Video,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/useIsMobile.js';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import LandingHeader from '@/components/ugc-landing/LandingHeader.jsx';
import HeroPhones from '@/components/ugc-landing/HeroPhones.jsx';
import EnquireButton from '@/components/ugc-landing/EnquireButton.jsx';
import PortfolioGrid from '@/components/ugc-landing/PortfolioGrid.jsx';
import ClientProof from '@/components/ugc-landing/ClientProof.jsx';
import PackageCard from '@/components/ugc-landing/PackageCard.jsx';
import StickyEnquireBar from '@/components/ugc-landing/StickyEnquireBar.jsx';
import LandingFooter from '@/components/ugc-landing/LandingFooter.jsx';
import { UGC_CUSTOM, UGC_PACKAGES, UGC_TURNAROUND, formatRM, perVideoPrice } from '@/data/ugcPackages.js';
import { HERO_AVATARS, HERO_VIDEOS, LANDING_TEAM, PORTFOLIO_TOTALS, thumbUrl } from '@/data/ugcLanding.js';
import { TEAM_SIZE, findMember } from '@/data/team.js';
import { clientLogos } from '@/data/clientLogos.js';

// Standalone ads landing page for UGC packages: www.brandkraf.com/ugc-landing-page is
// the BM page ads link to, /en/ugc-landing-page the English one. No site navigation;
// every button opens WhatsApp with the package pre-filled. BM-first, noindexed and out
// of the sitemap via src/data/adLandingPages.js. Offer numbers come
// from src/data/ugcPackages.js (the <title> and description below repeat 40 videos /
// RM2,999 as literal text because the prerenderer reads them from source).

const [STARTER, GROWTH] = UGC_PACKAGES;

// Fade-up on scroll for desktop; static on phones and for reduced-motion users.
// `as` keeps markup valid where the wrapper must be a specific element (e.g. <li>).
function Reveal({ children, className, delay = 0, as = 'div' }) {
  const reduce = useReducedMotion();
  const isMobile = useIsMobile();
  if (reduce || isMobile) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

function Eyebrow({ children, dark = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em]',
        dark ? 'border border-white/15 bg-white/5 text-teal-300' : 'border border-brandkraf-teal/25 bg-brandkraf-teal/10 text-teal-700',
      )}
    >
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, title, intro, dark = false, className }) {
  return (
    <Reveal className={cn('mx-auto mb-12 flex max-w-3xl flex-col items-center text-center md:mb-14', className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={cn('mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.9rem]', dark ? 'text-white' : 'text-slate-900')}>
        {title}
      </h2>
      {intro && <p className={cn('mt-4 text-lg leading-relaxed', dark ? 'text-slate-300' : 'text-slate-600')}>{intro}</p>}
    </Reveal>
  );
}

function LogoMarquee({ title }) {
  const reduce = useReducedMotion();
  const logos = [...clientLogos, ...clientLogos];
  return (
    <section className="border-y border-slate-200/70 bg-white py-10 md:py-12">
      <p className="container-custom text-center text-sm font-semibold text-slate-500">{title}</p>
      <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          className="flex w-max items-center gap-9 px-6 md:gap-16"
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 50 }}
        >
          {logos.map((logo, i) => (
            <img
              key={`${logo.id}-${i}`}
              src={logo.url}
              alt={i < clientLogos.length ? logo.alt : ''}
              aria-hidden={i >= clientLogos.length ? 'true' : undefined}
              loading="lazy"
              decoding="async"
              className="h-12 w-auto max-w-[120px] object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-14 md:max-w-[150px]"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TeamCard({ member }) {
  const isFounder = member.image.includes('founder');
  return (
    <div className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-br from-brandkraf-teal to-brandkraf-purple p-[2px] shadow-[0_14px_34px_-16px_rgba(20,184,166,0.6)]">
        <div className="h-[5.5rem] w-[5.5rem] overflow-hidden rounded-full bg-slate-800 sm:h-28 sm:w-28">
          <img
            src={member.image}
            alt={member.name}
            width="400"
            height="400"
            loading="lazy"
            decoding="async"
            className={cn(
              'h-full w-full object-cover',
              isFounder ? 'origin-top scale-[1.9] object-[50%_6%]' : 'scale-[1.12]',
            )}
          />
        </div>
      </div>
      <p className="mt-3 text-sm font-bold text-white">{member.name}</p>
      <p className="text-xs text-slate-400">{member.role}</p>
    </div>
  );
}

export default function UGCLandingPage() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const team = LANDING_TEAM.map(findMember).filter(Boolean);

  // Honour a #section in the URL (e.g. an ad linking to /ugc-landing-page#pakej). The site-wide
  // ScrollToTop resets every route to the top, and this lazy page renders after it.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, []);

  const heroChips = [
    { icon: FileText, text: T('Scripts & storyboards', 'Skrip & storyboard') },
    { icon: ShieldCheck, text: T('Usage rights included', 'Hak guna termasuk') },
    { icon: Video, text: T(`${STARTER.videos} videos / month`, `${STARTER.videos} video / bulan`) },
  ];

  const pains = [
    {
      icon: Clock,
      title: T('No time to film?', 'Takde masa nak shoot?'),
      body: T(
        'We handle everything — scripts, creators, filming and editing. You focus on selling.',
        'Kami handle semua — skrip, creator, shooting & editing. Anda fokus jual je.',
      ),
    },
    {
      icon: Repeat2,
      title: T('Ads burning out fast?', "Ads cepat 'penat'?"),
      body: T(
        `People tune out when they keep seeing the same video. ${STARTER.videos} videos a month gives you plenty of fresh hooks and angles to test.`,
        `Orang cepat bosan tengok video yang sama. Dengan ${STARTER.videos} video sebulan, anda ada banyak hook & angle baru untuk test.`,
      ),
    },
    {
      icon: Wallet,
      // U+2011 (non-breaking hyphen) keeps "in-house" from splitting across lines.
      title: T('In‑house team too expensive?', 'Hire team in‑house mahal?'),
      body: T(
        `A videographer, an editor and talent all cost a salary. Our packages start at ${formatRM(STARTER.price)} a month — a whole team in one package.`,
        `Videographer, editor & talent — gaji semua tu bukan sikit. Pakej kami dari ${formatRM(STARTER.price)} sebulan, satu team lengkap dalam satu pakej.`,
      ),
    },
    {
      icon: Lightbulb,
      title: T('Not sure what content to make?', 'Tak tahu nak buat content apa?'),
      body: T(
        'Our team writes the scripts and storyboards for your product — and you approve the creator before filming.',
        'Team kami tulis skrip & storyboard untuk produk anda — dan anda approve creator sebelum shooting.',
      ),
    },
  ];

  const stats = [
    { value: String(PORTFOLIO_TOTALS.videos), label: T('videos made', 'video dihasilkan') },
    { value: String(PORTFOLIO_TOTALS.brands), label: T('UGC brands', 'brand UGC') },
    { value: String(TEAM_SIZE), label: T('people on the team', 'orang dalam team') },
    { value: UGC_TURNAROUND.en.replace(/\s*days?$/, ''), label: T('days to delivery', 'hari video siap') },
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

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Helmet defer={false}>
        <title>{T('UGC Video Packages: 40 Videos a Month | BrandKraf', 'Pakej Video UGC: 40 Video Sebulan | BrandKraf')}</title>
        <meta name="description" content={T('40 UGC videos a month from RM2,999. Scripts, creators, filming and editing handled by the BrandKraf in-house team in Kuala Lumpur.', '40 video UGC sebulan dari RM2,999. Skrip, creator, shooting dan editing diuruskan team in-house BrandKraf di Kuala Lumpur.')} />
        <meta property="og:locale" content={lang === 'ms' ? 'ms_MY' : 'en_MY'} />
      </Helmet>

      <LandingHeader />

      <main>
        {/* ── Hero ───────────────────────────────────────────────────────────── */}
        <section id="top" className="relative overflow-hidden pb-14 pt-24 md:pb-20 md:pt-32 lg:pt-36">
          <div className="pointer-events-none absolute inset-0 gradient-mesh" />
          <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-70" />
          <div className="blob -left-28 -top-28 h-[26rem] w-[26rem] bg-brandkraf-teal/20" />
          <div className="blob -right-28 -top-16 h-[28rem] w-[28rem] bg-brandkraf-purple/20" style={{ animationDelay: '-6s' }} />

          <div className="container-custom relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <Eyebrow>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brandkraf-teal opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brandkraf-teal" />
                </span>
                {T('UGC video agency · Kuala Lumpur', 'Agensi video UGC · Kuala Lumpur')}
              </Eyebrow>

              <h1 className="mt-6 text-[2.55rem] font-extrabold leading-[1.04] tracking-tight text-slate-900 sm:text-6xl lg:text-[4.1rem]">
                {T(`${STARTER.videos} UGC videos a month.`, `${STARTER.videos} video UGC sebulan.`)}{' '}
                <span className="bg-gradient-to-r from-brandkraf-teal via-brandkraf-purple to-brandkraf-teal bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-[gradient-pan_6s_linear_infinite]">
                  {T('We handle everything.', 'Semua kami handle.')}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                {T(
                  'Scripts, creators, filming and editing — our in-house team makes TikTok & Reels videos that are ready for your ads. You just send the product.',
                  'Skrip, creator, shooting sampai editing — team in-house kami siapkan video TikTok & Reels yang ready untuk ads brand anda. Anda cuma hantar produk.',
                )}
              </p>

              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur">
                <Tag className="h-4 w-4 text-purple-600" />
                {T(
                  `From ${formatRM(STARTER.price)}/month · ≈ RM${perVideoPrice(STARTER)} per video`,
                  `Dari ${formatRM(STARTER.price)}/bulan · ≈ RM${perVideoPrice(STARTER)} sevideo`,
                )}
              </p>

              <div id="hero-cta" className="mt-7 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:items-start">
                <EnquireButton placement="hero" className="w-full sm:w-auto" />
                <a
                  href="#pakej"
                  className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white/70 px-7 text-base font-bold text-slate-800 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brandkraf-purple/40 sm:w-auto sm:text-lg"
                >
                  {T('See packages', 'Tengok pakej')}
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-500">
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                {T('Opens WhatsApp straight away — no forms.', 'Terus chat di WhatsApp — takde borang.')}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-3">
                  {HERO_AVATARS.map((v) => (
                    <img
                      key={v.guid}
                      src={thumbUrl(v.guid)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 rounded-full object-cover object-top ring-[3px] ring-white"
                    />
                  ))}
                </div>
                <p className="text-left text-sm leading-snug text-slate-600">
                  {lang === 'ms' ? (
                    <><b className="text-slate-900">{PORTFOLIO_TOTALS.videos} video</b> dah siap untuk<br className="sm:hidden" /> <b className="text-slate-900">{PORTFOLIO_TOTALS.brands} brand Malaysia</b></>
                  ) : (
                    <><b className="text-slate-900">{PORTFOLIO_TOTALS.videos} videos</b> made for<br className="sm:hidden" /> <b className="text-slate-900">{PORTFOLIO_TOTALS.brands} Malaysian brands</b></>
                  )}
                </p>
              </div>
            </div>

            <HeroPhones videos={HERO_VIDEOS} chips={heroChips} />
          </div>
        </section>

        <LogoMarquee title={T('Brands that have worked with BrandKraf', 'Brand yang pernah bekerjasama dengan BrandKraf')} />

        {/* ── Why ────────────────────────────────────────────────────────────── */}
        <section className="relative bg-white py-20 md:py-28">
          <div className="container-custom">
            <SectionHeading
              eyebrow={T('Why BrandKraf', 'Kenapa BrandKraf')}
              title={
                <>
                  {T('Struggling to post content every week?', 'Susah nak keluarkan content setiap minggu?')}{' '}
                  <span className="text-gradient">{T('Let us make it.', 'Biar kami yang buat.')}</span>
                </>
              }
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pains.map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brandkraf-teal/40 hover:shadow-[0_28px_60px_-30px_rgba(20,184,166,0.55)]">
                    <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-brandkraf-teal/15 to-brandkraf-purple/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brandkraf-teal to-brandkraf-purple text-white shadow-lg shadow-brandkraf-teal/25">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="relative mt-5 text-xl font-bold leading-snug text-slate-900">{title}</h3>
                    <p className="relative mt-2.5 leading-relaxed text-slate-600">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Portfolio ──────────────────────────────────────────────────────── */}
        <section className="relative bg-slate-50 py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-50" />
          <div className="container-custom relative">
            <SectionHeading
              eyebrow={T('Our work', 'Portfolio kami')}
              title={
                <>
                  {T(
                    `${PORTFOLIO_TOTALS.videos} videos for ${PORTFOLIO_TOTALS.brands} brands.`,
                    `${PORTFOLIO_TOTALS.videos} video untuk ${PORTFOLIO_TOTALS.brands} brand.`,
                  )}{' '}
                  <span className="text-gradient">{T('Here are a few.', 'Ini sebahagiannya.')}</span>
                </>
              }
              intro={T(
                'From F&B and skincare to clinics and property — tap any video to watch it.',
                'Dari F&B, skincare, klinik sampai hartanah — tekan mana-mana video untuk tengok.',
              )}
            />
            <PortfolioGrid />
          </div>
        </section>

        {/* ── Team ───────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-slate-950 py-20 md:py-28">
          <div className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brandkraf-teal/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brandkraf-purple/20 blur-3xl" />
          <div className="container-custom relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <Eyebrow dark>{T('Meet BrandKraf', 'Kenali BrandKraf')}</Eyebrow>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.9rem]">
                {T('The in‑house team', 'Team in‑house')}{' '}
                <span className="bg-gradient-to-r from-teal-300 to-purple-300 bg-clip-text text-transparent">
                  {T('behind your videos.', 'di sebalik video anda.')}
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
                {T(
                  "We're not a freelancer marketplace. Scripts, filming and editing are done by BrandKraf's own team in Cheras, KL. Creators come from our vetted talent roster — and you approve them.",
                  'Kami bukan marketplace freelancer. Skrip, shooting dan editing dibuat oleh team BrandKraf sendiri di Cheras, KL. Creator dipilih dari senarai talent yang kami saring — dan anda yang approve.',
                )}
              </p>
              <dl className="mt-9 grid max-w-xl grid-cols-2 gap-x-6 gap-y-7 border-t border-white/10 pt-8 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm text-slate-400">{s.label}</dt>
                    <dd className="bg-gradient-to-r from-teal-300 to-purple-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-wrap justify-center gap-y-8">
                {team.map((m) => (
                  <div key={m.name} className="w-1/3 px-1.5 sm:w-1/4">
                    <TeamCard member={m} />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Proof ──────────────────────────────────────────────────────────── */}
        <section className="relative bg-white py-20 md:py-28">
          <div className="container-custom">
            <SectionHeading
              eyebrow={T('Real results', 'Bukti sebenar')}
              title={
                <>
                  {T('Messages from our clients,', 'Mesej daripada client kami,')}{' '}
                  <span className="text-gradient">{T('straight from WhatsApp.', 'terus dari WhatsApp.')}</span>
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

        {/* ── Pricing ────────────────────────────────────────────────────────── */}
        <section id="pakej" className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-70" />
          <div className="container-custom relative">
            <SectionHeading
              eyebrow={T('UGC packages', 'Pakej UGC')}
              title={
                <>
                  {T('Pick a package.', 'Pilih pakej.')}{' '}
                  <span className="text-gradient">{T('We start filming.', 'Kami terus shoot.')}</span>
                </>
              }
              intro={T(
                'Clear monthly pricing — the more videos, the less each one costs.',
                'Harga bulanan yang jelas — lagi banyak video, lagi murah sevideo.',
              )}
            />
            <div className="mx-auto grid max-w-6xl items-stretch gap-6 pt-4 md:grid-cols-3 lg:gap-7">
              <Reveal className="h-full"><PackageCard pkg={STARTER} /></Reveal>
              <Reveal className="h-full" delay={0.08}><PackageCard pkg={GROWTH} /></Reveal>
              <Reveal className="h-full" delay={0.16}><PackageCard custom={UGC_CUSTOM} /></Reveal>
            </div>
            <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2 text-center text-sm leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <span>
                {T(
                  `Product cost, product shipping and transport charges aren't included. Videos are ready ${UGC_TURNAROUND.en} after the creator receives your product.`,
                  `Kos produk, penghantaran produk & caj transport tidak termasuk. Video siap ${UGC_TURNAROUND.ms} selepas creator terima produk anda.`,
                )}
              </span>
            </p>
          </div>
        </section>

        {/* ── How it works ───────────────────────────────────────────────────── */}
        <section className="relative bg-white py-20 md:py-28">
          <div className="container-custom">
            <SectionHeading
              eyebrow={T('How it works', 'Cara ia berfungsi')}
              title={
                <>
                  {T('From WhatsApp to finished videos', 'Dari WhatsApp ke video siap,')}{' '}
                  <span className="text-gradient">{T('in 4 steps.', 'dalam 4 langkah.')}</span>
                </>
              }
            />
            <div className="relative">
              <span className="pointer-events-none absolute left-[12%] right-[12%] top-[3.25rem] hidden h-0.5 rounded-full bg-gradient-to-r from-brandkraf-teal/40 via-brandkraf-purple/40 to-brandkraf-teal/40 lg:block" />
              <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {steps.map(({ icon: Icon, title, body }, i) => (
                  <Reveal
                    as="li"
                    key={title}
                    delay={i * 0.08}
                    className="relative h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brandkraf-teal to-brandkraf-purple text-white shadow-lg shadow-brandkraf-teal/25">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-4xl font-black text-slate-100" aria-hidden="true">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600">{body}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────────────────── */}
        <section className="relative bg-slate-50 py-20 md:py-28">
          <div className="container-custom max-w-3xl">
            <SectionHeading eyebrow="FAQ" title={T('Questions, answered', 'Soalan lazim')} />
            <Reveal>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((f, i) => (
                  <AccordionItem
                    key={f.q}
                    value={`faq-${i}`}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-5 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.4)] data-[state=open]:border-brandkraf-teal/40"
                  >
                    <AccordionTrigger className="py-5 text-left text-base font-bold tracking-normal text-slate-900 hover:no-underline sm:text-lg">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-base leading-relaxed text-slate-600">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* ── Closing CTA ────────────────────────────────────────────────────── */}
        <section className="bg-slate-50 pb-20 md:pb-28">
          <div className="container-custom">
            <div
              id="final-cta"
              className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brandkraf-teal to-brandkraf-purple px-6 py-14 text-white shadow-[0_40px_80px_-40px_rgba(139,92,246,0.7)] sm:px-12 md:py-16 lg:px-16"
            >
              <div className="pointer-events-none absolute -left-16 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                    {T("Let's make videos that sell.", 'Jom buat video yang buat orang beli.')}
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-lg text-white/90 lg:mx-0">
                    {T(
                      "Chat with our team on WhatsApp — we'll suggest the right package for your brand.",
                      'Chat dengan team kami di WhatsApp — kami cadangkan pakej yang sesuai untuk brand anda.',
                    )}
                  </p>
                  <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
                    <EnquireButton placement="final" variant="white" />
                    <p className="text-sm text-white/80">
                      {T(
                        'We reply during business hours: Mon–Fri 9am–6pm, Sat 10am–4pm.',
                        'Kami balas dalam waktu pejabat: Isnin–Jumaat 9 pagi–6 petang, Sabtu 10 pagi–4 petang.',
                      )}
                    </p>
                  </div>
                </div>
                <img
                  src="/krafina-camera.webp"
                  alt={T('Krafina, the BrandKraf mascot, holding a camera', 'Krafina, maskot BrandKraf, memegang kamera')}
                  width="355"
                  height="560"
                  loading="lazy"
                  decoding="async"
                  className="mx-auto hidden h-64 w-auto drop-shadow-[0_20px_40px_rgba(15,23,42,0.45)] motion-safe:animate-float-y sm:block lg:h-72"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
      <StickyEnquireBar heroId="hero-cta" finalId="final-cta" />
    </div>
  );
}
