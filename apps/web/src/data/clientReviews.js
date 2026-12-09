// Client reviews of BrandKraf, from the company profile: shown by the sales kit
// (src/components/sales-kit/TestimonialWall.jsx) and, those about video work plus the
// general ones, by the ads landing page (src/pages/UGCLandingPage.jsx). Real messages
// only: add one here when a client sends it, never write one.

// Client feedback from the company profile, as typed (one entry per message). `en` is
// our translation, shown on the English page. Client codes in the source are left out.
// (The sales kit's wall adds the four ads clients' messages, from adsCaseStudies.js.)
// `source`: 'whatsapp' (a chat screenshot in the profile, shown as a chat), 'google' (a
// Google review, shown with its stars) or 'feedback' (the profile's client feedback page,
// five stars, platform not stated). Google reviews are shown without the listing's name,
// rating or review count; `excerpt` marks a review the profile shows cut short.
export const PROFILE_TESTIMONIALS = [
  {
    name: 'En Razi Bakar',
    source: 'whatsapp',
    about: { en: 'Video shoot', ms: 'Shooting video' },
    ms: [
      'Semua berjalan lancar tadi. Staff awak semua bagi kerja sama yang baik. Sangat mudah bekerja dengan staff awak.',
      'Talent pun berpengalaman.',
      'Pada saya, sangat sangat puas hati.',
      'Harga pun berbaloi sangat.',
      'Insyaallah. Pasti akan repeat.',
    ],
    en: [
      'Everything went smoothly today. Your staff were all very cooperative. Very easy to work with your team.',
      'The talent was experienced too.',
      'For me, very, very satisfied.',
      'The price is really worth it too.',
      "Insyaallah. We'll definitely come back.",
    ],
  },
  {
    name: 'Datin Chiew',
    source: 'whatsapp',
    about: { en: 'Video production', ms: 'Produksi video' },
    ms: ['Video cantik. You punya staff sangat laju ah buat kerja.', 'Wow. really like it'],
    en: ['Beautiful video. Your staff work really fast.', 'Wow. really like it'],
  },
  {
    name: 'Norliana Ali',
    source: 'google',
    stars: 5,
    excerpt: true,
    ms: [
      'Trusted servis studio.. 1st skli harga murah, layanan bagus, ingat payah nk buat lagu bisnes.. sbb bz, mmng xsempat nk provide bahan2 utk lirik... owner studio mintak lokasi,jenis bisnes.. n kita bgla skit trademark tntang bisnes utk add',
    ],
    en: [
      "A studio you can trust. First, the price is affordable and the service is good. I thought making a song for my business would be hard, since I'm busy and really had no time to provide material for the lyrics... the studio owner asked for our location and type of business, and we gave a few trademark details about the business to add",
    ],
  },
  {
    name: 'Roket Haus',
    source: 'google',
    stars: 5,
    ms: ['Terbaekk servis pon paduu!!!'],
    en: ['The best! And the service is solid too!!!'],
  },
  {
    name: 'Pn. Adiba',
    source: 'feedback',
    stars: 5,
    about: null,
    ms: ['Alhamdulillah saya sangat berpuas hati. Harap dapat bekerjasama lagi.'],
    en: ['Alhamdulillah, I am very satisfied. I hope we can work together again.'],
  },
  {
    name: 'En. Daud',
    source: 'feedback',
    stars: 5,
    about: { en: 'Custom jingle', ms: 'Jingle khas' },
    ms: ['Lagu yang bagi kali ni tersangat sedap. 100 bintang saya bagi.'],
    en: ['The song you made this time is really great. I give it 100 stars.'],
  },
  {
    name: 'En. Salam',
    source: 'feedback',
    stars: 5,
    about: { en: 'Custom jingle', ms: 'Jingle khas' },
    ms: ['Alhamdulillah saya sangat berpuas hati dengan hasil lagu tuan. Cepat dan padu. Terima kasih banyak ye.'],
    en: ['Alhamdulillah, I am very satisfied with your song. Fast and solid. Thank you so much.'],
  },
];
