import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BreadcrumbNav from '@/components/BreadcrumbNav.jsx';
import PricingTierCard from '@/components/PricingTierCard.jsx';
import { Button } from '@/components/ui/button.jsx';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { UGC_PACKAGES, UGC_CUSTOM, packageFeatures, formatRM, formatNumber } from '@/data/ugcPackages.js';
import { isPromoActive } from '@/data/promo.js';

export default function UGCContentCreationPricingPage() {
  const { lang, lp } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const promo = isPromoActive();

  // Tiers come from the shared offer data (src/data/ugcPackages.js), so this page can
  // never disagree with the service page, the ads landing page or the sales kit. The
  // prices are one-off; a "was" price and savings only show for a package with an
  // `originalPrice` while a real promotion runs.
  const TIERS = [
    ...UGC_PACKAGES.map((pkg) => {
      const saved = pkg.originalPrice ? formatNumber(pkg.originalPrice - pkg.price) : null;
      return {
        name: pkg.name[lang] || pkg.name.en,
        originalPrice: pkg.originalPrice ? formatRM(pkg.originalPrice) : undefined,
        discountPrice: formatRM(pkg.price),
        numericPrice: pkg.price,
        period: T('one-off', 'sekali bayar'),
        popularLabel: T('Best Choice', 'Pilihan Terbaik'),
        savings: saved ? T(`Save RM${saved}`, `Jimat RM${saved}`) : undefined,
        showTimer: Boolean(pkg.originalPrice),
        description: pkg.tagline[lang] || pkg.tagline.en,
        features: packageFeatures(pkg, lang),
        isPopular: pkg.popular,
        isCustom: false,
        ctaText: T('Ask a Question', 'Tanya Soalan'),
      };
    }),
    {
      name: UGC_CUSTOM.name[lang] || UGC_CUSTOM.name.en,
      price: 'Custom',
      description: UGC_CUSTOM.tagline[lang] || UGC_CUSTOM.tagline.en,
      features: UGC_CUSTOM.features[lang] || UGC_CUSTOM.features.en,
      isPopular: false,
      isCustom: true,
      ctaText: T('Contact Sales Team', 'Hubungi Team Jualan'),
    },
  ];

  const FAQS = [
    {
      q: T('Do I get to choose the creators?', 'Boleh saya pilih creator?'),
      a: T(
        'Yes, we provide a roster of vetted creators that match your brand demographic for you to approve before shooting begins.',
        'Boleh. Kami bagi senarai creator yang dah disaring dan sesuai dengan demografi brand anda — anda approve dulu sebelum shooting bermula.',
      ),
    },
    {
      q: T('Do I need to send free products?', 'Perlu hantar produk percuma ke?'),
      a: T(
        'Yes, you will need to provide the product to the creators. The cost of the product and shipping is not included in the package price.',
        'Ya, anda perlu sediakan produk untuk creator. Kos produk dan penghantaran tidak termasuk dalam harga pakej.',
      ),
    },
    {
      q: T('Is transport charge included?', 'Caj transport termasuk ke?'),
      a: T('No, transport charge is not included.', 'Tidak, caj transport tidak termasuk.'),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet defer={false}>
        <title>{T('Video Content Pricing | BrandKraf', 'Harga Pakej Video Content | BrandKraf')}</title>
        <meta name="description" content={T('Clear one-off pricing for video content: 15 videos for RM1,799, 30 for RM2,499 or 90 for RM6,999, with scripts, creators and editing included.', 'Harga sekali bayar yang jelas untuk video content: 15 video RM1,799, 30 video RM2,499 atau 90 video RM6,999, termasuk skrip, creator dan editing.')} />
      </Helmet>

      <Header />

      <main className="flex-grow pt-32 pb-24">
        <div className="container-custom">
          <BreadcrumbNav currentService={T('Video Content Creation', 'Penghasilan Video Content')} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mb-16"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wide mb-6">
              {promo ? T('Limited Time Offer', 'Tawaran Masa Terhad') : T('One-off packages', 'Pakej sekali bayar')}
            </div>
            <h1 className="mb-6">{T('Video Content Pricing', 'Harga Pakej Video Content')}</h1>
            <p className="text-xl text-muted-foreground">
              {T(
                'Videos that stop the scroll and sell: talking head and many other styles. We handle the creators, scripts, shooting and editing.',
                'Video yang buat orang berhenti scroll, dan beli: talking head dan macam-macam gaya lain. Kami uruskan semuanya: cari creator, tulis skrip, shooting dan editing.',
              )}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-24">
            {TIERS.map((tier, idx) => (
              <PricingTierCard
                key={idx}
                {...tier}
                delay={idx * 0.1}
                serviceCategory="Video Content Creation"
              />
            ))}
          </div>

          <div className="max-w-3xl mx-auto mb-24">
            <h2 className="text-center mb-12">{T('Frequently Asked Questions', 'Soalan Lazim')}</h2>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger className="text-left font-semibold text-lg">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to={lp('/pricing')}><ArrowLeft className="mr-2 w-4 h-4" /> {T('Back to All Services', 'Kembali ke Semua Perkhidmatan')}</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
