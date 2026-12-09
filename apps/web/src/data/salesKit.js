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
    title: { en: 'Video content', ms: 'Video content' },
    desc: {
      en: 'TikTok and Reels videos: talking head, product videos, skits and more. Scripts, filming and editing are done for you.',
      ms: 'Video TikTok & Reels: talking head, video produk, skit dan macam-macam lagi. Skrip, shooting dan editing kami siapkan.',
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

// The showcase slides that follow the services grid (their titles are in SLIDES), as
// chips on it that jump there. `icon` is a 3D icon in public/sales-kit-media/icons/.
export const SHOWCASES = [
  { id: 'design', icon: 'design' },
  { id: 'photo-video', icon: 'camera' },
  { id: 'events', icon: 'events' },
  { id: 'live', icon: 'tiktok-live' },
  { id: 'podcast', icon: 'podcast' },
  { id: 'jingle', icon: 'jingle' },
  { id: 'web', icon: 'website' },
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

// The company profile's other services, with the examples it shows (PDF pages 7 to 33),
// for the showcase slides. Images were taken from the profile's pages into
// public/sales-kit-media/profile/ (pdfimages, then WebP). Videos are the profile's
// Google Drive links, uploaded to Bunny Stream (collection "Sales Kit - Company
// Profile"), with a poster frame of each in profile/video-posters/. Jingles are the
// first 60 seconds of each song. Captions say only what the profile shows.
const MEDIA = '/sales-kit-media/profile';
export const profilePoster = (guid) => `${MEDIA}/video-posters/${guid}.webp`;

const posterSet = (key, n, caption) =>
  Array.from({ length: n }, (_, i) => ({ id: `${key}-${i + 1}`, n: i + 1, src: `${MEDIA}/posters/${key}-${i + 1}.webp`, caption }));

export const PROFILE = {
  // Poster design (pp. 8 to 11): four sets of three sample designs.
  posters: [
    ...posterSet('health', 3, { en: 'Café & health food promo', ms: 'Promo kafe & makanan sihat' }),
    ...posterSet('adopt', 3, { en: 'Pet adoption campaign', ms: 'Kempen adopsi haiwan' }),
    ...posterSet('gym', 3, { en: 'Gym & fitness promo', ms: 'Promo gim & kecergasan' }),
    ...posterSet('clean', 3, { en: 'Cleaning service promo', ms: 'Promo servis pembersihan' }),
  ],
  // Photography (p. 26): studio portraits from a hijab fashion shoot.
  photos: [1, 2, 3].map((i) => ({
    id: `portrait-${i}`,
    src: `${MEDIA}/photo/portrait-${i}.webp`,
    alt: { en: `Studio portrait ${i}: hijab fashion shoot`, ms: `Potret studio ${i}: shooting fesyen hijab` },
  })),
  // Videography (p. 27): an event teaser (Bunny) and a drone still.
  videography: {
    teaser: { guid: '975cadc4-5628-49b2-a7c4-b312ec89d584', client: 'Nexus Global', title: { en: 'Event teaser', ms: 'Teaser event' } },
    drone: {
      src: `${MEDIA}/video/drone.webp`,
      caption: { en: 'Drone & aerial footage', ms: 'Rakaman dron & udara' },
      alt: { en: 'Aerial drone shot of a mosque and a township', ms: 'Rakaman dron sebuah masjid dan kawasan perumahan' },
    },
  },
  // TikTok Live (p. 28): photos from live sessions.
  live: [
    {
      id: 'showroom',
      src: `${MEDIA}/live/showroom.webp`,
      caption: { en: 'Live from a car showroom', ms: 'Live dari showroom kereta' },
      alt: { en: 'A host presenting a car on TikTok Live, camera on a tripod', ms: 'Host memperkenalkan kereta di TikTok Live, kamera di tripod' },
    },
    {
      id: 'studio-1',
      src: `${MEDIA}/live/studio-1.webp`,
      caption: { en: 'Fashion live in our studio', ms: 'Live fesyen di studio kami' },
      alt: { en: 'Studio lights and a laptop running a fashion live', ms: 'Lampu studio dan laptop menjalankan live fesyen' },
    },
    {
      id: 'studio-2',
      src: `${MEDIA}/live/studio-2.webp`,
      caption: { en: 'Our live set: lights, camera, monitor', ms: 'Set live kami: lampu, kamera, monitor' },
      alt: { en: 'The live set from another angle', ms: 'Set live dari sudut lain' },
    },
  ],
  // Behind the scenes and events (pp. 12 and 24): four clips of the team on location
  // (Bunny) and photos from shoots and events.
  bts: {
    videos: [
      { guid: '8dc52344-5dae-4fc4-a252-d98755c76291', label: { en: 'Event coverage', ms: 'Liputan event' } },
      { guid: 'f3a78307-3a75-4544-ae20-12d8da9417ea', label: { en: 'On location: Perdana Leadership Foundation', ms: 'Di lokasi: Perdana Leadership Foundation' } },
      { guid: 'fa0a5175-6dcf-4f7f-b4b8-1c8831767abe', label: { en: 'Studio set', ms: 'Set studio' } },
      { guid: '6492f0dd-8823-45b4-b401-7304e1fe6700', label: { en: 'Behind the scenes', ms: 'Di sebalik tabir' } },
    ],
    photos: ['set-1', 'set-2', 'set-3', 'frame-1', 'frame-2', 'frame-3', 'frame-4'].map((n) => ({
      src: `${MEDIA}/bts/${n}.webp`,
      alt: { en: 'Behind the scenes at a BrandKraf shoot', ms: 'Di sebalik tabir shooting BrandKraf' },
    })),
  },
  // Podcast (p. 25): episodes on YouTube, each with a local thumbnail.
  podcasts: [
    { id: '8HVhT4329J4', title: '100 Years of Tun Dr Mahathir', sub: 'Lessons from a living legend', channel: "Ladies, Let's Glow up!" },
    { id: 'JikMmRxW1KM', title: 'CineBorak Podcast, Ep. 1', sub: 'Keluang Man', channel: 'CineBorak Podcast' },
    { id: 'lmouMMTbW4k', title: 'Nailyish: Kuku on Point', sub: 'Episode 1', channel: 'The Rojak Tape' },
  ].map((p) => ({ ...p, thumb: `${MEDIA}/podcast/${p.id}.webp` })),
  // Custom jingles (p. 31): six songs (a preview each) and one jingle's music video (Bunny).
  jinglePreviewSeconds: 60,
  jingles: [
    { id: 'zumba-taman-temusu', client: 'Zumba Taman Temusu' },
    { id: 'siennar-whitening', client: 'Siennar Whitening' },
    { id: 'sentuhan-muslimah-empire', client: 'Sentuhan Muslimah Empire' },
    { id: 'nzp-enterprise', client: 'NZP Enterprise' },
    { id: 'kedai-roket', client: 'Kedai Roket' },
    { id: 'dr-cool-tint', client: 'DR Cool Tint' },
  ].map((j) => ({ ...j, src: `${MEDIA}/jingles/${j.id}.mp3` })),
  jingleVideo: { guid: '11086dd3-3aa4-48be-bc18-8028b5a11f0c', client: "Z' Lan Satay", label: { en: 'Jingle music video', ms: 'Video muzik jingle' } },
  // Voice-over (pp. 32 and 33).
  voiceOver: [
    {
      id: 'talent',
      icon: 'mic',
      title: { en: 'Talent voice-over', ms: 'Voice-over talent' },
      desc: { en: 'Script refinement, tone direction, professional recording and editing.', ms: 'Skrip dikemas, arahan nada, rakaman dan editing profesional.' },
    },
    {
      id: 'ai',
      icon: 'sparkles',
      title: { en: 'AI voice-over', ms: 'Voice-over AI' },
      desc: {
        en: 'The right AI voice, natural narration, tuned tone and pacing, ready for every platform.',
        ms: 'Suara AI yang sesuai, narasi semula jadi, nada dan rentak ditala, sedia untuk setiap platform.',
      },
    },
  ],
  // Website development (pp. 29 and 30): two full-page designs.
  websites: [
    {
      id: 'suga',
      name: 'SUGA Creative Studio',
      kind: { en: 'Website for a creative studio', ms: 'Website untuk studio kreatif' },
      src: `${MEDIA}/web/suga.webp`,
      height: 2800,
      alt: { en: 'Full-page design of the SUGA creative studio website', ms: 'Design page penuh website studio kreatif SUGA' },
    },
    {
      id: 'orchard',
      name: 'Orchard Homestay',
      kind: { en: 'Website for a homestay', ms: 'Website untuk homestay' },
      src: `${MEDIA}/web/orchard.webp`,
      height: 2928,
      alt: { en: 'Full-page design of the Orchard homestay website', ms: 'Design page penuh website homestay Orchard' },
    },
  ],
};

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
// clients' words), then the full menu with an example slide per service from the
// company profile (PROFILE above), the offer, how it works, objections, the ask.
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
  { id: 'design', en: 'Poster & social media design', ms: 'Design poster & media sosial' },
  { id: 'photo-video', en: 'Photography & videography', ms: 'Fotografi & videografi' },
  { id: 'events', en: 'Events & behind the scenes', ms: 'Event & di sebalik tabir' },
  { id: 'live', en: 'TikTok Live', ms: 'TikTok Live' },
  { id: 'podcast', en: 'Podcast production', ms: 'Produksi podcast' },
  { id: 'jingle', en: 'Jingles & voice-over', ms: 'Jingle & voice-over' },
  { id: 'web', en: 'Website development', ms: 'Pembangunan website' },
  { id: 'packages', en: 'Content packages', ms: 'Pakej content' },
  { id: 'process', en: 'How it works', ms: 'Cara ia berfungsi' },
  { id: 'faq', en: 'FAQ', ms: 'Soalan lazim' },
  { id: 'more-work', en: 'More of our work', ms: 'Lagi hasil kerja kami' },
  { id: 'contact', en: "Let's get started", ms: 'Jom mulakan' },
];
