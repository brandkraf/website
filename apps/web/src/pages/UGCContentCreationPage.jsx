import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FeaturedClientWork from '@/components/FeaturedClientWork.jsx';
import ServiceHero from '@/components/ServiceHero.jsx';
import ServiceOverview from '@/components/ServiceOverview.jsx';
import BenefitsSection from '@/components/BenefitsSection.jsx';
import TimelineSection from '@/components/TimelineSection.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import ContactCTASection from '@/components/ContactCTASection.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import IndustryCard from '@/components/IndustryCard.jsx';
import {
  Video, Users, TrendingUp, Award,
  Coffee, Sprout, Factory, HardHat, Home,
  ShoppingBag, Truck, Plane, Car, Cpu,
  Clapperboard, Wifi, Landmark, Briefcase,
  GraduationCap, Stethoscope, Sparkles, Zap,
  Building2, HeartHandshake
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PACKAGE_RANGE, UGC_PACKAGES, joinList, shortName } from '@/data/ugcPackages.js';

function UGCContentCreationPage() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);

  // Offer facts come from the shared offer data (src/data/ugcPackages.js), so this page
  // matches the pricing page, the ads landing page and the sales kit.
  const [first, ...rest] = UGC_PACKAGES;
  const { minRevisions, maxRevisions } = PACKAGE_RANGE;

  const serviceData = {
    hero: {
      title: T('Video Content Creation', 'Penghasilan Video Content'),
      subtitle: T(
        'Professional video content that sells: talking head, product videos, testimonials, skits and more. We create authentic, high-performing videos that show your product in real-world situations.',
        'Video content profesional yang buat orang beli: talking head, video produk, testimoni, skit dan macam-macam lagi. Kami hasilkan video yang real dan berkesan, yang tunjuk produk anda digunakan dalam situasi sebenar.',
      ),
      image: "https://horizons-cdn.hostinger.com/6602f595-c4d7-40bf-a729-a377f9b27c39/3fc717dca84bbc8f0219eabead7cf00f.png",
      altText: "Professional videographer in studio with camera gimbal and professional lighting setup"
    },
    overview: {
      description: T(
        "People buy from brands they trust, and video builds that trust fastest. Our team plans, films and edits content in the styles that suit your brand: talking head, testimonials, product demos, skits and trend videos. Each video is made to convert: it speaks to your customers' problems and is cut to perform on every platform.",
        'Orang beli dari brand yang mereka percaya, dan video paling cepat bina kepercayaan tu. Team kami rancang, shoot dan edit content ikut gaya yang sesuai dengan brand anda: talking head, testimoni, demo produk, skit dan video trend. Setiap video dirancang untuk convert: ia kupas masalah pelanggan anda, dan di-edit supaya perform di setiap platform.',
      ),
      differentiators: [
        T('Authentic, relatable storytelling', 'Gaya bercerita yang real dan relatable'),
        T('Optimized for platform algorithms', 'Disesuaikan dengan algoritma setiap platform'),
        T(
          `${minRevisions}-${maxRevisions} revision rounds included (unlimited on Custom)`,
          `${minRevisions}-${maxRevisions} kali revision termasuk (tanpa had untuk pakej Custom)`,
        ),
      ]
    },
    benefits: [
      { icon: Video, title: T('Content That Converts', 'Lebih ramai yang beli'), description: T('Videos that feel real and relatable keep people watching, and the people who watch to the end are the ones who buy.', 'Video yang real dan relatable buat orang tengok sampai habis, dan yang tengok sampai habis itulah yang beli.') },
      { icon: Users, title: T('Audience Trust', 'Penonton lebih percaya'), description: T('Viewers trust peer recommendations more than brand messaging.', 'Orang lebih percaya cadangan orang biasa berbanding iklan daripada jenama.') },
      { icon: TrendingUp, title: T('Cost-Effective', 'Jimat kos'), description: T('Lower production costs than celebrity endorsements with better ROI.', 'Kos produksi lebih rendah berbanding endorsement selebriti, dengan ROI yang lebih baik.') },
      { icon: Award, title: T('Platform Optimized', 'Ikut gaya setiap platform'), description: T('Every video is tailored for TikTok, Instagram, YouTube, and Facebook algorithms.', 'Setiap video disesuaikan untuk algoritma TikTok, Instagram, YouTube dan Facebook.') }
    ],
    timeline: {
      phases: [
        { title: T('Brief & Strategy', 'Brief & strategi'), description: T('Understanding your product, target audience, and campaign goals.', 'Kami fahamkan produk, target audience dan matlamat kempen anda.') },
        { title: T('Script Development', 'Penulisan skrip'), description: T('Creating authentic scripts that highlight key benefits and pain points.', 'Kami tulis skrip yang real, yang tonjolkan kelebihan produk dan masalah yang ia selesaikan.') },
        { title: T('Production', 'Shooting'), description: T('Professional filming with high-quality equipment and lighting.', 'Penggambaran profesional dengan peralatan dan lighting yang berkualiti.') },
        { title: T('Editing & Delivery', 'Editing & penghantaran'), description: T("Fast-turnaround editing optimized for each platform's specifications.", 'Video di-edit ikut spesifikasi setiap platform, kemudian dihantar kepada anda.') }
      ]
    },
    faqs: [
      {
        question: T('What kind of videos do you make?', 'Video jenis apa yang BrandKraf buat?'),
        answer: T(
          "All kinds of content, not only talking head: product videos, testimonials, comedy skits, trend videos, behind the scenes and personal branding. Tell us about your brand and we'll suggest the styles that suit it.",
          'Macam-macam content, bukan talking head je: video produk, testimoni, comedy skit, video trend, behind the scene dan personal branding. Ceritakan pasal brand anda, kami cadangkan gaya video yang sesuai.',
        ),
      },
      {
        question: T('How many videos do I need?', 'Berapa banyak video yang saya perlukan?'),
        answer: T(
          `Our packages start at ${first.videos} videos (${shortName(first)}), enough to keep your page active and test a few hooks in your ads. ${joinList(rest.map((p) => `${shortName(p)} gives you ${p.videos}`), 'and')}, all at one-off prices, and a Custom package can go beyond that.`,
          `Pakej kami bermula dengan ${first.videos} video (${shortName(first)}), cukup untuk page anda sentiasa aktif dan test beberapa hook dalam ads. ${joinList(rest.map((p) => `${shortName(p)} bagi ${p.videos} video`), 'dan')}, semuanya harga sekali bayar, dan pakej Custom boleh lebih lagi.`,
        ),
      },
      {
        question: T('Can I request revisions?', 'Boleh minta revision?'),
        answer: T(
          `Yes. ${joinList(UGC_PACKAGES.map((p) => `${shortName(p)} includes ${p.revisions} round${p.revisions > 1 ? 's' : ''} of revisions`), 'and')}. Custom packages come with unlimited revisions.`,
          `Boleh. ${joinList(UGC_PACKAGES.map((p) => `Pakej ${shortName(p)} termasuk ${p.revisions} kali revision`), 'dan')}. Pakej Custom pula tanpa had.`,
        ),
      },
      { question: T('What platforms are the videos optimized for?', 'Video ni sesuai untuk platform apa?'), answer: T('We optimize for TikTok, Instagram Reels, YouTube Shorts, and Facebook. Each platform has different aspect ratios and pacing requirements.', 'TikTok, Instagram Reels, YouTube Shorts dan Facebook. Setiap platform ada saiz skrin dan rentak video yang berbeza, jadi kami edit ikut platform.') }
    ]
  };

  const industries = [
    { title: T('Food & Beverage', 'Makanan & Minuman'), slug: "food-beverage", icon: Coffee, description: T('Mouth-watering content that drives cravings and boosts local or e-commerce sales.', 'Video yang buat orang terliur — dan terus nak beli, di kedai atau online.') },
    { title: T('Agriculture', 'Pertanian'), slug: "agriculture-agribusiness", icon: Sprout, description: T('Authentic stories from the field to the table, highlighting sustainability and scale.', 'Cerita sebenar dari ladang ke meja makan — tonjolkan amalan mampan dan skala operasi anda.') },
    { title: T('Manufacturing', 'Pembuatan'), slug: "manufacturing-industrial", icon: Factory, description: T('Behind-the-scenes content that builds trust, transparency, and B2B leads.', 'Video di sebalik tabir yang bina kepercayaan dan bawa lebih banyak prospek B2B.') },
    { title: T('Construction', 'Pembinaan'), slug: "construction-engineering", icon: HardHat, description: T('Showcase projects, safety standards, and equipment in action.', 'Tunjuk projek, standard keselamatan dan jentera anda beraksi di tapak.') },
    { title: T('Real Estate', 'Hartanah'), slug: "real-estate-property", icon: Home, description: T('Property tours and lifestyle content that sells homes faster.', 'Video house tour dan gaya hidup yang bantu jual rumah lebih cepat.') },
    { title: T('Retail', 'Runcit'), slug: "retail-ecommerce", icon: ShoppingBag, description: T('Unboxings, hauls, and styling videos that drive direct conversions.', 'Video unboxing, haul dan styling yang terus bawa jualan.') },
    { title: T('Transportation', 'Pengangkutan'), slug: "transportation-logistics", icon: Truck, description: T('Reliable and engaging content for logistics, transit, and delivery fleets.', 'Video yang menarik untuk syarikat logistik, pengangkutan awam dan penghantaran.') },
    { title: T('Travel', 'Pelancongan'), slug: "travel-tourism-hospitality", icon: Plane, description: T('Inspiring destination content that drives bookings and wanderlust.', 'Video destinasi yang buat orang teringin bercuti — dan terus buat tempahan.') },
    { title: T('Automotive', 'Automotif'), slug: "automotive", icon: Car, description: T('Test drives, hidden features, and passionate owner stories.', 'Video test drive, ciri tersembunyi dan cerita pemilik kereta yang sebenar.') },
    { title: T('Technology', 'Teknologi'), slug: "technology-software", icon: Cpu, description: T('Tech reviews, app tutorials, and software feature highlights.', 'Review gajet, tutorial app dan demo ciri perisian.') },
    { title: T('Media', 'Media'), slug: "media-entertainment", icon: Clapperboard, description: T('Engaging promos, event coverage, and behind-the-scenes entertainment.', 'Video promo, liputan event dan suasana di sebalik tabir yang menghiburkan.') },
    { title: T('Telecommunications', 'Telekomunikasi'), slug: "telecommunications", icon: Wifi, description: T('Connecting people with relatable network stories and device showcases.', 'Cerita pengguna yang relatable tentang line, internet dan gajet terkini.') },
    { title: T('Finance', 'Kewangan'), slug: "finance-insurance", icon: Landmark, description: T('Trust-building educational content for banking, crypto, and fintech.', 'Video edukasi yang bina kepercayaan untuk perbankan, kripto dan fintech.') },
    { title: T('Professional Services', 'Perkhidmatan Profesional'), slug: "professional-services", icon: Briefcase, description: T('Expertise-driven content for B2B consulting, legal, and accounting.', 'Video yang tonjolkan kepakaran anda — untuk firma konsultansi, guaman dan perakaunan.') },
    { title: T('Education', 'Pendidikan'), slug: "education-training", icon: GraduationCap, description: T('Student testimonials, course previews, and campus life highlights.', 'Testimoni pelajar, preview kursus dan suasana kehidupan kampus.') },
    { title: T('Healthcare', 'Penjagaan Kesihatan'), slug: "healthcare-medical", icon: Stethoscope, description: T('Patient success stories and accessible medical professional insights.', 'Cerita pesakit dan tips daripada doktor yang senang difahami.') },
    { title: T('Beauty', 'Kecantikan'), slug: "beauty-personal-care", icon: Sparkles, description: T('Tutorials, skincare routines, and authentic transformative results.', 'Tutorial, rutin skincare dan hasil sebenar yang orang boleh nampak.') },
    { title: T('Energy', 'Tenaga'), slug: "energy-utilities", icon: Zap, description: T('Highlighting sustainability, renewables, and innovation in the energy sector.', 'Tonjolkan inovasi, tenaga boleh baharu dan usaha kemampanan syarikat anda.') },
    { title: T('Government', 'Kerajaan'), slug: "government-public-sector", icon: Building2, description: T('Public service announcements and effective community engagement.', 'Video hebahan awam yang sampai kepada rakyat dan rapatkan hubungan dengan komuniti.') },
    { title: T('Non-Profit', 'Bukan Untung'), slug: "non-profit-social", icon: HeartHandshake, description: T('Impactful, emotional storytelling that drives awareness and donations.', 'Cerita yang menyentuh hati — bina kesedaran dan galakkan orang menderma.') }
  ];

  return (
    <>
      <Helmet defer={false}>
        <title>{T('Video Content Creation - BrandKraf', 'Penghasilan Video Content - BrandKraf')}</title>
        <meta name="description" content={serviceData.hero.subtitle} />
      </Helmet>
      <Header />
      <main className="relative">
        <ServiceHero
          title={serviceData.hero.title}
          subtitle={serviceData.hero.subtitle}
          image={serviceData.hero.image}
          altText={serviceData.hero.altText}
        />
        <ServiceOverview {...serviceData.overview} />
        <BenefitsSection benefits={serviceData.benefits} />
        <TimelineSection phases={serviceData.timeline.phases} duration={serviceData.timeline.duration} />
        <FeaturedClientWork />

        {/* Niches / Industries Section */}
        <section className="py-24 bg-muted/30 relative">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
                {T('Video Content for Every Industry', 'Video content untuk setiap industri')}
              </h2>
              <p className="text-lg text-muted-foreground">
                {T(
                  'We tailor our content creation strategies to fit the unique language, audience, and algorithms of your specific niche. Explore our industry-specific solutions below.',
                  'Setiap niche ada bahasa, audience dan algoritma tersendiri — jadi strategi video kami pun ikut niche anda. Pilih industri anda di bawah.',
                )}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <IndustryCard
                  key={industry.slug}
                  {...industry}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <FAQSection faqs={serviceData.faqs} />
        <ContactCTASection />

        <div className="fixed bottom-6 right-6 z-50">
          <WhatsAppButton className="rounded-full shadow-2xl h-14 px-6 text-base" size="lg" />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default UGCContentCreationPage;
