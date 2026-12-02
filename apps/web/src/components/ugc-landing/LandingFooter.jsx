import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon, SOCIAL_ICONS } from '@/components/BrandIcons.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import {
  EMAIL,
  OFFICE_LINE_1,
  OFFICE_LINE_2,
  PHONE_DISPLAY,
  PHONE_TEL,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from '@/data/office.js';

// Compact footer for the ads landing page: who we are, how to reach us, legal links.
// No site navigation on purpose.
export default function LandingFooter() {
  const { lang, t, lp } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const socials = SOCIAL_LINKS.map((s) => ({ ...s, Icon: SOCIAL_ICONS[s.id] })).filter((s) => s.Icon);

  return (
    <footer className="relative overflow-hidden bg-slate-950 pb-28 pt-14 text-slate-400 md:pb-12">
      <div className="absolute inset-x-0 top-0 h-1 gradient-animated" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brandkraf-teal/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-brandkraf-purple/10 blur-3xl" />

      <div className="container-custom relative grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <span className="inline-block rounded-xl bg-white px-4 py-3">
            <img src="/brandkraf-wordmark.webp" alt="BrandKraf" width="488" height="96" className="h-7 w-auto" loading="lazy" />
          </span>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {T(
              'BrandKraf is an SSM-registered digital marketing agency in Cheras, Kuala Lumpur — UGC, TikTok, ads and social media for Malaysian brands.',
              'BrandKraf ialah agensi pemasaran digital berdaftar SSM di Cheras, Kuala Lumpur — UGC, TikTok, ads dan media sosial untuk brand Malaysia.',
            )}
          </p>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-2.5">
              {socials.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-300 ring-1 ring-white/10 transition-all hover:bg-gradient-to-br hover:from-brandkraf-teal hover:to-brandkraf-purple hover:text-white hover:ring-transparent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{t('footer.contactInfo')}</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brandkraf-teal" />
              <span className="leading-snug">{OFFICE_LINE_1}<br />{OFFICE_LINE_2}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-brandkraf-teal" />
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">{WHATSAPP_DISPLAY}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-brandkraf-teal" />
              <a href={`tel:${PHONE_TEL}`} className="transition-colors hover:text-white">{PHONE_DISPLAY}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-brandkraf-teal" />
              <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-white">{EMAIL}</a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{t('footer.businessHours')}</p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brandkraf-teal" />{t('footer.monFri')}</li>
            <li className="pl-[1.6rem]">{t('footer.sat')}</li>
            <li className="pl-[1.6rem]">{t('footer.sun')}</li>
          </ul>
        </div>
      </div>

      <div className="container-custom relative mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} BrandKraf. {t('footer.rights')}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to={lp('/privacy-policy')} className="transition-colors hover:text-white">{t('footer.privacy')}</Link>
          <Link to={lp('/terms-and-conditions')} className="transition-colors hover:text-white">{t('footer.terms')}</Link>
          <Link to={lp('/refund-policy')} className="transition-colors hover:text-white">{t('footer.refund')}</Link>
        </div>
      </div>
    </footer>
  );
}
