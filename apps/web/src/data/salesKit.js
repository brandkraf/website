// Content for the sales kit: the sales team's presentation, opened from a link in client
// meetings. www.brandkraf.com/sales-kit is the BM version, /en/sales-kit the English one
// (src/pages/SalesKitPage.jsx; noindexed and out of the sitemap via
// src/data/adLandingPages.js).
//
// Real facts only. Company details come from the BrandKraf company profile (PDF) and
// src/data/office.js; ads results from src/data/adsCaseStudies.js (the clients' Meta Ads
// Manager reports); quotes are the clients' own words, as typed. Plain data with relative
// imports, so tools/landing-posters.js can read the videos from Node.

// From the company profile.
export const COMPANY = {
  registration: 'JR0165290-W',
  intro: {
    en: "BrandKraf is a full-service creative and digital marketing agency in Kuala Lumpur. We take brands from strategy to execution: content people stop to watch, ads that bring in customers, and websites and branding that build trust. All of it is done by our own in-house team.",
    ms: 'BrandKraf ialah agensi kreatif dan pemasaran digital servis penuh di Kuala Lumpur. Kami bawa brand dari strategi sampai pelaksanaan: content yang orang berhenti untuk tengok, iklan yang bawa pelanggan, serta website dan branding yang bina kepercayaan. Semuanya dibuat oleh team in-house kami sendiri.',
  },
  vision: {
    en: 'To be trailblazers in digital marketing, where creativity and technology meet to turn the ordinary into extraordinary brand stories.',
    ms: 'Menjadi peneraju dalam pemasaran digital, di mana kreativiti dan teknologi bergabung untuk mengubah yang biasa menjadi kisah brand yang luar biasa.',
  },
  mission: {
    en: 'To create exceptional digital experiences that help brands reach their full potential, with fresh strategies and the courage to do things differently.',
    ms: 'Mencipta pengalaman digital yang luar biasa untuk bantu brand capai potensi penuh, dengan strategi segar dan berani buat kelainan.',
  },
};

// What BrandKraf does: the services on the website, each linking to its page there
// (opened in a new tab, so the presentation stays where it is). `icon` is a key the
// page maps to an icon.
export const SERVICES = [
  {
    id: 'ugc',
    icon: 'video',
    href: '/portfolio/ugc-content-creation',
    title: { en: 'UGC & video content', ms: 'Video UGC & content' },
    desc: {
      en: 'TikTok and Reels videos with real creators. Scripts, filming and editing are done for you.',
      ms: 'Video TikTok & Reels dengan creator sebenar. Skrip, shooting dan editing kami siapkan.',
    },
  },
  {
    id: 'social',
    icon: 'share',
    href: '/portfolio/social-media-management',
    title: { en: 'Social media management', ms: 'Pengurusan media sosial' },
    desc: {
      en: 'Content plans, posting and community management that keep your pages active and growing.',
      ms: 'Pelan content, posting dan urus komuniti supaya page anda sentiasa aktif dan berkembang.',
    },
  },
  {
    id: 'ads',
    icon: 'target',
    href: '/portfolio/paid-advertising',
    title: { en: 'Paid ads: Meta, TikTok & Google', ms: 'Iklan berbayar: Meta, TikTok & Google' },
    desc: {
      en: 'Campaigns built to bring in leads and sales, tracked down to the cost of each result.',
      ms: 'Kempen untuk dapatkan leads dan jualan, dipantau sampai kos setiap hasil.',
    },
  },
  {
    id: 'tiktok-live',
    icon: 'live',
    href: '/portfolio/tiktok-live-service',
    title: { en: 'TikTok Live', ms: 'TikTok Live' },
    desc: {
      en: 'Planning, scripts, hosting and moderation for live sessions that sell.',
      ms: 'Perancangan, skrip, host dan moderator untuk sesi live yang menjual.',
    },
  },
  {
    id: 'koc-kol',
    icon: 'users',
    href: '/portfolio/koc-kol-service',
    title: { en: 'KOC / KOL', ms: 'KOC / KOL' },
    desc: {
      en: 'We match you with the right influencers and run the campaign with them.',
      ms: 'Kami padankan influencer yang sesuai dan jalankan kempen bersama mereka.',
    },
  },
  {
    id: 'website',
    icon: 'globe',
    href: '/portfolio/website-development',
    title: { en: 'Website development', ms: 'Pembangunan website' },
    desc: {
      en: 'Fast, mobile-friendly websites built to turn visitors into enquiries.',
      ms: 'Website laju dan mesra telefon, dibina untuk tukar pelawat jadi pertanyaan.',
    },
  },
  {
    id: 'branding',
    icon: 'palette',
    href: '/portfolio/branding-creative',
    title: { en: 'Branding & creative', ms: 'Branding & kreatif' },
    desc: {
      en: 'Logo, brand identity, posters and design that make your brand look the part.',
      ms: 'Logo, identiti brand, poster dan design yang buat brand anda nampak profesional.',
    },
  },
  {
    id: 'seo',
    icon: 'search',
    href: '/portfolio/seo-services',
    title: { en: 'SEO', ms: 'SEO' },
    desc: {
      en: 'Get found on Google by customers searching for what you sell.',
      ms: 'Muncul di Google bila pelanggan cari apa yang anda jual.',
    },
  },
  {
    id: 'ai',
    icon: 'sparkles',
    href: '/portfolio/ai-driven-marketing',
    title: { en: 'AI-driven marketing', ms: 'Pemasaran berasaskan AI' },
    desc: {
      en: 'Analytics and automation that put your budget where it works.',
      ms: 'Analitik dan automasi supaya bajet anda dibelanjakan di tempat yang berkesan.',
    },
  },
  {
    id: 'chatbot',
    icon: 'bot',
    href: '/portfolio/chatbot-development',
    title: { en: 'Chatbot development', ms: 'Pembangunan chatbot' },
    desc: {
      en: 'Chatbots that answer customers and collect leads, even after office hours.',
      ms: 'Chatbot yang jawab pelanggan dan kumpul leads, walaupun selepas waktu pejabat.',
    },
  },
];

// Also in the company profile, without a page on the website.
export const MORE_SERVICES = [
  { id: 'photo-video', icon: 'camera', title: { en: 'Photography & videography', ms: 'Fotografi & videografi' } },
  { id: 'podcast', icon: 'mic', title: { en: 'Podcast production', ms: 'Produksi podcast' } },
  { id: 'jingle', icon: 'music', title: { en: 'Custom jingles', ms: 'Jingle khas brand' } },
  { id: 'voice-over', icon: 'voice', title: { en: 'Voice-over: talent & AI', ms: 'Voice-over: talent & AI' } },
];

// The four Meta Ads case studies (src/data/adsCaseStudies.js), told for the presentation:
// what happened, in the clients' own reports. `quote` is an excerpt of the client's
// WhatsApp message (… marks the cut); `quoteEn` our translation of it.
export const CASE_NOTES = {
  'nachi-toddy': {
    outcome: { en: 'Monthly sales up from RM10-12k to RM20k+', ms: 'Jualan bulanan naik dari RM10-12k ke RM20k+' },
    next: { en: 'Asked to raise the marketing budget for the next month', ms: 'Minta naikkan bajet marketing untuk bulan seterusnya' },
    quote: 'FYI my average sales dlm rm10-12k, last month was rm18k+, this month rm20k+…',
    quoteEn: 'Our average sales used to be RM10-12k. Last month was RM18k+, and this month RM20k+…',
  },
  'bne-aircond': {
    outcome: { en: 'Lots of enquiries, and many closed as jobs', ms: 'Banyak pertanyaan, dan ramai yang jadi tempahan' },
    next: { en: 'Customers kept messaging after the campaigns ended', ms: 'Pelanggan masih WhatsApp walaupun kempen dah tamat' },
    quote: 'Terima kasih team brandkraf..admin kata mmg ramai dan yg deal pun ramai.',
    quoteEn: 'Thank you, BrandKraf team. Our admin says there are a lot of enquiries, and a lot of them are closing.',
  },
  amyra: {
    outcome: { en: 'Highest monthly sales so far', ms: 'Jualan bulanan tertinggi setakat ini' },
    next: { en: 'Moved on to company dinner bookings', ms: 'Seterusnya fokus pada tempahan majlis makan malam syarikat' },
    quote: 'alhamdulillah last month sales tertinggi',
    quoteEn: 'Alhamdulillah, last month our sales were the highest.',
  },
  bestskill: {
    outcome: { en: 'Student intake went up after the welding course campaign', ms: 'Pengambilan pelajar naik selepas kempen kursus kimpalan' },
    next: { en: 'Next: the electrical course, with a bigger ad budget', ms: 'Seterusnya: kursus elektrik, dengan bajet iklan lebih besar' },
    quote: 'I sangat happy bos. Sebab Campaign bulan lepas welding, intake student i increase…',
    quoteEn: "I'm very happy, boss. Last month's welding campaign increased our student intake…",
  },
};

// Content we made for clients, with videos to play (Bunny Stream; four each). `kind` is
// what the videos are, as seen in them.
export const CLIENT_SPOTLIGHTS = [
  {
    id: 'es-laser-aesthetic',
    client: 'ES Laser & Aesthetic',
    industry: { en: 'Aesthetic clinic', ms: 'Klinik estetik' },
    kind: { en: 'Treatment and clinic videos', ms: 'Video rawatan & klinik' },
    videos: [
      '1041be33-ed20-484d-8d5a-160a03d944ff', // ES Laser & Aesthetic (2)
      'bb29b6f1-1678-48b1-a944-e3ec0143b02c', // ES Laser & Aesthetic (7)
      '42541e11-58c3-48fe-93b9-851aab97931d', // ES Laser & Aesthetic (12)
      'c014085e-61bf-4611-ba58-4ec555724e6b', // ES Laser & Aesthetic (6)
    ],
  },
  {
    id: 'izzah-medispa',
    client: 'Izzah MediSpa',
    industry: { en: 'Medi-spa', ms: 'Medi-spa' },
    kind: { en: 'Treatment videos', ms: 'Video rawatan' },
    videos: [
      '8cdc6570-0b20-459a-a656-ae357ac0eb76', // Izzah MediSpa (1)
      '98d2fae3-92b5-4171-89a5-0ded17581675', // Izzah MediSpa (3)
      '2b8c391b-30f2-4d20-9b2d-cf94ec3be27e', // Izzah MediSpa (8)
      '4a2b06e2-ae7b-4381-866d-5462326fb742', // Izzah MediSpa (12)
    ],
  },
  {
    id: 'ghania-skincare',
    client: 'Ghania Skincare',
    industry: { en: 'Skincare', ms: 'Penjagaan kulit' },
    kind: { en: 'Product videos with talent', ms: 'Video produk dengan talent' },
    videos: [
      'dfff9970-38e5-4af8-8498-768a9d1412b3', // Ghania Skincare (1)
      '6c8e957e-2721-438a-971f-db98fe421a4f', // Ghania Skincare (4)
      'ef1a4b17-671b-43b3-9805-50a0faaa865f', // Ghania Skincare (8)
      '9283cfaf-ee4d-424c-9849-fd17e51c2801', // Ghania Skincare (10)
    ],
  },
  {
    id: 'iq-lighting',
    client: 'IQ Lighting',
    industry: { en: 'Lighting', ms: 'Lampu & pencahayaan' },
    kind: { en: 'Showroom and product videos', ms: 'Video showroom & produk' },
    videos: [
      '651af140-c4cb-4ac3-976c-b696119b6a8f', // IQ Lighting (11)
      '6845bf60-07db-4e77-ba97-ba541c82f8e4', // IQ Lighting (9)
      '2a4190a4-8c2a-4dc7-9955-71b543555b1a', // IQ Lighting (6)
      'd6a57ea0-4414-43b7-8d2d-c34e2a1e4239', // IQ Lighting (1)
    ],
  },
  {
    id: 'goren-goren',
    client: 'Goren Goren',
    industry: null,
    kind: { en: 'Comedy skits', ms: 'Skit komedi' },
    videos: [
      'fcf18920-bdc9-475f-a27b-c01ff8296d08', // Goren Goren (1)
      'eeca6731-af0f-47d1-916f-cce625e97a2e', // Goren Goren (3)
      'b56d4378-f520-44c3-8adc-93f945d8d1bd', // Goren Goren (6)
      '9878ccaf-4428-4f63-9639-5e1cf9e93390', // Goren Goren (10)
    ],
  },
  {
    id: 'nachi-toddy',
    client: 'Nachi Toddy',
    industry: { en: 'F&B', ms: 'F&B' },
    kind: { en: 'Product story videos', ms: 'Video cerita produk' },
    videos: [
      '1266598b-e93b-40da-9aed-ceec48abb3be', // Nachi Toddy (3)
      '61c89cd4-e42d-4f6b-94f2-2818471dd80c', // Nachi Toddy (9)
      '2871ac03-a062-47ea-8ac2-a770e5314b6b', // Nachi Toddy (8)
      '75f378db-a3b7-4dcd-a1d2-8d6251a61e35', // Nachi Toddy (1)
    ],
  },
];

// Client feedback from the company profile, as typed (one entry per message). `en` is
// our translation, shown on the English page. Client codes in the source are left out.
// The four ads clients' messages come from CASE_NOTES / adsCaseStudies.js.
export const PROFILE_TESTIMONIALS = [
  {
    name: 'En Razi Bakar',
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
    about: { en: 'Video production', ms: 'Produksi video' },
    ms: ['Video cantik. You punya staff sangat laju ah buat kerja.', 'Wow. really like it'],
    en: ['Beautiful video. Your staff work really fast.', 'Wow. really like it'],
  },
  {
    name: 'Pn. Adiba',
    about: null,
    ms: ['Alhamdulillah saya sangat berpuas hati. Harap dapat bekerjasama lagi.'],
    en: ['Alhamdulillah, I am very satisfied. I hope we can work together again.'],
  },
  {
    name: 'En. Daud',
    about: { en: 'Custom jingle', ms: 'Jingle khas' },
    ms: ['Lagu yang bagi kali ni tersangat sedap. 100 bintang saya bagi.'],
    en: ['The song you made this time is really great. I give it 100 stars.'],
  },
  {
    name: 'En. Salam',
    about: { en: 'Custom jingle', ms: 'Jingle khas' },
    ms: ['Alhamdulillah saya sangat berpuas hati dengan hasil lagu tuan. Cepat dan padu. Terima kasih banyak ye.'],
    en: ['Alhamdulillah, I am very satisfied with your song. Fast and solid. Thank you so much.'],
  },
];

// More of our work on the website (opened in a new tab).
export const PORTFOLIO_LINKS = [
  {
    id: 'ugc-videos',
    icon: 'video',
    href: '/portfolio/ugc-videos',
    title: { en: 'Client video library', ms: 'Koleksi video client' },
    desc: { en: 'Hundreds of videos we made, brand by brand', ms: 'Ratusan video yang kami hasilkan, ikut brand' },
  },
  {
    id: 'paid-ads',
    icon: 'target',
    href: '/portfolio/paid-advertising',
    title: { en: 'Ads case studies', ms: 'Kajian kes iklan' },
    desc: { en: 'Full Meta Ads results and client feedback', ms: 'Hasil penuh Meta Ads dan maklum balas client' },
  },
  {
    id: 'tiktok',
    icon: 'live',
    href: '/portfolio/tiktok-campaigns',
    title: { en: 'TikTok campaigns', ms: 'Kempen TikTok' },
    desc: { en: 'Our TikTok work for brands', ms: 'Hasil kerja TikTok kami untuk brand' },
  },
  {
    id: 'ad-creatives',
    icon: 'image',
    href: '/portfolio/ad-creatives',
    title: { en: 'Ad creatives', ms: 'Kreatif iklan' },
    desc: { en: 'Designs and visuals made for ads', ms: 'Design dan visual untuk iklan' },
  },
  {
    id: 'branding',
    icon: 'palette',
    href: '/portfolio/branding-creative-portfolio',
    title: { en: 'Branding & design', ms: 'Branding & design' },
    desc: { en: 'Logos, identities and brand design', ms: 'Logo, identiti dan design brand' },
  },
  {
    id: 'pricing',
    icon: 'tag',
    href: '/pricing',
    title: { en: 'Pricing for every service', ms: 'Harga setiap servis' },
    desc: { en: 'Packages and prices, all in one place', ms: 'Pakej dan harga, semua di satu tempat' },
  },
];

// WhatsApp message from the sales kit's general buttons and its QR code: the client
// writing to us after the presentation.
// The WhatsApp message behind the closing slide's button and QR code. For a
// presentation prepared for a client (src/lib/salesKitPrep.js) it names their brand,
// the presenter and the recommended package, so the lead arrives already tagged. Kept
// short: every character makes the QR code denser.
export function salesKitMessage(lang, { client, rep, pkgName } = {}) {
  if (lang === 'ms') {
    return [
      'Hi BrandKraf!',
      client ? `Saya dari ${client}.` : '',
      `Dah tengok presentation BrandKraf${rep ? ` dengan ${rep}` : ''}, nak bincang pasal ${pkgName || 'brand saya'}.`,
    ]
      .filter(Boolean)
      .join(' ');
  }
  return [
    'Hi BrandKraf!',
    client ? `I'm from ${client}.` : '',
    `I've seen the BrandKraf presentation${rep ? ` with ${rep}` : ''} and I'd like to talk about ${pkgName ? `the ${pkgName}` : 'my brand'}.`,
  ]
    .filter(Boolean)
    .join(' ');
}

// The slides, in presentation order: each is a <section> with this id in
// src/pages/SalesKitPage.jsx, and src/data/salesKitNotes.js holds the presenter's
// script for it. The order is the sales arc: who we are, the work (videos first: that
// is what we sell), the client's problem, proof (numbers, case studies, content,
// clients' words), then the full menu, the offer, how it works, objections, the ask.
export const SLIDES = [
  { id: 'cover', en: 'Welcome', ms: 'Selamat datang' },
  { id: 'about', en: 'About BrandKraf', ms: 'Tentang BrandKraf' },
  { id: 'portfolio', en: 'Video portfolio', ms: 'Portfolio video' },
  { id: 'why', en: 'Why BrandKraf', ms: 'Kenapa BrandKraf' },
  { id: 'results', en: 'Performance results', ms: 'Hasil prestasi' },
  { id: 'case-studies', en: 'Case studies: ads', ms: 'Kajian kes: iklan' },
  { id: 'clients', en: 'Case studies: content', ms: 'Kajian kes: content' },
  { id: 'testimonials', en: 'Client testimonials', ms: 'Testimoni client' },
  { id: 'services', en: 'Our services', ms: 'Servis kami' },
  { id: 'packages', en: 'UGC packages', ms: 'Pakej UGC' },
  { id: 'process', en: 'How it works', ms: 'Cara ia berfungsi' },
  { id: 'faq', en: 'FAQ', ms: 'Soalan lazim' },
  { id: 'more-work', en: 'More of our work', ms: 'Lagi hasil kerja kami' },
  { id: 'contact', en: "Let's get started", ms: 'Jom mulakan' },
];
