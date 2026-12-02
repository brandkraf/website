// Office address — single source of truth. Imported by the footer, contact page,
// legal pages, directions card, the Cheras HQ schema (LocationPage) and the
// prerenderer. index.html carries a static copy in its JSON-LD because it cannot
// import JS — keep that block in sync whenever this changes.
//
// Coordinates are decoded from the official Waze link (geohash w283erujt, +/-2 m),
// not estimated; the Google Maps link resolves to the same address.
export const OFFICE = {
  streetAddress: '55A, Jalan Kencana 15, Taman Kencana',
  postalCode: '56100',
  locality: 'Kuala Lumpur',
  region: 'Wilayah Persekutuan Kuala Lumpur',
  country: 'MY',
  lat: 3.119709,
  lng: 101.750114,
  mapsUrl: 'https://maps.app.goo.gl/oebBJM1r4sUB7pnn6',
  wazeUrl: 'https://waze.com/ul/hw283erujt',
};

// Display forms, split the way the postal address is written.
export const OFFICE_LINE_1 = `${OFFICE.streetAddress},`;
export const OFFICE_LINE_2 = `${OFFICE.postalCode} ${OFFICE.locality}, ${OFFICE.region}`;
export const OFFICE_FULL = `${OFFICE.streetAddress}, ${OFFICE_LINE_2}`;

// schema.org PostalAddress + GeoCoordinates, shared by every JSON-LD emitter.
export const OFFICE_POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: OFFICE.streetAddress,
  addressLocality: OFFICE.locality,
  addressRegion: OFFICE.region,
  postalCode: OFFICE.postalCode,
  addressCountry: OFFICE.country,
};
export const OFFICE_GEO = { '@type': 'GeoCoordinates', latitude: OFFICE.lat, longitude: OFFICE.lng };

// Contact channels — single source for the footer, the WhatsApp enquiry form and the
// /ugc-landing-page ads page. (index.html's JSON-LD keeps a static copy of the phone, email and
// social links because it cannot import JS — keep it in sync.)
export const PHONE_TEL = '+60391343603';
export const PHONE_DISPLAY = '+60 3-9134 3603';
export const EMAIL = 'admin@brandkraf.com';

// The WhatsApp line every "WhatsApp Us" / "Enquire Now" button opens.
export const WHATSAPP_NUMBER = '601121017939';
export const WHATSAPP_DISPLAY = '+60 11-2101 7939';
export const whatsappUrl = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Social profiles, in display order. To add TikTok once the account is live, add
//   { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@yourhandle' },
// here (the footer and the ads page already know its icon) and to "sameAs" in index.html.
export const SOCIAL_LINKS = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/brandkrafdigitalmarketing' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/brandkraf' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/brandkraf' },
];
