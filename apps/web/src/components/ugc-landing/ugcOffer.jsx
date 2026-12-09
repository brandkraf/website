import React from 'react';
import { BadgeCheck, Clapperboard, FileText, Info, PackageCheck, Quote, RefreshCw, ShieldCheck, UserCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/BrandIcons.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PACKAGE_RANGE, UGC_PACKAGES, formatRM, joinList, shortName } from '@/data/ugcPackages.js';
import { Eyebrow, GLOW, Glow, Reveal, Serif } from './primitives.jsx';

// The content offer as both the ads landing page (src/pages/UGCLandingPage.jsx) and the
// sales kit (src/pages/SalesKitPage.jsx) present it: the steps, the FAQ, the talent
// guarantee, the founder's note. One copy, so the two pages never disagree.

const NAMES = UGC_PACKAGES.map(shortName);

const useT = () => {
  const { lang } = useLanguage();
  return (en, ms) => (lang === 'ms' ? ms : en);
};

export function useUgcSteps() {
  const T = useT();
  return [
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
}

export function useUgcFaqs() {
  const T = useT();
  return [
    {
      q: T('What kind of videos do you make?', 'Video jenis apa yang BrandKraf buat?'),
      a: T(
        "All kinds of content, not only talking head: product videos, testimonials, comedy skits, trend videos, behind the scenes and personal branding. Tell us about your brand and we'll suggest the styles that suit it. Our portfolio has examples of each.",
        'Macam-macam content, bukan talking head je: video produk, testimoni, comedy skit, video trend, behind the scene dan personal branding. Ceritakan pasal brand anda, kami cadangkan gaya video yang sesuai. Contoh setiap gaya ada dalam portfolio kami.',
      ),
    },
    {
      q: T('Is the price per month or one-off?', 'Harga ni sebulan ke sekali bayar?'),
      a: T(
        `One-off, not monthly: ${joinList(UGC_PACKAGES.map((p) => `${formatRM(p.price)} for ${p.videos} videos (${shortName(p)})`), 'or')}.`,
        `Sekali bayar je, bukan bulanan: ${joinList(UGC_PACKAGES.map((p) => `${formatRM(p.price)} untuk ${p.videos} video (${shortName(p)})`), 'atau')}.`,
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
      q: T('Can I choose the talent?', 'Boleh pilih talent?'),
      a: T(
        "Yes. We send you a roster of vetted talents that match your brand's identity, audience and personality, and you approve before filming starts. Not the right fit? We'll propose other talents at no extra cost.",
        'Boleh. Kami bagi senarai talent yang dah disaring dan kena dengan identiti, audience dan personaliti brand anda, dan anda approve dulu sebelum shooting. Rasa tak sesuai? Kami cadangkan talent lain tanpa caj tambahan.',
      ),
    },
    {
      q: T('How many creators are in a package?', 'Berapa ramai creator dalam satu pakej?'),
      a: T(
        `${joinList(NAMES, 'and')} use 1 professional creator/talent. Want several creators with different looks? That's the Custom package.`,
        `${joinList(NAMES, '&')} guna 1 creator/talent profesional. Nak ramai creator dengan profil berbeza? Ambil pakej Custom.`,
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
        `Every package includes editing revisions: ${joinList(
          [...UGC_PACKAGES.map((p) => `${p.revisions} round${p.revisions > 1 ? 's' : ''} on ${shortName(p)}`), 'unlimited on Custom'],
          'and',
        )}. And since you approve the talent before we film, you know who will be in your videos before we start.`,
        `Setiap pakej ada revision untuk editing: ${joinList(
          [...UGC_PACKAGES.map((p) => `${p.revisions} kali untuk ${shortName(p)}`), 'tanpa had untuk Custom'],
          'dan',
        )}. Talent pula anda yang approve sebelum shooting, jadi anda dah tahu siapa yang akan muncul dalam video anda.`,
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
}

export function useBusinessHours() {
  const T = useT();
  return T(
    'We reply during business hours: Mon to Fri 9am to 6pm, Sat 10am to 4pm.',
    'Kami balas dalam waktu pejabat: Isnin hingga Jumaat 9 pagi hingga 6 petang, Sabtu 10 pagi hingga 4 petang.',
  );
}

// The guarantee, in its own moment: the talent is the client's call before anything is
// filmed.
export function TalentGuaranteeCard() {
  const T = useT();
  return (
    <div className="flex flex-col items-center gap-5 rounded-[28px] border border-teal-300/25 bg-gradient-to-br from-teal-400/[0.10] via-white/[0.03] to-purple-500/[0.10] p-6 text-center shadow-[0_30px_80px_-40px_rgba(45,212,191,0.55)] sm:flex-row sm:items-start sm:gap-6 sm:p-8 sm:text-left">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-300/15 ring-1 ring-teal-300/30">
        <ShieldCheck className="h-7 w-7 text-teal-300" />
      </span>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300/90">{T('Talent match guarantee', 'Jaminan talent sesuai')}</p>
        <p className="mt-2 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
          {T('Your brand. Your choice of talent.', 'Brand anda. Talent pilihan anda.')}
        </p>
        <p className="mt-2 text-base leading-relaxed text-white/65">
          {T(
            "We handpick talents that match your brand's identity, audience and personality. Not the right fit? We'll propose alternative talents at no extra cost before your shoot.",
            'Kami pilih sendiri talent yang kena dengan identiti, audience dan personaliti brand anda. Rasa tak sesuai? Kami cadangkan talent lain tanpa caj tambahan, sebelum shooting.',
          )}
        </p>
        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="mx-auto flex w-fit items-start gap-2 text-left text-sm font-semibold text-white/80 sm:mx-0">
            <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
            {T('No filming begins without your talent approval.', 'Kami takkan mula shoot selagi anda tak approve talent.')}
          </p>
        </div>
      </div>
    </div>
  );
}

// The talent approval promise as a section of its own (the ads landing page): the same
// promise as TalentGuaranteeCard, with the three steps it takes. On a dark background.
// The 3D visual is decorative (made with Higgsfield).
export function TalentPromise() {
  const T = useT();
  const steps = [
    T('We propose talents that suit your brand.', 'Kami cadangkan talent yang sesuai dengan brand anda.'),
    T('Not the right fit? We propose others, at no extra cost.', 'Rasa tak sesuai? Kami cadangkan talent lain, tanpa caj tambahan.'),
    T('We only start filming once you approve.', 'Kami mula shoot hanya selepas anda approve.'),
  ];
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <Reveal className="relative mx-auto">
        <Glow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" w={420} rgb={GLOW.teal} alpha={0.22} />
        <img
          src="/ugc-landing/icons/promise.webp"
          alt=""
          width="512"
          height="512"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="relative h-40 w-40 select-none sm:h-52 sm:w-52 lg:h-64 lg:w-64"
        />
      </Reveal>
      <Reveal delay={0.06} className="flex flex-col items-center text-center lg:items-start lg:text-left">
        <Eyebrow>{T('Talent approval promise', 'Janji approve talent')}</Eyebrow>
        <h2 className="mt-6 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.4rem]">
          {T('You approve the talent.', 'Anda approve talent dulu.')}{' '}
          <Serif gradient className="block">{T('Then we film.', 'Baru kami shoot.')}</Serif>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
          {T(
            "We handpick talents that match your brand's identity, audience and personality. You see who will be in your videos before anything is filmed.",
            'Kami pilih sendiri talent yang kena dengan identiti, audience dan personaliti brand anda. Anda tahu siapa yang akan muncul dalam video anda sebelum shooting bermula.',
          )}
        </p>
        <ol className="mt-7 w-full max-w-xl space-y-3 text-left">
          {steps.map((s, i) => (
            <li key={s} className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-[15px] font-semibold leading-snug text-white/85 sm:text-base">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-purple-500 text-xs font-extrabold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  );
}

// What every package includes, as chips under the packages.
export function OfferAssurances() {
  const T = useT();
  const assurances = [
    { icon: BadgeCheck, text: T('Usage rights included', 'Hak guna termasuk') },
    { icon: RefreshCw, text: T(`${PACKAGE_RANGE.minRevisions}-${PACKAGE_RANGE.maxRevisions} revision rounds`, `${PACKAGE_RANGE.minRevisions}-${PACKAGE_RANGE.maxRevisions} kali revision`) },
    { icon: FileText, text: T('Scripts written for you', 'Skrip kami tuliskan') },
  ];
  return (
    <Reveal className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
      {assurances.map(({ icon: Icon, text }) => (
        <span key={text} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/75">
          <Icon className="h-4 w-4 text-teal-300" />
          {text}
        </span>
      ))}
    </Reveal>
  );
}

// What the package price leaves out.
export function PriceExclusions() {
  const T = useT();
  return (
    <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 text-center text-sm leading-relaxed text-white/45">
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <span>
        {T(
          "Product cost, product shipping and transport charges aren't included.",
          'Kos produk, penghantaran produk & caj transport tidak termasuk.',
        )}
      </span>
    </p>
  );
}

// A word from the founder (adapted from the founder's foreword on the About page).
export function FounderNote() {
  const T = useT();
  return (
    <Reveal className="mx-auto mt-20 max-w-3xl text-center sm:mt-28">
      <Quote className="mx-auto h-9 w-9 text-teal-600/35" />
      <blockquote className="mt-6 text-[1.3rem] font-semibold leading-snug tracking-[-0.01em] text-slate-900 sm:text-[1.7rem]">
        {T(
          "“When we started BrandKraf, we didn't want to be just another agency. A video that only looks good isn't enough: it has to make people buy. That's why our own team writes, films and edits every video, with talent you approve first. Message us, and my team and I will take it from there.”",
          '“Bila kami mulakan BrandKraf, kami tak nak jadi sekadar satu lagi agensi. Video yang cantik je tak cukup, ia kena buat orang beli. Sebab tu team kami sendiri yang tulis skrip, shoot dan edit setiap video, dengan talent yang anda approve dulu. Mesej kami, saya dan team sedia bantu brand anda.”',
        )}
      </blockquote>
      <p className="mx-auto mt-7 font-bold text-slate-950">Muhammad Marzuk</p>
      <p className="mx-auto text-sm text-slate-500">{T('Founder & CEO, BrandKraf', 'Pengasas & CEO, BrandKraf')}</p>
    </Reveal>
  );
}
