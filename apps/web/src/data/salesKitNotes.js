import { adsCaseStudies, adsTotals } from './adsCaseStudies.js';
import { UGC_PACKAGES, formatNumber, formatRM, perVideoPrice } from './ugcPackages.js';
import { CASE_NOTES } from './salesKit.js';

// The presenter's script, one entry per slide of the sales kit (SLIDES in salesKit.js),
// shown in the notes window (src/components/sales-kit/notes.jsx), never to the client.
// Each slide: what to say, what to ask (the questions do the selling: the client's own
// answers become the reasons to buy), and one tip. Numbers come from the data the
// slides use, so the script can never disagree with the screen.

const [STARTER, GROWTH] = UGC_PACKAGES;
const results = formatNumber(adsTotals.results);
const spend = formatRM(Math.round(adsTotals.spend));
const perLead = (adsTotals.spend / adsTotals.results).toFixed(2);
const topCases = adsCaseStudies.slice(0, 2).map((c) => ({ client: c.client, outcome: CASE_NOTES[c.slug].outcome }));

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
      ms: ['Ni hasil kerja kami. Saya mulakan dengan kategori yang paling dekat dengan brand anda.'],
      en: ["This is our work. I'll start with the category closest to your brand."],
    },
    ask: {
      ms: ['Yang mana paling rasa macam brand anda?', 'Video macam ni, anda nak berapa banyak sebulan?'],
      en: ['Which of these feels most like your brand?', 'Videos like these: how many a month would you want?'],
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
  clients: {
    say: {
      ms: ['Content untuk brand sebenar, ikut industri.'],
      en: ['Content for real brands, by industry.'],
    },
    ask: {
      ms: ['Kalau ni brand anda, apa yang anda nak tunjuk dalam video pertama?'],
      en: ['If this were your brand, what would you want the first video to show?'],
    },
    tip: {
      ms: 'Pilih brand yang paling dekat dengan industri client. Satu video cukup.',
      en: "Pick the brand closest to the client's industry. One video is enough.",
    },
  },
  testimonials: {
    say: {
      ms: ['Kata-kata client, terus dari WhatsApp, tak diedit.'],
      en: ["Clients' words, straight from WhatsApp, unedited."],
    },
    ask: { ms: [], en: [] },
    tip: {
      ms: 'Baca SATU dengan kuat, yang paling dekat dengan situasi client. Jangan baca semua.',
      en: "Read ONE out loud, the one closest to the client's situation. Do not read them all.",
    },
  },
  services: {
    say: {
      ms: ['Satu team untuk semua: content, iklan, website, branding. Kebanyakan brand mula dengan video UGC, sebab itu yang paling cepat nampak hasil.'],
      en: ['One team for everything: content, ads, websites, branding. Most brands start with UGC videos, because that shows results fastest.'],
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
        `Dua pakej bulanan. Starter: ${STARTER.videos} video, ${formatRM(STARTER.price)} sebulan, lebih kurang RM${perVideoPrice(STARTER)} sevideo. Growth: ${GROWTH.videos} video, ${formatRM(GROWTH.price)} sebulan, lebih kurang RM${perVideoPrice(GROWTH)} sevideo. Hak guna termasuk: boleh terus run ads.`,
        'Dah run ads aktif atau banyak produk: Growth. Baru nak test: Starter. Lebih 120 video atau ramai creator: Custom.',
        'Talent anda approve dulu sebelum shoot. Rasa tak sesuai, kami cadangkan yang lain, tanpa caj tambahan.',
      ],
      en: [
        `Two monthly packages. Starter: ${STARTER.videos} videos, ${formatRM(STARTER.price)} a month, about RM${perVideoPrice(STARTER)} per video. Growth: ${GROWTH.videos} videos, ${formatRM(GROWTH.price)} a month, about RM${perVideoPrice(GROWTH)} per video. Usage rights included: you can run them as ads straight away.`,
        'Already running ads or many products: Growth. Testing the waters: Starter. More than 120 videos or several creators: Custom.',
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
  faq: {
    say: {
      ms: ['Soalan yang selalu ditanya. Yang penting: harga dikira sebulan; kos produk dan transport tak termasuk; revision 1 hingga 2 kali; hak guna termasuk, boleh untuk ads.'],
      en: ['The questions we get most. The key ones: prices are monthly; product cost and transport are not included; 1 to 2 revision rounds; usage rights included, ads too.'],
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
