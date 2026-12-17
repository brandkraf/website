import { FOUNDER, TEAM_SIZE } from './team.js';
import { UGC_PACKAGES, perVideoPrice } from './ugcPackages.js';
import { BENCHMARK_FLOOR, PRICE_BENCHMARKS, benchmarkPerVideo, raiseText } from './pitchDeck.js';

// The founder's script for the investor deck, one entry per slide (PITCH_SLIDES in
// pitchDeck.js), shown in the notes window (Agenda > Presenter notes), never on the
// slides. Each slide: what to say, what to ask, the questions an investor is likely to
// put there with a short answer, and a tip. Numbers come from the same data as the
// slides. Lines in [square brackets] are for the founder to fill in or check before
// using them: they depend on figures or decisions only the founder has.
// English only, like the deck.

const perVideo = UGC_PACKAGES.map(perVideoPrice);
const lowest = Math.min(...perVideo);
const highest = Math.max(...perVideo);
const compared = UGC_PACKAGES.find((p) => p.videos === 30) || UGC_PACKAGES[0];
const comparedPerVideo = perVideoPrice(compared);
// "Creamatch, a creator platform, RM180; Swifty Agency, a creator-video seller, RM200; and
// Hashmeta, an agency, RM292 on a monthly plan"
const benchmarkLine = PRICE_BENCHMARKS.map(
  (b, i, all) => `${i === all.length - 1 ? 'and ' : ''}${b.name}, ${b.kind === 'agency' ? 'an agency' : `a ${b.kind === 'creator videos' ? 'creator-video seller' : b.kind}`}, RM${benchmarkPerVideo(b)}${b.terms === 'a month' ? ' on a monthly plan' : ''}`,
).join('; ');

// Shown with the cover, before the meeting starts.
export const PITCH_BEFORE = {
  en: [
    'Agenda > Prepare for an investor: their name goes on the cover and in their WhatsApp message. Until every figure is in, tick "Hide the figures still to come".',
    'Send each investor their own link, one to one. Never post the deck, put it in a group or ask anyone to pass it on: a private company may not offer its shares to the public.',
    'Before you leave: Agenda > Save as PDF, and keep the file on the laptop in case the internet fails.',
    'Deck on the TV, these notes on the laptop. F for full screen. Sound on: the videos play with sound.',
    'About 15 minutes of presenting, then questions. In a short meeting, skip the slides whose tip says optional.',
    'Ready to share after the meeting: the accounts for the last two years (or management accounts), 12 months of bank statements, and revenue by client.',
    'Write down every question you can’t answer on the spot, and answer it in writing within two days.',
  ],
};

export const PITCH_NOTES = {
  cover: {
    say: {
      en: [
        `Thank you for your time. I’m ${FOUNDER.name}, the founder of BrandKraf.`,
        `In one line: we make the short videos Malaysian businesses sell with. Script, talent, filming and editing, from RM${lowest} a video.`,
        `We’re raising ${raiseText()} to build our own studio and grow. I’ll take about 15 minutes to show you the business, the numbers and the plan, then I’d love your questions.`,
      ],
    },
    ask: { en: ['Before I start: what do you usually look for in a business you put money into?'] },
    tip: { en: 'Let them answer the opening question. It tells you which slides to spend time on.' },
  },

  snapshot: {
    say: {
      en: [
        `The short version. This is a working business, not an idea: 1,000+ videos for 200+ brands, and a team of ${TEAM_SIZE}.`,
        'The money builds a small studio, so we make more videos a day at a lower cost. It also adds crews and marketing, and keeps a reserve.',
        'You choose shares or a profit share. My team and I run everything, and you get a report every month.',
      ],
    },
    tip: { en: 'If they remember one slide, it is this one. Pause here before moving on.' },
  },

  problem: {
    say: {
      en: [
        'Every business in Malaysia now sells on social media: TikTok, Instagram, Facebook, YouTube.',
        'To sell there you need new videos all the time, and good ones. That means a script, someone on camera, filming and editing.',
        `Most small businesses can’t do that. The owner has no time, a video team is expensive to hire, and the published packages we found start at RM${BENCHMARK_FLOOR} a video, and agencies often bill monthly.`,
      ],
    },
    ask: { en: ['Do you run a business yourself? Who makes your videos?'] },
    qa: [
      {
        q: 'How big is the market?',
        a: 'Nearly 1.3 million micro, small and medium businesses in 2025, 96% of all businesses (SME Corp). We only need a small number of them each month to fill a studio, and the next slides show how we win them.',
      },
    ],
  },

  'why-now': {
    say: {
      en: [
        'Why now? The money has moved. Digital is already about 77% of Malaysian ad spend, and it is forecast to reach 85%.',
        'Within digital, social media took 46% of agency-reported spend in 2025, its highest share yet. And shoppers now buy inside the apps: video commerce is about a quarter of online shopping in Southeast Asia.',
        'Five years ago a business could get by with a few photos. Today a business without video doesn’t show up.',
      ],
    },
    tip: { en: 'Keep it short. Business owners feel this already: one example from their own industry beats the statistics.' },
    qa: [
      {
        q: 'Won’t AI make videos free?',
        a: 'AI makes editing faster, which lowers our cost per video. Businesses still need real people their customers trust on camera, and someone who knows what to film. We use AI wherever it saves time.',
      },
    ],
  },

  solution: {
    say: {
      en: [
        'What we sell: done-for-you videos. The client pays once for a package of 15, 30 or 90 videos.',
        'We write the scripts, find the talent, film and edit. The client approves the talent before we film: that is our Talent Match Guarantee.',
        `From RM${lowest} a video on the biggest package, with no monthly contract, so saying yes the first time is easy.`,
      ],
    },
    ask: { en: ['Which of these would you buy for your own business?'] },
    qa: [
      {
        q: 'Why one-off packages and not a monthly fee?',
        a: 'It makes the first purchase easy for a small business: no commitment. Clients who like the results come back for the next package.',
      },
      {
        q: 'Can clients run the videos as ads?',
        a: '[Check before saying it: what the usage rights cover (posting, paid ads) and for how long. The slide only says usage rights are included.]',
      },
      {
        q: 'What else do you sell?',
        a: 'Ads management, websites and branding, for clients who want them. [Check: video packages are the core of the business, and the studio is for them.]',
      },
    ],
  },

  results: {
    say: {
      en: [
        'This is what our work does for clients: four Meta Ads campaigns we ran, with the numbers from each client’s own Ads Manager.',
        'Nachi Toddy, an F&B brand: monthly sales went from RM10-12k to RM20k+, and they asked to raise their budget.',
        'Amyra, a bridal business, had its best sales month so far. BestSkill, a training college, saw its intake go up and came back with a bigger budget for the next course.',
      ],
    },
    tip: { en: 'Read one client’s message out loud. A client’s own words land better than any number.' },
    qa: [
      {
        q: 'Are these results typical?',
        a: 'They are four of our clearest results, not an average. Results depend on the product, the offer and the budget.',
      },
    ],
  },

  traction: {
    say: {
      en: [
        'The numbers. Revenue here is our own income, not the ad budgets clients pay through us.',
        '[Walk through revenue by year, then gross margin and net profit, then clients and repeat clients.]',
        'After this meeting we share our accounts and bank statements, so you can check every figure.',
      ],
    },
    tip: { en: 'If a figure is still being finalised, say so. Never round up.' },
    qa: [
      { q: 'Are you profitable?', a: '[Answer with the net profit figure and its year. If a year was a loss, say why and what changed.]' },
      { q: 'What are your biggest costs?', a: '[Answer with the real split: salaries, locations and travel, equipment, ads.]' },
      { q: 'How much do you pay yourself?', a: '[Say what you take as salary and what stays in the business.]' },
    ],
  },

  'growth-engine': {
    say: {
      en: [
        'How we win clients. Since December 2026 we run Meta and Google ads, in English and BM.',
        'Every ad leads to a landing page and then to WhatsApp, with a reference that tells us which ad the enquiry came from.',
        'Our sales team follows up, and we mark each real lead and each paid order. So we know what a new client costs us, campaign by campaign.',
      ],
    },
    tip: { en: 'Optional in a short meeting. Today’s daily budgets: about RM100 on Meta and RM50 on Google. More marketing money goes here first.' },
    qa: [
      {
        q: 'What does a new client cost you?',
        a: '[Answer with the cost per paying client from the Ad enquiries report, and say how many weeks of data it covers: the tracking started in December 2026.]',
      },
      { q: 'Where do your other clients come from?', a: '[Referrals, repeat clients, social media: give the rough split.]' },
    ],
  },

  'where-we-fit': {
    say: {
      en: [
        'Where we fit. A business has four choices: make the videos itself, hire freelancers, use a creator platform or an agency, or come to us.',
        `Like for like at ${compared.videos} videos: ours is RM${comparedPerVideo} a video, with the script, the talent, filming and editing. The published prices: ${benchmarkLine}.`,
        `Across our packages we charge RM${lowest} to RM${highest} a video. We compare at ${compared.videos} videos because two of the three sellers publish a ${compared.videos}-video package.`,
        'Investors already back this market. Cult Creative, Mantayay and Fabulate have raised money: different models from ours, the same demand.',
      ],
    },
    tip: { en: 'Optional in a short meeting. Never say we have no competitors. Keep a dated screenshot of each seller’s price page: prices change, and an investor may check.' },
    qa: [
      {
        q: 'Why are you so much cheaper?',
        a: '[Give the real reason, only if it is true: e.g. one talent films a batch of videos in one session, our own crew and editors, and with the studio no location costs.] A price gap is only an advantage if the margin holds: be ready to show it.',
      },
      {
        q: 'Are those prices comparable?',
        a: `Not exactly, and the slide says so. The creator platforms use a different creator for each video; our packages use one talent. Hashmeta’s monthly fee also covers posting and a report. Their prices are before 8% SST. [Say whether our prices include SST.]`,
      },
      {
        q: 'What about AI-made videos?',
        a: 'The AI packages we found sell for about RM25 to RM129 a video, with no real person on camera. Our clients pay for real talent their customers trust, filmed by a crew. We use AI where it makes editing faster.',
      },
      {
        q: 'What stops someone copying you?',
        a: 'Nothing stops them trying. Our edge is a trained team and a process that works, 1,000+ videos of know-how about what sells, our talent roster and, with the studio, a lower cost per video than anyone who rents locations.',
      },
    ],
  },

  team: {
    say: {
      en: [
        `The team: ${TEAM_SIZE} people, all in-house. I’m the founder. [Your background in one sentence: years in video and marketing, what you did before.]`,
        'An operations manager and two project managers run the day-to-day. A chief videographer and a chief editor lead production. A sales manager leads two sales executives.',
        'That matters to you as an investor: the business doesn’t rest on one person.',
      ],
    },
    qa: [
      { q: 'What happens if you are away or ill?', a: '[Say who runs operations, production and sales, and who signs off on what.]' },
      { q: 'Will you stay full time on BrandKraf?', a: '[Yes, and say so plainly. If you have other businesses, name them.]' },
    ],
  },

  studio: {
    say: {
      en: [
        'Today, every shoot needs a location: the client’s premises, a cafe, a rented space. That costs money and travel time, and limits how many videos a crew can film in a day.',
        'With this investment we build four small sets in our office: an office, a home, a cafe corner and a podcast set. These are concept images; the real sets will differ.',
        'The result: more videos per crew per day, a lower cost per video, and clients can come to us.',
      ],
    },
    tip: { en: 'This is the slide about what could be. Slow down and let the pictures work.' },
    qa: [
      { q: 'How much will the renovation cost?', a: '[Give the contractor quotes you have, or say when you will have them.]' },
      { q: 'Do you own or rent the office?', a: '[Answer plainly. If it is rented, say how long the lease runs: the sets are built inside it.]' },
    ],
  },

  'use-of-funds': {
    say: {
      en: [
        'Where the money goes: the studio, more crews and talent, sales and marketing, and a reserve we don’t touch.',
        'The two bars show what RM100,000 pays for, and what RM200,000 adds. [Say the amount for each part, and what each amount makes possible.]',
        '[Then the next 12 months: studio open by when, how many videos a month, how many new clients a month, and the revenue target.]',
      ],
    },
    qa: [
      {
        q: 'What if you raise only part of it?',
        a: 'The first bar is the plan at RM100,000. [Say what comes first, e.g. the studio and the reserve; then crews and marketing as profits allow.]',
      },
      { q: 'When do you need the money?', a: '[Give the month the renovation would start.]' },
    ],
  },

  deal: {
    say: {
      en: [
        'Two ways to invest, and you choose. The terms are open: we agree them together, and a lawyer puts them in writing. Option A: shares in BrandKraf Sdn Bhd. Option B: an agreed share of the profit for a set period. If you prefer, we ask a Shariah adviser whether it can be a mudharabah.',
        'Either way you don’t run anything, and the money sits in BrandKraf Sdn Bhd, with its own bank account and accounts.',
        'Look at the row “In a bad year”: with shares, no dividend; with a profit share, no payout, and a loss can reduce the capital. I’d rather you hear that from me now.',
        'To be clear: this is a business investment. Returns come from profits and aren’t guaranteed, and your capital is at risk.',
      ],
    },
    ask: { en: ['Which of the two suits you better?'] },
    tip: {
      en: 'Don’t put a valuation on a slide or agree one in the room. Never say: guaranteed, fixed monthly return, capital protected, risk-free, passive income, or Shariah-compliant (until a Shariah adviser approves it in writing). Say investor, never partner.',
    },
    qa: [
      {
        q: 'What percentage would I get?',
        a: 'It depends on the amount and the value we agree for the company. Small businesses are usually valued at a multiple of their yearly owner earnings, lower for a minority stake. Let’s go through the accounts together first, then agree it fairly, in writing.',
      },
      {
        q: 'How much will I make?',
        a: 'I won’t promise a number: returns come only from profits. [Show the payout formula with a low, a middle and a loss case, worked from our real results, and label them as illustrations.]',
      },
      {
        q: 'How do I get my money back?',
        a: 'With a profit share, from your share of each period’s profit; the agreement sets what happens to your capital at the end, and it isn’t guaranteed. With shares, from dividends, which can only come out of profits, and by selling your shares: a private company can’t buy back its own shares, so we write the way out into the agreement, for example a right to sell them to me at a fair value after an agreed period.',
      },
      {
        q: 'Why not a bank loan?',
        a: 'A loan can be cheaper on paper, but repayments start before the studio is full. With an investor the risk is shared: you are paid from profits. [Say whether you have asked a bank.]',
      },
      {
        q: 'What if it fails?',
        a: 'You could lose some or all of what you invest, but you owe nothing more. Staff, EPF and tax are paid first. [Offer early-warning points you will report on, e.g. two months of losses, and what you would do.]',
      },
      {
        q: 'How do you pay yourself, and could money leak out?',
        a: '[Your fixed salary, written into the agreement.] Any payment to me, my family or my other businesses needs your consent. You get a report every month and the company’s accounts every year.',
      },
    ],
  },

  risks: {
    say: {
      en: [
        'The risks, honestly, and what we do about each.',
        '[Pick the one you would watch most and say why.]',
        'And you never have to guess how your money is doing: a report every month, a review every quarter, the accounts every year.',
      ],
    },
    tip: { en: 'Investors trust a founder who names the risks first.' },
  },

  'next-steps': {
    say: {
      en: [
        'If this interests you, the next step is simple: come and meet the team at our office in Cheras.',
        'Then we share the accounts and bank statements, agree the option and the terms, and a lawyer puts it in writing.',
        'You can message me on WhatsApp any time: the QR code opens a chat.',
      ],
    },
    ask: { en: ['What would you need to see to feel comfortable going ahead?', 'When would suit you for a visit?'] },
    tip: { en: 'Before the meeting ends, agree a date for the next step.' },
  },

  work: {
    say: { en: ['If there’s time, a few of our videos. Pick the category closest to the investor’s own business.'] },
    tip: { en: 'Optional. Play one video with sound, not five.' },
  },

  faq: {
    tip: { en: 'Optional. Open it when a question comes up and show the answer on screen.' },
  },

  sources: {
    tip: { en: 'Optional. Mention that every market number has a source here, and leave it for them to read.' },
  },
};
