import { trackWhatsAppClick } from './adTracking.js';
import { matchAdLanding } from '../data/adLandingPages.js';

// Contact clicks ("Enquire Now" and the footer's WhatsApp, phone and email links). A
// click is not a lead: the visitor may open WhatsApp and never send the message, so
// none of these is recorded as one. Leads are counted only once a real enquiry is
// confirmed (the admin's Ad enquiries page, or a submitted form).
//   - the ads landing page: WhatsApp taps go to src/lib/adTracking.js (Meta
//     WhatsAppClick, GA4 whatsapp_click, the enquiry log and its reference);
//   - the sales kit: its own GA4 event (`leadEvent`), as its clicks often happen in
//     client meetings;
//   - anywhere else: GA4 whatsapp_click, or contact_click for phone and email.
// Pass the click `event` so the WhatsApp message can carry the enquiry reference.
// Tracking must never block or break the click itself.
export function trackEnquiry({ placement, pkg, lang, method = 'whatsapp', category, event } = {}) {
  try {
    if (typeof window === 'undefined') return;
    const params = {
      method,
      placement: placement || 'unknown',
      package: pkg || 'general',
      language: lang || 'en',
      page_path: window.location.pathname,
    };
    if (category) params.video_category = category;
    const page = matchAdLanding(window.location.pathname);
    const gtag = typeof window.gtag === 'function' ? window.gtag : null;
    if (page && page.page.leadEvent) {
      if (gtag) gtag('event', page.page.leadEvent, params);
      return;
    }
    if (method === 'whatsapp' && page && page.page.ads) {
      trackWhatsAppClick({ placement: params.placement, pkg: params.package, lang: params.language, category, anchor: event && event.currentTarget });
      return;
    }
    if (gtag) gtag('event', method === 'whatsapp' ? 'whatsapp_click' : 'contact_click', params);
  } catch {
    // ignore — analytics must not get in the way of the enquiry
  }
}

// Any other GA4 event (e.g. a portfolio video being played). Never throws.
export function trackEvent(name, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', name, { page_path: window.location.pathname, ...params });
    }
  } catch {
    // ignore
  }
}
