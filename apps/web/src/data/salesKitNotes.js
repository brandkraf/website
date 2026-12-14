import { adsCaseStudies, adsTotals } from './adsCaseStudies.js';
import { PACKAGE_RANGE, UGC_PACKAGES, formatNumber, formatRM, perVideoPrice, shortName } from './ugcPackages.js';
import { CASE_NOTES, TIKTOK_CASE, tiktokCaseFigures } from './salesKit.js';

// The presenter's script, one entry per slide of the sales kit (SLIDES in salesKit.js),
// shown in the notes window (src/components/sales-kit/notes.jsx), never to the client.
// Each slide: what to say, what to ask (the questions do the selling: the client's own
// answers become the reasons to buy), and one tip. Numbers come from the data the
// slides use, so the script can never disagree with the screen.

// "Lite: 15 video, RM 1,799, lebih kurang RM120 sevideo. Growth: ..." for the packages slide.
const packageLines = (ms) =>
  UGC_PACKAGES.map((p) =>
    ms
      ? `${shortName(p)}: ${p.videos} video, ${formatRM(p.price)}, lebih kurang RM${perVideoPrice(p)} sevideo${p.popular ? ' (pilihan terbaik)' : ''}.`
      : `${shortName(p)}: ${p.videos} videos, ${formatRM(p.price)}, about RM${perVideoPrice(p)} per video${p.popular ? ' (our best choice)' : ''}.`,
  ).join(' ');
const { maxVideos, minRevisions, maxRevisions } = PACKAGE_RANGE;
const results = formatNumber(adsTotals.results);
const spend = formatRM(Math.round(adsTotals.spend));
const perLead = (adsTotals.spend / adsTotals.results).toFixed(2);
const topCases = adsCaseStudies.slice(0, 2).map((c) => ({ client: c.client, outcome: CASE_NOTES[c.slug].outcome }));
const tt = TIKTOK_CASE;
const ttf = tiktokCaseFigures();
const ttBefore = formatNumber(tt.before);

// Shown with the cover, before the client arrives.
export const BEFORE_YOU_START = {
  ms: [
    'Agenda > Sediakan untuk client: nama brand mereka, kategori video mereka, pakej yang anda nak cadangkan, nama anda.',
    'Tekan F untuk skrin penuh. Buka bunyi laptop: video main dengan bunyi.',
    'Video dimuat dari internet. Main satu video dulu sebelum client sampai, supaya ia dah sedia.',
    'Catat jawapan soalan penemuan di muka depan. Anda perlukannya di slaid pakej dan penutup.',
  ],
  en: [
    'Agenda > Prepare for a client: their brand name, their video category, the package you will recommend, your name.',
    'Press F for full screen. Turn the laptop sound on: the videos play with sound.',
    'The videos stream from the internet. Play one before the client arrives, so it is ready.',
    'Write down the answers to the discovery questions on the cover. You need them on the packages slide and at the close.',
  ],
};

export const SALES_NOTES = {
  cover: {
    say: {
      ms: [
        'Terima kasih bagi masa. Dalam 20 minit ni saya tunjuk siapa kami, hasil kerja kami, angka sebenar dari kempen client, dan macam mana kita boleh mula.',
        'Ada soalan, tanya je bila-bila.',
      ],
      en: [
        "Thanks for your time. In the next 20 minutes I'll show you who we are, our work, real numbers from client campaigns, and how we could start.",
        'Ask anything, any time.',
      ],
    },
    ask: {
      ms: [
        'Sekarang siapa yang buat content dan iklan untuk brand anda?',
        'Matlamat 3 bulan ni: lebih jualan, lebih enquiry, atau lebih orang kenal brand?',
        'Bajet bulanan untuk content dan ads lebih kurang berapa?',
      ],
      en: [
        'Who makes your content and ads right now?',
        'What is the goal for the next 3 months: more sales, more enquiries, or more people knowing the brand?',
        'Roughly what is the monthly budget for content and ads?',
      ],
    },
    tip: {
      ms: 'Tanya dulu, baru tunjuk. Catat jawapan mereka: anda akan guna semula perkataan mereka di slaid pakej dan penutup.',
      en: 'Ask before you show. Write their answers down: you will use their own words on the packages slide and at the close.',
    },
  },
  about: {
    say: {
      ms: ['Kami agensi servis penuh di Cheras: 15 orang in-house, 200+ brand, 1,000+ video. Semua dibuat team kami sendiri, bukan dihantar keluar.'],
      en: ['We are a full-service agency in Cheras: 15 people in-house, 200+ brands, 1,000+ videos. All of it made by our own team, nothing sent out.'],
    },
    ask: {
      ms: ['Pernah guna agensi atau freelancer sebelum ni? Apa yang tak kena?'],
      en: ['Have you used an agency or freelancers before? What went wrong?'],
    },
    tip: {
      ms: 'Satu minit cukup di sini. Client nak tengok hasil, bukan sejarah kami.',
      en: 'One minute here is enough. The client wants to see work, not our history.',
    },
  },
  portfolio: {
    say: {
      ms: [
        'Ni hasil kerja kami. Saya mulakan dengan kategori yang paling dekat dengan brand anda.',
        'Kami buat macam-macam content, bukan talking head je: video produk, testimoni, skit, trend dan behind the scene.',
      ],
      en: [
        "This is our work. I'll start with the category closest to your brand.",
        'We make all kinds of content, not only talking head: product videos, testimonials, skits, trends and behind the scenes.',
      ],
    },
    ask: {
      ms: ['Yang mana paling rasa macam brand anda?', 'Video macam ni, anda perlukan berapa banyak?'],
      en: ['Which of these feels most like your brand?', 'Videos like these: how many would you need?'],
    },
    tip: {
      ms: 'Mainkan 1 atau 2 video dengan bunyi, maksimum 30 saat setiap satu. Jangan terangkan: biar video bercakap. Client sebut pesaing? Tunjuk kategori yang sama.',
      en: 'Play 1 or 2 videos with sound, 30 seconds each at most. Do not explain them: let the videos speak. The client mentions a competitor? Show that category.',
    },
  },
  why: {
    say: {
      ms: ['Masalah yang kami selalu dengar: tak sempat shoot, ads cepat penat, tak tahu nak post apa, team in-house mahal.'],
      en: ['The problems we hear most: no time to film, ads that burn out fast, not knowing what to post, an in-house team that costs too much.'],
    },
    ask: {
      ms: ['Yang mana paling kena dengan anda sekarang?'],
      en: ['Which one is closest to where you are now?'],
    },
    tip: {
      ms: 'Tunggu mereka pilih satu. Itulah masalah yang anda selesaikan sepanjang presentation ni: sebut semula masalah tu dengan perkataan mereka sendiri.',
      en: 'Wait for them to pick one. That is the problem you solve for the rest of the presentation: repeat it back in their own words.',
    },
  },
  results: {
    say: {
      ms: [
        `Angka ni dari Meta Ads Manager client, bukan angka hiasan. ${results} perbualan WhatsApp dengan belanja ${spend}: purata RM${perLead} untuk setiap bakal pelanggan yang mesej.`,
      ],
      en: [
        `These numbers are from the clients' Meta Ads Manager, not decoration. ${results} WhatsApp conversations for ${spend} of ad spend: on average RM${perLead} per prospect who messaged.`,
      ],
    },
    ask: {
      ms: ['Untuk anda, satu pelanggan baru bernilai berapa?'],
      en: ['For you, what is one new customer worth?'],
    },
    tip: {
      ms: `Biar mereka kira sendiri: nilai satu pelanggan mereka lawan RM${perLead} untuk satu perbualan. Client tak buat ads? Ringkaskan: 'Ini bukti content kami bukan sekadar cantik, ia buat orang mesej.'`,
      en: `Let them do the sum: what a customer is worth to them against RM${perLead} per conversation. Not an ads client? Keep it short: 'This shows our content does not just look good, it makes people message.'`,
    },
  },
  'case-studies': {
    say: {
      ms: topCases.map((c) => `${c.client}: ${c.outcome.ms}`),
      en: topCases.map((c) => `${c.client}: ${c.outcome.en}`),
    },
    ask: {
      ms: ['Kalau ini berlaku pada brand anda bulan depan, apa yang berubah untuk anda?'],
      en: ['If this happened to your brand next month, what would change for you?'],
    },
    tip: {
      ms: 'Client F&B? Mainkan video Nachi Toddy dari slaid ni. Petikan tu kata-kata client sendiri dari WhatsApp: baca seperti yang tertulis, jangan tambah.',
      en: 'F&B client? Play the Nachi Toddy videos from this slide. The quotes are the clients’ own words from WhatsApp: read them as written, add nothing.',
    },
  },
  'case-content': {
    say: {
      ms: [
        `Ini ${tt.client}, ${tt.industry.ms.toLowerCase()}. Bila kami mula, akaun TikTok mereka ada ${ttBefore} followers. Selepas ${tt.months} bulan: ${tt.after.label}.`,
        `${ttf.videos} video dalam tangkapan skrin ni saja dah lebih ${ttf.millions} juta tontonan. Yang paling tinggi: ${ttf.top[0].label}.`,
      ],
      en: [
        `This is ${tt.client}, ${tt.industry.en.toLowerCase()}. When we started, their TikTok account had ${ttBefore} followers. ${tt.months} months later: ${tt.after.label}.`,
        `The ${ttf.videos} videos in this screenshot alone have over ${ttf.millions} million views. The top one: ${ttf.top[0].label}.`,
      ],
    },
    ask: {
      ms: [`Kalau akaun TikTok anda ada ${tt.after.label} followers, apa yang berubah untuk bisnes anda?`],
      en: [`If your TikTok account had ${tt.after.label} followers, what would change for your business?`],
    },
    tip: {
      ms: `Bagi client imbas kod QR dan buka akaun ${tt.client} sendiri. Bila mereka nampak angka yang sama di TikTok, mereka percaya. Angka hari ini mungkin beza sikit dari tangkapan skrin. Gambar "Bila kami mula" tu gambaran semula guna angka masa kami mula, bukan tangkapan skrin dari masa tu. Kalau client tanya, cakap terus terang.`,
      en: `Let the client scan the QR code and open ${tt.client}'s account themselves. When they see the same numbers on TikTok, they believe it. Today's numbers may differ a little from the screenshot. The "When we started" picture is a recreation with the numbers from when we started, not a screenshot from back then. If the client asks, say so plainly.`,
    },
  },
  testimonials: {
    say: {
      ms: ['Kata-kata client sebenar: chat WhatsApp, ulasan Google dan feedback client. Tak diedit.'],
      en: ["Real clients' words: WhatsApp chats, Google reviews and client feedback. Unedited."],
    },
    ask: { ms: [], en: [] },
    tip: {
      ms: 'Baca SATU dengan kuat, yang paling dekat dengan situasi client. Jangan baca semua.',
      en: "Read ONE out loud, the one closest to the client's situation. Do not read them all.",
    },
  },
  services: {
    say: {
      ms: ['Satu team untuk semua: content, iklan, website, branding. Kebanyakan brand mula dengan video content, sebab itu yang paling cepat nampak hasil.'],
      en: ['One team for everything: content, ads, websites, branding. Most brands start with video content, because that shows results fastest.'],
    },
    ask: {
      ms: ['Selain video, ada yang anda nak settle sekali? Website, branding, iklan?'],
      en: ['Besides video, is there anything you want sorted at the same time? Website, branding, ads?'],
    },
    tip: {
      ms: 'Catat untuk sebut harga. Jangan jual semua hari ni: satu langkah pertama yang jelas lebih senang untuk mereka kata ya.',
      en: 'Note it for the quotation. Do not sell everything today: one clear first step is easier to say yes to.',
    },
  },
  packages: {
    say: {
      ms: [
        `${UGC_PACKAGES.length} pakej, sekali bayar, bukan bulanan. ${packageLines(true)} Hak guna termasuk: boleh post dan terus run ads.`,
        `Baru nak cuba: Lite. Nak page dan ads sentiasa ada video baru: Growth. Kerap post atau test banyak ads: Scale. Lebih ${maxVideos} video atau ramai creator: Custom.`,
        'Talent anda approve dulu sebelum shoot. Rasa tak sesuai, kami cadangkan yang lain, tanpa caj tambahan.',
      ],
      en: [
        `${UGC_PACKAGES.length} packages, one-off, not monthly. ${packageLines(false)} Usage rights included: post them and run them as ads straight away.`,
        `Trying it out: Lite. Want fresh videos for your page and ads: Growth. Posting often or testing lots of ads: Scale. More than ${maxVideos} videos or several creators: Custom.`,
        'You approve the talent before we film. Not the right fit? We propose others, at no extra cost.',
      ],
    },
    ask: {
      ms: ['Kalau kita mula dengan pakej ni, produk mana anda nak jadi video pertama?'],
      en: ['If we start with this package, which product should be the first video?'],
    },
    tip: {
      ms: 'Cadangkan SATU pakej dan beri sebab (guna jawapan mereka dari muka depan). Sebut harga, kemudian diam: biar mereka bercakap dulu.',
      en: 'Recommend ONE package and give the reason (use their answers from the cover). Say the price, then stop talking: let them speak first.',
    },
  },
  process: {
    say: {
      ms: ['Empat langkah: WhatsApp, skrip dan creator, hantar produk, terima video. Takde borang, takde brief panjang.'],
      en: ['Four steps: WhatsApp, scripts and creator, send the product, get the videos. No forms, no long brief.'],
    },
    ask: {
      ms: ['Kalau kita mula minggu ni, bila produk boleh sampai ke creator?'],
      en: ['If we start this week, when could the product reach the creator?'],
    },
    tip: {
      ms: "Soalan 'bila' buat mereka bayangkan projek dah bermula.",
      en: "A 'when' question has them picturing the project already under way.",
    },
  },
  design: {
    say: {
      ms: [
        'Ini contoh design dari team kami: poster, post media sosial dan kreatif iklan. Tekan mana-mana untuk besarkan.',
        'Design ni bukan sekadar cantik: setiap satu ada satu mesej dan satu tindakan, sebab ia dibuat untuk ads dan media sosial.',
      ],
      en: [
        'These are design samples from our team: posters, social media posts and ad creatives. Tap any of them to enlarge it.',
        'They are not just pretty: each one carries one message and one action, because they are built for ads and social media.',
      ],
    },
    ask: {
      ms: ['Siapa yang buat design post dan poster anda sekarang?', 'Berapa post seminggu yang anda perlukan?'],
      en: ['Who designs your posts and posters today?', 'How many posts a week do you need?'],
    },
    tip: {
      ms: 'Besarkan satu poster yang paling dekat dengan industri client, dan cakap pasal mesej dan tindakan dalam design tu.',
      en: "Enlarge the one poster closest to the client's industry and talk about its message and call to action.",
    },
  },
  'photo-video': {
    say: {
      ms: [
        'Fotografi dan videografi dibuat oleh team in-house kami: gambar produk, potret korporat, filem brand, liputan event dan rakaman dron.',
        'Ini teaser event yang kami hasilkan. Main sekejap, tengok kualiti rakaman dan editing.',
      ],
      en: [
        'Photography and videography are done by our in-house team: product photos, corporate portraits, brand films, event coverage and drone footage.',
        'This is an event teaser we produced. Play a few seconds and look at the shooting and editing quality.',
      ],
    },
    ask: {
      ms: ['Ada event atau pelancaran produk dalam 6 bulan ni yang perlukan rakaman?', 'Gambar produk anda sekarang dari mana?'],
      en: ['Any events or product launches in the next 6 months that need filming?', 'Where do your product photos come from today?'],
    },
    tip: {
      ms: 'Main teaser tu dengan bunyi. Dron dan video korporat selalunya jadi projek tambahan di luar pakej content.',
      en: 'Play the teaser with sound. Drone and corporate videos are usually an add-on project outside the content packages.',
    },
  },
  events: {
    say: {
      ms: [
        'Ini team kami di lokasi: event korporat, shooting studio dan set podcast. Setiap video ni rakaman sebenar di sebalik tabir.',
        'Client suka tengok ni sebab mereka nampak macam mana kami bekerja: peralatan, crew dan cara kami urus hari shooting.',
      ],
      en: [
        'This is our team on location: corporate events, studio shoots and podcast sets. Each of these videos is real behind-the-scenes footage.',
        'Clients like this because they see how we work: the equipment, the crew and how we run a shooting day.',
      ],
    },
    ask: {
      ms: ['Event anda yang seterusnya bila? Kami boleh rakam dan potong jadi content untuk media sosial.'],
      en: ['When is your next event? We can cover it and cut it into social media content.'],
    },
    tip: {
      ms: 'Satu video dah cukup. Guna slaid ni untuk jawab keraguan "team ni betul-betul profesional ke?".',
      en: 'One video is enough. Use this slide to answer the doubt "is this team really professional?".',
    },
  },
  live: {
    say: {
      ms: [
        'TikTok Live kami servis penuh: perancangan, skrip, host, moderator dan set lampu. Client cuma sediakan produk.',
        'Gambar ni dari sesi live sebenar: showroom kereta dan live fesyen di studio kami.',
      ],
      en: [
        'Our TikTok Live is a full service: planning, script, host, moderator and the lighting set. The client only brings the product.',
        'These photos are from real live sessions: a car showroom and a fashion live in our studio.',
      ],
    },
    ask: {
      ms: ['Pernah cuba TikTok Live? Apa yang susah masa tu: host, trafik, atau peralatan?'],
      en: ['Have you tried TikTok Live? What was hard: the host, the traffic, or the setup?'],
    },
    tip: {
      ms: 'Kalau client jual produk fizikal, live ialah cara paling cepat tukar penonton jadi pembeli. Cadangkan satu sesi percubaan.',
      en: 'If the client sells physical products, live is the fastest way to turn viewers into buyers. Suggest one trial session.',
    },
  },
  podcast: {
    say: {
      ms: ['Kami terbitkan podcast dari set dan rakaman sampai episod siap. Ini tiga episod yang kami hasilkan, boleh main terus di sini.'],
      en: ['We produce podcasts from the set and recording to the finished episode. These are three episodes we made, and they play right here.'],
    },
    ask: {
      ms: ['Ada sesiapa dalam syarikat yang sesuai jadi muka brand dalam podcast?'],
      en: ['Is there someone in the company who could be the face of the brand on a podcast?'],
    },
    tip: {
      ms: 'Main 20 saat sahaja, cukup untuk tunjuk kualiti gambar dan bunyi. Jangan biar episod main sampai habis.',
      en: 'Play 20 seconds only, enough to show the picture and sound quality. Do not let an episode run on.',
    },
  },
  jingle: {
    say: {
      ms: [
        'Jingle ni kami gubah khas untuk client: setiap satu ada preview 60 saat. Pilih satu yang paling dekat dengan industri client dan main.',
        'Voice-over pula ada dua pilihan: talent profesional, atau suara AI yang lebih cepat dan jimat.',
      ],
      en: [
        "We composed these jingles for clients: each has a 60-second preview. Pick the one closest to the client's industry and play it.",
        'For voice-over there are two options: professional talent, or AI voices that are faster and cheaper.',
      ],
    },
    ask: {
      ms: ['Kalau brand anda ada lagu sendiri, di mana anda akan gunakannya: iklan, live, kedai?'],
      en: ['If your brand had its own song, where would you use it: ads, lives, in store?'],
    },
    tip: {
      ms: 'Main jingle dengan bunyi kuat sikit. Lagu melekat di kepala, dan client akan ingat presentation ni.',
      en: 'Play a jingle a little louder. Songs stick, and the client will remember this presentation.',
    },
  },
  web: {
    say: {
      ms: [
        'Website kami bina laju, mesra telefon dan untuk pertanyaan. Hover atas design ni untuk scroll satu page penuh.',
        'Dua contoh design: studio kreatif dan homestay.',
      ],
      en: [
        'We build websites that are fast, mobile-friendly and made for enquiries. Hover over a design to scroll the whole page.',
        'Two design examples: a creative studio and a homestay.',
      ],
    },
    ask: {
      ms: ['Website anda sekarang bawa pertanyaan tak? Bila kali terakhir ia dikemas kini?'],
      en: ['Does your current website bring in enquiries? When was it last updated?'],
    },
    tip: {
      ms: 'Buka website client di telefon anda sebelum meeting. Kalau ia lambat atau tak mesra telefon, itu pembuka bicara anda.',
      en: "Open the client's website on your phone before the meeting. If it is slow or not mobile-friendly, that is your opener.",
    },
  },
  faq: {
    say: {
      ms: [`Soalan yang selalu ditanya. Yang penting: harga sekali bayar, bukan bulanan; kos produk dan transport tak termasuk; revision ${minRevisions} hingga ${maxRevisions} kali; hak guna termasuk, boleh untuk ads.`],
      en: [`The questions we get most. The key ones: prices are one-off, not monthly; product cost and transport are not included; ${minRevisions} to ${maxRevisions} revision rounds; usage rights included, ads too.`],
    },
    ask: { ms: [], en: [] },
    tip: {
      ms: 'Buka soalan yang client bangkitkan je, bukan semua.',
      en: 'Open only the questions the client raises, not all of them.',
    },
  },
  'more-work': {
    say: {
      ms: ['Semua ada di website kami. Saya hantar link lepas ni.'],
      en: ["It's all on our website. I'll send you the link after this."],
    },
    ask: { ms: [], en: [] },
    tip: {
      ms: 'Masa suntuk? Langkau terus ke penutup.',
      en: 'Short on time? Skip straight to the close.',
    },
  },
  contact: {
    say: {
      ms: ['Langkah seterusnya senang: scan kod ni, mesej dah tersedia. Kami balas dalam waktu pejabat, lepas tu sebut harga ikut apa yang kita bincang tadi.'],
      en: ["The next step is easy: scan this code, the message is ready. We reply in office hours, then send a quotation based on what we discussed."],
    },
    ask: {
      ms: ['Boleh kita mula bulan ni?', 'Nak saya sediakan sebut harga untuk pakej tu hari ni?'],
      en: ['Can we start this month?', 'Shall I prepare the quotation for that package today?'],
    },
    tip: {
      ms: 'Minta client scan QR sekarang, depan anda: lead masuk dengan nama brand mereka dan nama anda. Ingatkan: sahkan dalam 3 hari, brand mereka dapat slot keutamaan dalam jadual shooting.',
      en: 'Have the client scan the QR code now, in front of you: the lead arrives with their brand and your name. Remind them: confirm within 3 days and their brand gets a priority slot in the filming schedule.',
    },
  },
};
