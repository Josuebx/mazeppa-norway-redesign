// Same menu structure as mazeppagroup.com.
// Only "Solutions" and "About" are built as pages in this concept;
// every other entry is intentionally left without a link (href: null).

export type NavChild = { label: string; href: string | null; note?: string };
export type NavItem = {
  label: string;
  href: string | null;
  intro?: string;
  children?: NavChild[];
};

export const NAV: NavItem[] = [
  {
    label: 'Solutions',
    href: '/solutions',
    intro: 'Two proven ERP platforms. One partner who knows manufacturing.',
    children: [
      {
        label: 'Infor LN - CloudSuite Industrial Enterprise',
        href: '/solutions#infor-ln',
        note: 'Purpose-built cloud ERP for industrial manufacturing.',
      },
      {
        label: 'RamBase Cloud ERP',
        href: '/solutions#rambase',
        note: 'Full control across the value chain, from sales to delivery.',
      },
    ],
  },
  {
    label: 'Industries',
    href: null,
    intro: 'Manufacturing companies operating in complex, project-based environments.',
    children: [
      { label: 'Aerospace and Defense', href: null },
      { label: 'High Tech and Electronics', href: null },
      { label: 'Industrial Manufacturing', href: null },
      { label: 'Marine & Offshore', href: null },
    ],
  },
  {
    label: 'About',
    href: '/about',
    intro: 'Industry specialists since 1998.',
    children: [
      { label: 'About Mazeppa', href: '/about', note: 'Our story, people and the move from ERP to ERX.' },
      { label: 'Markets and Locations', href: '/about#offices', note: 'Oslo, Bryne, Odense, Prague and Warszawa.' },
      { label: 'The How / Our Method', href: '/about#method', note: 'Four steps from first analysis to life after go-live.' },
    ],
  },
  {
    label: 'Career',
    href: null,
    intro: 'Get to know our people and discover opportunities to grow with us.',
    children: [
      { label: 'Careers at Mazeppa', href: null },
      { label: 'Open Positions', href: null },
    ],
  },
  {
    label: 'News',
    href: null,
    intro: 'Latest insights and success stories.',
    children: [
      { label: 'News & Insights', href: null },
      { label: 'Client Stories', href: null },
    ],
  },
];

export const OFFICES = [
  { city: 'Oslo', country: 'Norway', lines: ['Stortorvet 7', '0155 Oslo'], hq: true },
  { city: 'Bryne', country: 'Norway', lines: ['Jæren, Rogaland'] },
  { city: 'Odense', country: 'Denmark', lines: ['Kochsgade 31 D', '5000 Odense'] },
  { city: 'Prague', country: 'Czech Republic', lines: ['Aviatická 1092/8', '16100 Prague'] },
  { city: 'Warszawa', country: 'Poland', lines: ['Spaces Marszałkowska', 'ul. Marszałkowska 126/134', '00-008 Warszawa'] },
];

export const MEETING_URL = 'https://mazeppagroup.pipedrive.com/scheduler/1eEywzS8/meeting-with-mazeppa';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/mazeppa-as';
