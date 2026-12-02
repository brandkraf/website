// BrandKraf team — shared by the About page team section and the /ugc-landing-page ads page.

export const FOUNDER = {
  name: 'Muhammad Marzuk',
  role: 'Founder & CEO',
  image: '/team/founder.webp',
};

// Grouped by department for a tidy, scannable org structure.
export const TEAM_GROUPS = [
  {
    department: 'Leadership & Management',
    members: [
      { name: 'Wan Marzuki', role: 'Marketing Head', image: '/team/wan-marzuki.webp' },
      { name: 'Norafieza', role: 'Operation Manager', image: '/team/norafieza.webp' },
      { name: 'Razali Gany', role: 'Public Relations Head', image: '/team/razali-gany.webp' },
      { name: 'Wan Shahid', role: 'Team Leader', image: '/team/wan-shahid.webp' },
      { name: 'Muhd Shauqi', role: 'Project Manager', image: '/team/muhd-shauqi.webp' },
      { name: 'Muhd Najmi', role: 'Project Manager', image: '/team/muhd-najmi.webp' },
    ],
  },
  {
    department: 'Creative & Production',
    members: [
      { name: 'Ahmad Harith', role: 'Chief Videographer', image: '/team/ahmad-harith.webp' },
      { name: 'Muhd Haziq', role: 'Chief Editor', image: '/team/muhd-haziq.webp' },
      { name: 'Luqman', role: 'Videographer', image: '/team/luqman.webp' },
      { name: 'Daniel Dean', role: 'Editor', image: '/team/daniel-dean.webp' },
      { name: 'Marsukka', role: 'Web Developer', image: '/team/marsukka.webp' },
    ],
  },
  {
    department: 'Sales',
    members: [
      { name: 'Nor Farzana', role: 'Sales Manager', image: '/team/nor-farzana.webp' },
      { name: 'Muhd Farik', role: 'Sales Executive', image: '/team/muhd-farik.webp' },
      { name: 'Puteri Intan', role: 'Sales Executive', image: '/team/puteri-intan.webp' },
    ],
  },
];

// Department labels shown in BM (roles stay as-is — they are proper job titles).
export const DEPARTMENT_MS = {
  'Leadership & Management': 'Kepimpinan & Pengurusan',
  'Creative & Production': 'Kreatif & Pengeluaran',
  Sales: 'Jualan',
};

// Everyone, founder included.
export const TEAM_SIZE = 1 + TEAM_GROUPS.reduce((n, g) => n + g.members.length, 0);

export const findMember = (name) =>
  name === FOUNDER.name ? FOUNDER : TEAM_GROUPS.flatMap((g) => g.members).find((m) => m.name === name);
