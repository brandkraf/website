// Client logos — shared by the homepage logo slider and the /ugc-landing-page ads page.
// These are brands BrandKraf has worked with across all services (not only UGC), so
// pages should present them as "brands we've worked with".
const CDN = 'https://horizons-cdn.hostinger.com/6602f595-c4d7-40bf-a729-a377f9b27c39';

// White transparent silhouette of a logo, for dark backgrounds. Generated from the
// originals (which sit on white boxes) into public/ugc-landing/logos/, same file name
// as .webp. A logo added later without a silhouette falls back to its original.
export const monoLogoUrl = (logo) => `/ugc-landing/logos/${logo.url.split('/').pop().replace(/\.png$/, '.webp')}`;

export const clientLogos = [
  { id: 1, url: `${CDN}/d88b10e3d123a1d831b83172fde9a86f.png`, alt: 'KTM logo' },
  { id: 2, url: `${CDN}/d3fa27bf2552353538a6f925980a6ca4.png`, alt: 'Mitsubishi Corporation logo' },
  { id: 3, url: `${CDN}/356502913d0a76953c35417fd54316e7.png`, alt: 'AIA logo' },
  { id: 4, url: `${CDN}/a410d86aabca88b3b50dee0bb385c1de.png`, alt: 'UMPSA logo' },
  { id: 5, url: `${CDN}/3d81704876f34790615294bef3fbb2f9.png`, alt: 'MYDIN logo' },
  { id: 6, url: `${CDN}/b0520e189fd94f381d66a92648019e1f.png`, alt: 'UPM logo' },
  { id: 7, url: `${CDN}/1a5e9097dbab21f4ee2dfaa14796acf7.png`, alt: 'Rocafé logo' },
  { id: 8, url: `${CDN}/3376f04d5cd283871a2dc874e5069212.png`, alt: 'Mazta Home logo' },
  { id: 9, url: `${CDN}/99b9e9dcb78efb1ce1f4c6a1dd7d0d78.png`, alt: 'Marina Island Pangkor logo' },
  { id: 10, url: `${CDN}/814ec6c881c1ad2a46bbef542c54e4f1.png`, alt: 'Dr. Sonia Qualitas Health Klinik logo' },
  { id: 11, url: `${CDN}/3f519f3ae4def0c6ccdef18f9a032fa9.png`, alt: 'P&GLOW logo' },
  { id: 12, url: `${CDN}/e4dbed8f506a9c978f03512aa8e2f8e4.png`, alt: "Riel'Z logo" },
  { id: 13, url: `${CDN}/fa99c5226a8c3d85cc2778e7e956f1e0.png`, alt: 'Roots Rock Kafe logo' },
  { id: 14, url: `${CDN}/4512b45f5565221c0169050395b002a2.png`, alt: 'Kementerian Pelancongan Seni dan Budaya logo' },
  { id: 15, url: `${CDN}/18dc0fab12e1436252f5e5c40b22e519.png`, alt: 'Stellar Print logo' },
];
