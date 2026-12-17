// The investor presentation: www.brandkraf.com/pitch-deck (src/pages/PitchDeckPage.jsx).
// English only. The founder sends the link to investors, often a personal one
// (?for=Name puts the investor's name on the cover and in the WhatsApp message).
// Noindexed and out of the sitemap (src/data/adLandingPages.js), no ad tags, and
// index.html switches Google Analytics off on this address, so an investor's name in
// the link never reaches Google.
//
// Real facts only:
//  - BrandKraf's own facts come from the site's data files (packages, team, office,
//    case studies) and from the founder (2026-12-17): raising RM100k to RM200k from a
//    passive investor; registered enterprise today, a Sdn Bhd once an investor comes
//    in; clients across Peninsular Malaysia; the money goes to a small studio
//    renovation, more crews and talent, sales and marketing, and an emergency reserve;
//    the deal (shares or a profit share for a set period) is not decided.
//  - Figures the founder has not sent yet are null. The deck shows a marked space for
//    each ("Figure to come") until it is filled in here. Never put an estimate here.
//  - Market facts carry a source key (SOURCES below), listed on the deck's last slide.
//    Plain data, no JSX.

// The raise, in RM. Set min and max to the same number to show one figure (investors
// read a single number as a firmer plan than a range).
export const RAISE = { min: 100000, max: 200000 };

// RM amount as text: RM100,000. (No locale: the build and every browser agree.)
export const rm = (n) => `RM${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

// The raise as text: "RM100,000 to RM200,000", or one figure when min and max match.
export const raiseText = () => (RAISE.min === RAISE.max ? rm(RAISE.max) : `${rm(RAISE.min)} to ${rm(RAISE.max)}`);

export const DECK_DATE = 'December 2026';

// The disclaimer (deal slide and page footer): the wording a Malaysian lawyer would expect on a private,
// invitation-only deck (research, 17 Dec 2026). The lawyer adapts it to the final structure.
export const DISCLAIMER =
  'This presentation is confidential and has been shared privately with the named recipient only. It is not an offer or invitation to the public to subscribe for shares or other securities or to deposit money, it has not been reviewed or approved by any regulator, and it must not be forwarded. Any investment will be made only under a separate written agreement and carries risks, including the loss of some or all of the money invested; no return or repayment is guaranteed, and you should get your own legal, tax and financial advice before deciding.';

// Figures from the founder. Revenue is BrandKraf's own income, net of any client ad
// spend BrandKraf manages (ad spend passes through to Meta and Google: counting it as
// revenue would overstate the business).
export const FIGURES = {
  foundedYear: null, // e.g. 2021
  revenue: [
    { label: '2024', value: null },
    { label: '2025', value: null },
    { label: '2026', value: null, partial: null }, // partial: e.g. 'Jan to Nov' for a year not yet closed
  ],
  grossMargin: null, // % of revenue left after the direct cost of making the videos
  netProfit: null, // RM, latest full year
  netProfitYear: null, // e.g. '2025'
  clients: null, // paying clients in the latest full year
  repeatRate: null, // % of clients who bought again
  averageOrder: null, // RM per order
  topClientShare: null, // % of revenue from the largest client
  salesWithoutFounder: null, // % of sales in the last 12 months closed by the team without the founder
  costPerClient: null, // RM of ad spend per new paying client (from the ad enquiries report)
  locationSpend: null, // RM a year spent booking shoot locations today
  videosPerMonth: null, // videos delivered in an average month today
};

// What the money pays for: the four parts, in this order. The colours are a checked
// categorical set (dark surfaces). How much goes to each part, at each end of the raise,
// is in FUND_PLANS below.
export const USE_OF_FUNDS = [
  {
    id: 'studio',
    color: '#0d9488',
    title: 'Studio renovation',
    body: 'Four small filming sets in our office: an office, a home, a cafe corner and a podcast set. No more booking outside locations for everyday shoots.',
  },
  {
    id: 'crew',
    color: '#9887ef',
    title: 'More crews and talent',
    body: 'More filming crews and more talent on our roster, so we can take on more orders at the same time.',
  },
  {
    id: 'marketing',
    color: '#d28e05',
    title: 'Sales and marketing',
    body: 'More budget for the Meta and Google ads that bring in enquiries, and for the sales team that follows them up.',
  },
  {
    id: 'reserve',
    color: '#338ced',
    title: 'Emergency reserve',
    body: 'Cash kept aside, outside the spending plan, for a slow month or a surprise.',
  },
];

// What each end of the raise pays for, so an investor can see what RM100,000 buys and
// what RM200,000 adds. RM amounts from the founder, null until sent: each plan's four
// amounts (keys of USE_OF_FUNDS) add up to its total. `buys` is one short line on what
// that amount makes possible, e.g. 'The studio, one more crew and a three-month
// reserve.' (the second plan's line says what it adds).
export const FUND_PLANS = [
  { total: RAISE.min, studio: null, crew: null, marketing: null, reserve: null, buys: null },
  { total: RAISE.max, studio: null, crew: null, marketing: null, reserve: null, buys: null },
].filter((plan, i, all) => all.findIndex((q) => q.total === plan.total) === i);

// What the next twelve months should show. `target` is the founder's number (for the
// studio, a month), null until sent.
export const MILESTONES = [
  { id: 'studio', title: 'Studio open', body: 'The four sets built and filming every day.', target: null, unit: 'date' }, // target: e.g. 'March 2027'
  { id: 'capacity', title: 'More videos a month', body: 'More crews and sets, so more orders run at the same time.', target: null, unit: 'videos a month' },
  { id: 'clients', title: 'More clients', body: 'Ads and the sales team bring in more paying clients each month.', target: null, unit: 'new clients a month' },
  { id: 'revenue', title: 'Revenue', body: 'Revenue for the twelve months after the investment.', target: null, unit: 'RM' },
];

// Why this founder (the team slide): one or two facts only the founder can give. Null
// until sent; each shows as "Figure to come" until then.
export const FOUNDER_FACTS = [
  { id: 'experience', label: 'Experience in video and marketing', value: null }, // e.g. '9 years'
  { id: 'before', label: 'Before BrandKraf', value: null }, // e.g. 'Producer at a TV production house'
];

// The two ways to invest (the founder has not chosen; the terms are open). Both have the
// same rows in the same order, so the deck can set them side by side.
export const DEAL_OPTIONS = [
  {
    id: 'equity',
    tag: 'Option A',
    title: 'Shares in BrandKraf Sdn Bhd',
    summary: 'You own part of the company and share in its profits and its value, for as long as you hold the shares.',
    rows: [
      ['You get', 'A minority stake, in proportion to what you invest and the value we agree for the company.'],
      ['How you earn', 'Dividends, paid from profits when the company declares them under an agreed policy, and your share of the proceeds if BrandKraf is ever sold.'],
      ['In a bad year', 'No dividend is paid, and the value of your shares can fall.'],
      ['Your way out', 'You keep the shares as long as you like. The agreement can give you the right to sell them to the founder after an agreed period, at a fair value worked out by an agreed method.'],
      ['Suits', 'An investor who wants to grow with the company over the long term.'],
    ],
  },
  {
    id: 'profit-share',
    tag: 'Option B',
    title: 'A profit share for a set period',
    summary: 'You fund the plan and receive an agreed share of the profits for a set period, without owning part of the company for the long term. Our lawyer advises on the right legal form.',
    rows: [
      ['You get', 'An agreed share of the company’s profit for a set period, without owning shares.'],
      ['How you earn', 'Your share of each period’s profit, worked out from the accounts and paid at agreed intervals, for example every quarter. There is no fixed return.'],
      ['In a bad year', 'No profit, no payout. A loss can reduce the capital you get back.'],
      ['Your way out', 'At the end of the set period. The agreement sets what happens to your capital then: it is not guaranteed.'],
      ['Suits', 'An investor who wants payouts whenever the company makes a profit, and a clear end date. If you prefer, we ask a Shariah adviser whether it can be structured as a mudharabah.'],
    ],
  },
];

// How the investor is kept informed (both options).
export const REPORTING = [
  { id: 'monthly', when: 'Every month', what: 'A report: revenue, profit, cash in the bank, orders and videos delivered.' },
  { id: 'quarterly', when: 'Every quarter', what: 'A review meeting with the founder: results, plans and anything you want to ask.' },
  { id: 'yearly', when: 'Every year', what: 'The company’s accounts.' },
  { id: 'anytime', when: 'Any time', what: 'Visit the office and the studio, and see the work being made.' },
];

// The risks an investor should weigh, and what BrandKraf does about each.
export const RISKS = [
  {
    id: 'spend',
    risk: 'Businesses cut marketing in a slow economy.',
    answer: 'Our packages are one-off and priced for SMEs, from RM1,799, and we work for brands in many industries, not one.',
  },
  {
    id: 'concentration',
    risk: 'Too much revenue from one client.',
    answer: 'We serve many small and mid-sized clients: 200+ brands so far.',
    figure: { key: 'topClientShare', label: 'Our largest client', unit: 'of revenue' },
  },
  {
    id: 'key-person',
    risk: 'The business depends on the founder.',
    answer: 'A team runs the work: an operations manager, project managers, a chief videographer, a chief editor and a sales manager.',
    figure: { key: 'salesWithoutFounder', label: 'Sales the team closed without the founder', unit: 'in the last 12 months' },
  },
  {
    id: 'ai',
    risk: 'AI changes how videos are made.',
    answer: 'AI tools make editing faster, which can lower our cost per video. Brands still want real people their customers trust on camera, and AI-driven marketing is already one of our services.',
  },
  {
    id: 'renovation',
    risk: 'The studio costs more than planned.',
    answer: 'Fixed quotes before work starts, spending in stages, and the reserve for a surprise.',
  },
  {
    id: 'visibility',
    risk: 'Not knowing how your money is doing.',
    answer: 'A report every month, a review every quarter, the accounts every year, and an open door.',
  },
];

// The next steps, after this presentation.
export const NEXT_STEPS = [
  { title: 'A first conversation', body: 'A call, or a visit to our office in Cheras to meet the team.' },
  { title: 'The numbers', body: 'We share our accounts and bank statements, so you can check every figure.' },
  { title: 'The terms', body: 'We choose the option that suits you, shares or a profit share, and agree the terms.' },
  { title: 'Paperwork and start', body: 'BrandKraf Sdn Bhd is set up and the business moves into it at a fair value. A lawyer drafts the agreement, the money goes into the company’s own account, and the studio work begins.' },
];

// Investor questions, answered (the appendix).
export const FAQS = [
  {
    q: 'Is BrandKraf a registered business?',
    a: 'Yes. BrandKraf is an enterprise registered with SSM (JR0165290-W). For this investment we will set up BrandKraf Sdn Bhd, a private limited company, so the money, the accounts and your rights sit in a company.',
  },
  {
    q: 'Do I need to help run the business?',
    a: 'No. You invest; the founder and the team run the business. You get a report every month and a review every quarter, and you are welcome to visit any time.',
  },
  {
    q: 'How do I earn a return?',
    a: 'With shares (option A), from dividends, paid only from profits, and your share of the company’s value. With a profit share (option B), from an agreed share of each period’s profit, for a set period. Neither option has a fixed return. The details go into the agreement.',
  },
  {
    q: 'Is my money guaranteed?',
    a: 'No. Returns come from BrandKraf’s profits, so they rise and fall with the business, and as with any business investment your capital is at risk. We keep a cash reserve and report every month, so you always know where things stand.',
  },
  {
    q: 'How do I get my money back?',
    a: 'Exit options are limited, and the agreement sets them out. With a profit share, it sets what happens to your capital at the end of the period: it is not guaranteed. With shares, you can sell them, for example to the founder after an agreed period, at a fair value worked out by an agreed method.',
  },
  {
    q: 'How much can I invest?',
    a: `We are raising ${raiseText()} in total, from one or two investors. Tell us the amount you have in mind and we will work out the terms together.`,
  },
  {
    q: 'Can I check the numbers before I decide?',
    a: 'Yes. After a first conversation we share our accounts and bank statements.',
  },
  {
    q: 'Where are your clients?',
    a: 'Across Peninsular Malaysia. Our crews travel to shoot at the client’s premises when a shoot needs it.',
  },
  {
    q: 'Can the profit share follow Shariah principles?',
    a: 'We can ask a Shariah adviser to structure it as a mudharabah: you provide the capital, BrandKraf runs the business, and profit is shared in a ratio agreed at the start. In a mudharabah, a loss falls on the capital unless it comes from the manager’s misconduct, negligence or breach of the agreement. We would only call it Shariah-compliant once the adviser approves it in writing.',
  },
];

// Where the facts and prices come from (the appendix lists them, numbered in this
// order, which follows the order they first appear in the deck). `note` flags anything
// an investor should weigh: a secondary source, a seller's own page, or a study a
// platform paid for. Market facts checked 17 Dec 2026.
export const SOURCES = {
  creamatch: {
    label: 'Creamatch, pricing: RM5,400 for 30 videos, each by its own creator, before 8% SST',
    date: 'read 17 Dec 2026',
    url: 'https://www.crea-match.com/pricing',
    note: 'The seller’s own page. One-off packages.',
  },
  swifty: {
    label: 'Swifty Agency, packages: RM6,000 for 30 videos by 8 to 10+ creators, before SST and transport',
    date: 'read 17 Dec 2026',
    url: 'https://agency.swifty.my/eng',
    note: 'The seller’s own page. A sale price (RM9,000 before the discount).',
  },
  hashmeta: {
    label: 'Hashmeta Malaysia, video marketing agency: RM3,500 a month for 12 short-form videos, before SST',
    date: 'read 17 Dec 2026',
    url: 'https://hashmeta.com/my/video-marketing-agency-malaysia',
    note: 'The agency’s own page. A monthly package that also covers posting and a monthly report.',
  },
  msmeCount2025: {
    label: 'Bernama: Govt shifts focus to scaling up MSMEs after resilient 2025 (SME Corp, MSME Performance 2025 briefing)',
    date: '31 Jul 2026',
    url: 'https://www.bernama.com/en/news.php?id=2588561',
    note: 'Figure given by the minister at the SME Corp briefing. DOSM census detail for 2025 is due in April 2027.',
  },
  dosmMsme2025: {
    label: 'DOSM, MSMEs Performance 2025',
    date: '30 Jul 2026',
    url: 'https://www.dosm.gov.my/portal-main/release-content/micro-small--medium-enterprises-msmes-performance-2025',
  },
  datareportal: {
    label: 'DataReportal, Digital 2027: Malaysia',
    date: '5 Nov 2026',
    url: 'https://datareportal.com/reports/digital-2027-malaysia',
  },
  tiktok: {
    label: 'TikTok Newsroom, Malaysia socioeconomic impact report (Kearney)',
    date: '10 Mar 2026',
    url: 'https://newsroom.tiktok.com/beyond-the-scroll-tiktoks-malaysia-socioeconomic-impact-report-reveals-rm20-billion-boost-to-the-digital-economy?lang=en-MY',
    note: 'Commissioned by TikTok.',
  },
  magna: {
    label: 'Marketech APAC, Kenanga citing MAGNA: Malaysia adex growth continues to favour digital',
    date: '9 Jan 2026',
    url: 'https://marketech-apac.com/malaysia-adex-growth-continues-to-favour-digital-as-traditional-media-face-ongoing-pressure/',
    note: 'Secondary source (a broker quoting MAGNA).',
  },
  msaAdex2025: {
    label: 'MSA, Malaysian Digital ADEX Report FY2025 (with MAA and MDA)',
    date: 'Aug 2026',
    url: 'https://mymsa.org/wp-content/uploads/2026/08/MALAYSIAN-DIGITAL-ADEX-REPORT_FY-2025.pdf',
    note: 'Reported by 21 media agencies, about 60% of digital ad spend.',
  },
  nielsen: {
    label: 'Kenanga Research, Media sector update: CY25 adex (Nielsen data)',
    date: '28 Jan 2026',
    url: 'https://www.kenanga.com.my/wp-content/uploads/2026/01/Media-260128-SU-Kenanga.pdf',
  },
  economySea2025: {
    label: 'Google, e-Conomy SEA 2025 report summary',
    date: '11 Nov 2025',
    url: 'https://blog.google/around-the-globe/google-asia/sea-economy-2025/',
  },
  economySea2026: {
    label: 'Google, Temasek and Bain, e-Conomy SEA 2026: Malaysia',
    date: 'Oct 2026',
    url: 'https://services.google.com/fh/files/misc/malaysia_e_conomy_sea_2026_report.pdf',
  },
  cultCreative: {
    label: 'Vulcan Post: Cult Creative bags RM500k funding to build a new platform after closing its job portal app',
    date: '4 Jan 2024',
    url: 'https://vulcanpost.com/848582/cult-creative-malaysia-seed-funding-the-hive-southeast-asia',
  },
  mantayay: {
    label: 'Marketing-Interactive: Mantayay secures US$5m (led by Kairous Capital)',
    date: '12 Nov 2025',
    url: 'https://www.marketing-interactive.com/mantayay-secures-us-5m-says-ai-will-boost-creation-without-replacing-creators',
  },
  fabulate: {
    label: 'Marketing-Interactive: Fabulate raises AU$4.5m',
    date: '10 Aug 2026',
    url: 'https://www.marketing-interactive.com/fabulate-raises-4-5m-at-84-5m-valuation-to-fuel-apac-expansion',
  },
};

// The market, in four facts (the problem slide).
export const MARKET_FACTS = [
  { value: 'Nearly 1.3m', label: 'MSMEs in Malaysia, 96% of all businesses (2025)', sources: ['msmeCount2025'] },
  { value: '39.7%', label: 'of Malaysia’s GDP comes from MSMEs, and 48.7% of its jobs (2025)', sources: ['dosmMsme2025'] },
  { value: '98.3%', label: 'of Malaysians are online: 35.9 million internet users (2026)', sources: ['datareportal'] },
  { value: '1.8m', label: 'Malaysian businesses sell on TikTok Shop (2025)', sources: ['tiktok'] },
];

// Why now (the why-now slide). `meter`: a share of 100, drawn as a bar.
export const WHY_NOW = [
  {
    id: 'digital',
    title: 'Ad money has moved online',
    meters: [
      { label: '2024', value: 77 },
      { label: '2029 forecast', value: 85, forecast: true },
    ],
    caption: 'Digital’s share of Malaysian ad spend.',
    sources: ['magna'],
  },
  {
    id: 'social',
    title: 'And within digital, to social media',
    body: 'Social media took 46% of agency-reported digital ad spend in 2025, its highest share yet, and video 24%. That spend grew 25%, while ad spend tracked by Nielsen, mostly traditional media, fell 22%.',
    sources: ['msaAdex2025', 'nielsen'],
  },
  {
    id: 'commerce',
    title: 'Shoppers buy where they watch',
    body: 'Video commerce is about a quarter of Southeast Asia’s e-commerce, five times what it was three years ago. Malaysia’s e-commerce is estimated at US$25b in 2026 (+22%), and social commerce “has firmly entered the mainstream”.',
    sources: ['economySea2025', 'economySea2026'],
  },
];

// Companies in the space that investors have backed (the where-we-fit slide). Different
// models from ours, the same demand.
export const COMPARABLES = [
  { name: 'Cult Creative', where: 'Malaysia', model: 'Creator marketplace and agency', raised: 'RM500k seed', from: 'The Hive SEA', when: 'Jan 2024', source: 'cultCreative' },
  { name: 'Mantayay', where: 'Malaysia-born', model: 'TikTok-first media network', raised: 'US$5m', from: 'led by Kairous Capital', when: 'Nov 2025', source: 'mantayay' },
  { name: 'Fabulate', where: 'Australia, now in Malaysia', model: 'Creator marketing platform', raised: 'AU$4.5m', from: '', when: 'Aug 2026', source: 'fabulate' },
];

// Published prices for short videos with real people on camera, from each seller's own
// website (read 17 Dec 2026, all before 8% SST), for the where-we-fit chart. Per video =
// price / videos. Like for like where possible: the two creator-video sellers' 30-video
// packages (the cheapest per video we found), and the agency the problem slide quotes.
// The deck compares them with our 30-video package only: "less than half" holds for 30
// and 90 videos, not for our 15-video package (RM120 against RM180 is two-thirds).
// What each includes differs (see the where-we-fit notes): say so wherever the chart is.
export const PRICE_BENCHMARKS = [
  { id: 'creamatch', name: 'Creamatch', kind: 'creator platform', videos: 30, price: 5400, terms: 'one-off', source: 'creamatch' },
  { id: 'swifty', name: 'Swifty Agency', kind: 'creator videos', videos: 30, price: 6000, terms: 'one-off', source: 'swifty' },
  { id: 'hashmeta', name: 'Hashmeta', kind: 'agency', videos: 12, price: 3500, terms: 'a month', source: 'hashmeta' },
];

// Price per video of a benchmark, rounded to the ringgit.
export const benchmarkPerVideo = (b) => Math.round(b.price / b.videos);

// The cheapest published price per video among the benchmarks.
export const BENCHMARK_FLOOR = Math.min(...PRICE_BENCHMARKS.map(benchmarkPerVideo));

// The slides, in order: the page's section ids and the agenda's titles. Fifteen make the
// presentation; `appendix` ones follow it for anyone who wants more.
export const PITCH_SLIDES = [
  { id: 'cover', title: 'Cover' },
  { id: 'snapshot', title: 'The short version' },
  { id: 'problem', title: 'The problem' },
  { id: 'why-now', title: 'Why now' },
  { id: 'solution', title: 'What we sell' },
  { id: 'results', title: 'Client results' },
  { id: 'traction', title: 'The numbers' },
  { id: 'growth-engine', title: 'How we win clients' },
  { id: 'where-we-fit', title: 'Where we fit' },
  { id: 'team', title: 'The team' },
  { id: 'studio', title: 'The studio plan' },
  { id: 'use-of-funds', title: 'Use of funds' },
  { id: 'deal', title: 'Two ways to invest' },
  { id: 'risks', title: 'Risks and reporting' },
  { id: 'next-steps', title: 'Next steps' },
  { id: 'work', title: 'Appendix: our work', appendix: true },
  { id: 'faq', title: 'Appendix: investor questions', appendix: true },
  { id: 'sources', title: 'Appendix: sources', appendix: true },
];

// The WhatsApp message an investor sends from the deck.
export function investorMessage(name) {
  const who = name ? `This is ${name}. ` : '';
  return `Hi BrandKraf, ${who}I've gone through your investor presentation and I'd like to talk to the founder about investing.`;
}
