export interface Slide {
  tag: string;
  title: string;
  description: string;
  image: string;
}

export interface Service {
  title: string;
  description: string;
}

export interface WhyCard {
  icon: string;
  title: string;
  description: string;
}

export interface BranchInfo {
  label: string;
  text: string;
}

export interface Branch {
  isHQ: boolean;
  tag: string;
  name: string;
  info: BranchInfo[];
}

export interface StaffMember {
  name: string;
  role: string;
  phone: string;
  email: string;
  dept?: string;
}

export interface TeamTab {
  id: string;
  label: string;
  members: StaffMember[];
}

export const slides: Slide[] = [
  {
    tag: 'Auto Insurance',
    title: 'Drive with Confidence',
    description: 'Comprehensive motor vehicle coverage for every road ahead.',
    image: '/assets/hero-slider/car.jpg',
  },
  {
    tag: 'Property Insurance',
    title: "Protect What You've Built",
    description: 'Home and business property coverage for peace of mind.',
    image: '/assets/hero-slider/home.jpg',
  },
  {
    tag: 'Health Insurance',
    title: 'Your Health, Our Priority',
    description: 'Quality health coverage that keeps you and your family protected.',
    image: '/assets/hero-slider/typing.jpg',
  },
  {
    tag: 'Group Personal Accident',
    title: 'Protect Your Entire Team',
    description: 'Group accident coverage for businesses of all sizes.',
    image: '/assets/hero-slider/people-at-table.jpg',
  },
  {
    tag: 'Liability Insurance',
    title: 'Shield Your Assets',
    description: 'Liability coverage that protects you from unexpected legal costs.',
    image: '/assets/hero-slider/shild.jpg',
  },
];

export const services: Service[] = [
  {
    title: 'Property Insurance',
    description: 'Protect your home, business and everything in between.',
  },
  {
    title: 'Liability Insurance',
    description: 'Coverage that keeps your assets safe from legal risks.',
  },
  {
    title: 'Health Insurance',
    description: 'Your health, your wealth — covered with care.',
  },
  {
    title: 'Group Personal Accident',
    description: 'Protecting your team when life takes unexpected turns.',
  },
  {
    title: 'Auto Insurance',
    description: "Drive with confidence — we've got you covered.",
  },
];

export const whyCards: WhyCard[] = [
  {
    icon: '🏛️',
    title: '30+ Years of Trust',
    description: 'Serving Jamaicans since 1996 with integrity and dedication.',
  },
  {
    icon: '📍',
    title: '4 Convenient Locations',
    description: 'Head office in Montego Bay plus 3 parish branches island-wide.',
  },
  {
    icon: '🤝',
    title: 'Personalised Service',
    description: 'Large enough to serve you, small enough to truly know you.',
  },
  {
    icon: '⚡',
    title: 'Fast Claims Support',
    description: 'Our dedicated claims team works to resolve your claims efficiently.',
  },
];

export const branches: Branch[] = [
  {
    isHQ: true,
    tag: 'Head Office',
    name: 'Montego Bay, St. James',
    info: [
      { label: '📍', text: '36-40 Fort Street, Montego Bay, St. James, Jamaica' },
      { label: '📞', text: '(876) 979-9590-1 | (876) 979-6037' },
      { label: '📠', text: 'Fax: (876) 979-3470' },
      { label: '🕑', text: 'Mon–Fri: 8:30am – 4:30pm' },
    ],
  },
  {
    isHQ: false,
    tag: 'Branch',
    name: 'Lucea, Hanover',
    info: [
      { label: '📍', text: 'Suite #5, Uptown Shopping Centre, Mosely Drive, Lucea, Hanover' },
      { label: '📞', text: '(876) 917-7224 | (876) 917-7236' },
      { label: '📠', text: 'Fax: (876) 956-2782' },
      { label: '🕑', text: 'Mon–Fri: 8:30am – 4:30pm' },
    ],
  },
  {
    isHQ: false,
    tag: 'Branch',
    name: "Brown's Town, St. Ann",
    info: [
      { label: '📍', text: "1 Waltham Drive, Brown's Town, St. Ann, Jamaica" },
      { label: '📞', text: '(876) 956-3136-7' },
      { label: '📠', text: 'Fax: (876) 917-6032' },
      { label: '🕑', text: 'Mon–Fri: 8:30am – 4:30pm' },
    ],
  },
  {
    isHQ: false,
    tag: 'Branch',
    name: 'Savanna-la-Mar, Westmoreland',
    info: [
      { label: '📍', text: "Shop #3, Dunbar Mall, Dunbar's River, Savanna-la-Mar, Westmoreland" },
      { label: '📞', text: '(876) 918-3120' },
      { label: '📠', text: 'Fax: (876) 918-3165' },
      { label: '🕑', text: 'Mon–Fri: 8:30am – 4:30pm' },
    ],
  },
];

export const teamTabs: TeamTab[] = [
  {
    id: 'tab-hq',
    label: 'Montego Bay',
    members: [
      { name: 'Janel-Lee Johnson', role: 'Underwriting Supervisor', phone: '(876) 618-5612 ext: 1008', email: 'm.thompson@jacitadel.com' },
      { name: 'Stashana Smith-Dixon', role: 'Receptionist', phone: '(876) 618-5612 ext: 1000', email: 'r.clarke@jacitadel.com' },
      { name: 'Danna Tomlinson', role: 'Underwriting Associate', phone: '(876) 618-5612 ext: 1004', email: 'a.brown@jacitadel.com' },
      { name: 'Lisa Rowe', role: 'Underwriting Associate', phone: '(876) 618-5612 ext: 1002', email: 'a.brown@jacitadel.com' },
      { name: 'Jossette Barker', role: 'Underwriting Associate', phone: '(876) 618-5612 ext: 1006', email: 'a.brown@jacitadel.com' },
      { name: 'Shania James', role: 'Junior Underwriting Clerk', phone: '(876) 618-5612 ext: 1005', email: 'a.brown@jacitadel.com' },
      { name: 'Noah Baugh', role: 'Renewal Clerk', phone: '(876) 618-5612 ext: 1003', email: 'a.brown@jacitadel.com' },
      { name: 'Sashana McBean', role: 'Broking Associate', phone: '(876) 618-5612 ext: 1018', email: 'a.brown@jacitadel.com' },
      { name: 'Tania Tibby', role: 'Broking Associate', phone: '(876) 618-5612 ext: 1017', email: 'a.brown@jacitadel.com' },
      { name: 'Jamila Stewart', role: 'Broking Associate', phone: '(876) 618-5612 ext: 1007', email: 'a.brown@jacitadel.com' },
      { name: 'Ingrid Taylor', role: 'HR Officer', phone: '(876) 618-5612 ext: 1020', email: 'a.brown@jacitadel.com' },
      { name: 'Vanessa Riley', role: 'Broker Manager', phone: '(876) 618-5612 ext: 1015', email: 'a.brown@jacitadel.com' },
      { name: 'David Baugh', role: 'Managing Director', phone: '(876) 618-5612 ext: 1001', email: 'a.brown@jacitadel.com' },
      { name: 'Michael Baugh', role: 'Marketing/Sales Director', phone: '(876) 618-5612', email: 'a.brown@jacitadel.com' },
      { name: 'Dermoth Haughton', role: 'Financial Controller', phone: '(876) 618-5612 ext: 1012', email: 'a.brown@jacitadel.com' },
      { name: 'Earl Murray', role: 'Account/Sales Executive', phone: '(876) 618-5612 ext: 1016', email: 'a.brown@jacitadel.com' },
      { name: 'Maxine Gordon', role: 'Claims Supervisor', phone: '(876) 618-5612 ext: 1010', email: 'a.brown@jacitadel.com' },
      { name: 'Nellie Jackson-Shaw', role: 'Claims Associate', phone: '(876) 618-5612 ext: 1011', email: 'a.brown@jacitadel.com' },
      { name: 'Nadia Shaw', role: 'Claims Associate', phone: '(876) 618-5612 ext: 1009', email: 'a.brown@jacitadel.com' },
      { name: 'Anneita Lawrence', role: 'Internal Auditor', phone: '(876) 618-5612 ext: 1014', email: 'a.brown@jacitadel.com' },
      { name: 'Jevaughn Brown', role: 'Receivables Clerk', phone: '(876) 618-5612 ext: 1013', email: 'a.brown@jacitadel.com' },
      { name: 'Terry-Ann Bucknor', role: 'Cashier', phone: '(876) 618-5612 ext: 1019', email: 'a.brown@jacitadel.com' },
    ],
  },
  {
    id: 'tab-lucea',
    label: 'Lucea',
    members: [
      { name: 'Daureen Anderson', role: 'Branch Supervisor', phone: '(876) 917-7224 ext: 1061', email: 'y.sterling@jacitadel.com' },
      { name: 'Vanessa Linton', role: 'Underwriting Associate', phone: '(876) 917-7236 ext: 1062', email: 'm.reid@jacitadel.com' },
    ],
  },
  {
    id: 'tab-browns',
    label: "Brown's Town",
    members: [
      { name: 'Moy Carter', role: 'Branch Supervisor', phone: '(876) 618-5612 ext: 1041', email: 'a.brown@jacitadel.com' },
      { name: 'Alexander Shaw', role: 'Underwriting Associate', phone: '(876) 618-5612 ext: 1042', email: 'c.lewis@jacitadel.com' },
    ],
  },
  {
    id: 'tab-savlamar',
    label: 'Savanna-la-Mar',
    members: [
      { name: 'Eton Saunders', role: 'Branch Supervisor', phone: '(876) 876-618-5612 ext: 1051', email: 's.gordon@jacitadel.com' },
      { name: 'Tamia Garwood', role: 'Underwriting Associate', phone: '(876) 876-618-5612 ext: 1052', email: 'l.francis@jacitadel.com' },
    ],
  },
];

export const branchOptions = [
  'Montego Bay (Head Office)',
  'Lucea',
  "Brown's Town",
  'Savanna-la-Mar',
];

export const serviceOptions = [
  'Property Insurance',
  'Liability Insurance',
  'Health Insurance',
  'Group Personal Accident',
  'Auto Insurance',
  'Other',
];

export const chatQuickReplies = [
  { label: '📋 Get a Quote', key: 'get a quote' },
  { label: '📋 Make a Claim', key: 'make a claim' },
  { label: '📍 Find a Branch', key: 'find a branch' },
  { label: '📞 Speak to an Agent', key: 'speak to an agent' },
];

export const botReplies: Record<string, string> = {
  'get a quote':
    "Great! Please fill in our <a href='#contact'>contact form</a> and a broker will reach out to you shortly.",
  'make a claim':
    'To make a claim, please call us at (876) 979-9590 or visit your nearest branch. Our claims team is ready to assist.',
  'find a branch':
    "We have 4 locations: Head Office in Montego Bay, and branches in Lucea, Brown's Town, and Savanna-la-Mar. <a href='#branches'>View all branches ↗</a>",
  'speak to an agent':
    'You can reach our agents at (876) 979-9590-1 or (876) 979-6037, Monday–Friday 8:30am–4:30pm.',
};

export const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80';
