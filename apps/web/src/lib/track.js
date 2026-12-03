import { trackAdLead } from './adPixels.js';

// Conversion tracking for contact clicks ("Enquire Now" and the footer's WhatsApp,
// phone and email links), so ads can be measured and optimised on them. GA4 (gtag) is
// loaded site-wide in index.html — mark `generate_lead` as a key event in GA4. The
// Meta, TikTok and Google Ads tags (src/lib/adPixels.js) get it too once their IDs
// are set. Tracking must never block or break the click itself.
export function trackEnquiry({ placement, pkg, lang, method = 'whatsapp', category } = {}) {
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
    if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', params);
    trackAdLead({ placement: params.placement, pkg: params.package, method });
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
