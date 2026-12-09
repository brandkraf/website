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
import { enquiryMessage } from '@/data/ugcLanding.js';
import { trackEnquiry } from '@/lib/track.js';
import { GLOW, Glow } from './primitives.jsx';
import { priorityNote, usePriority } from './priority.jsx';

// Compact footer for the ads landing page: who we are, how to reach us, legal links.
// No site navigation on purpose. Its WhatsApp, phone and email taps are tracked too
// (trackEnquiry, placement "footer"), as taps, not leads.
export default function LandingFooter() {
  const { lang, t, lp } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const priority = usePriority();
  const socials = SOCIAL_LINKS.map((s) => ({ ...s, Icon: SOCIAL_ICONS[s.id] })).filter((s) => s.Icon);
  const row = 'flex items-start gap-3 text-sm text-white/60';
  const icon = 'mt-0.5 h-4 w-4 shrink-0 text-teal-300/80';

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#05050a] pb-32 pt-16 md:pb-14">
      <Glow className="-left-32 -top-32" w={320} blur={64} rgb={GLOW.teal} alpha={0.1} />
      <Glow className="-bottom-32 right-0" w={320} blur={64} rgb={GLOW.purple} alpha={0.1} />

      <div className="container-custom relative grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <img src="/brandkraf-wordmark-light.webp" alt="BrandKraf" width="488" height="96" className="h-8 w-auto" loading="lazy" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
            {T(
              'BrandKraf is an SSM-registered digital marketing agency in Cheras, Kuala Lumpur, making video, TikTok and social media content for Malaysian brands.',
              'BrandKraf ialah agensi pemasaran digital berdaftar SSM di Cheras, Kuala Lumpur, yang hasilkan video content, TikTok dan media sosial untuk brand Malaysia.',
            )}
          </p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">{t('footer.contactInfo')}</p>
          <ul className="space-y-3.5">
            <li className={row}>
              <MapPin className={icon} />
              <span className="leading-snug">{OFFICE_LINE_1}<br />{OFFICE_LINE_2}</span>
            </li>
            <li className={row}>
              <WhatsAppIcon className={icon} />
              <a
                href={whatsappUrl(enquiryMessage(lang) + priorityNote(lang, priority))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => trackEnquiry({ placement: 'footer', lang, event })}
                className="transition-colors hover:text-white"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li className={row}>
              <Phone className={icon} />
              <a
                href={`tel:${PHONE_TEL}`}
                onClick={() => trackEnquiry({ placement: 'footer', method: 'phone', lang })}
                className="transition-colors hover:text-white"
              >
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className={row}>
              <Mail className={icon} />
              <a
                href={`mailto:${EMAIL}`}
                onClick={() => trackEnquiry({ placement: 'footer', method: 'email', lang })}
                className="transition-colors hover:text-white"
              >
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">{t('footer.businessHours')}</p>
          <ul className="space-y-2.5 text-sm text-white/60">
            <li className="flex items-start gap-3"><Clock className={icon} />{t('footer.monFri')}</li>
            <li className="pl-7">{t('footer.sat')}</li>
            <li className="pl-7">{t('footer.sun')}</li>
          </ul>
        </div>
      </div>

      <p className="container-custom relative mt-14 text-xs leading-relaxed text-white/35">
        {T(
          'We use cookies and ad measurement tools from Google, Meta and Microsoft Clarity to measure our ads and improve this page. ',
          'Kami guna cookies dan alat pengukuran iklan dari Google, Meta dan Microsoft Clarity untuk ukur iklan kami dan baiki laman ini. ',
        )}
        <Link to={`${lp('/privacy-policy')}#cookies`} className="underline underline-offset-2 transition-colors hover:text-white">
          {T('Details', 'Butiran')}
        </Link>
      </p>

      <div className="container-custom relative mt-5 flex flex-col gap-3 border-t border-white/[0.06] pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} BrandKraf. {t('footer.rights')}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to={lp('/privacy-policy')} className="transition-colors hover:text-white">{t('footer.privacy')}</Link>
          <Link to={lp('/terms-and-conditions')} className="transition-colors hover:text-white">{t('footer.terms')}</Link>
          <Link to={lp('/refund-policy')} className="transition-colors hover:text-white">{t('footer.refund')}</Link>
        </div>
      </div>
    </footer>
  );
}
