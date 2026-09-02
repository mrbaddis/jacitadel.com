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
    label: 'Head Office',
    members: [
      { name: 'Margaret Thompson', role: 'General Manager', phone: '(876) 979-9590', email: 'm.thompson@jacitadel.com' },
      { name: 'Robert Clarke', role: 'Claims Manager', phone: '(876) 979-9590', email: 'r.clarke@jacitadel.com' },
      { name: 'Sandra Morrison', role: 'Broking Manager', phone: '(876) 979-9590', email: 's.morrison@jacitadel.com' },
      { name: 'Kevin Williams', role: 'Accounts Manager', phone: '(876) 979-9590', email: 'k.williams@jacitadel.com' },
      { name: 'Diana Reid', role: 'Customer Service Officer', phone: '(876) 979-9590', email: 'd.reid@jacitadel.com' },
      { name: 'Paulette Brown', role: 'Customer Service Officer', phone: '(876) 979-9590', email: 'p.brown@jacitadel.com' },
      { name: 'Andrew Levy', role: 'Customer Service Officer', phone: '(876) 979-9590', email: 'a.levy@jacitadel.com' },
      { name: 'Natalie Grant', role: 'Customer Service Officer', phone: '(876) 979-9590', email: 'n.grant@jacitadel.com' },
      { name: 'Omar Watson', role: 'Customer Service Officer', phone: '(876) 979-9590', email: 'o.watson@jacitadel.com' },
      { name: 'Simone Blake', role: 'Claims Officer', phone: '(876) 979-9590', email: 's.blake@jacitadel.com' },
      { name: 'Anthony Davis', role: 'Claims Officer', phone: '(876) 979-9590', email: 'a.davis@jacitadel.com' },
      { name: 'Tracey-Ann Hall', role: 'Claims Officer', phone: '(876) 979-9590', email: 't.hall@jacitadel.com' },
      { name: 'Michelle Henry', role: 'Insurance Broker', phone: '(876) 979-9590', email: 'm.henry@jacitadel.com' },
      { name: 'Damian Scott', role: 'Insurance Broker', phone: '(876) 979-9590', email: 'd.scott@jacitadel.com' },
      { name: 'Kerisha Powell', role: 'Insurance Broker', phone: '(876) 979-9590', email: 'k.powell@jacitadel.com' },
      { name: 'Juliet Cunningham', role: 'Senior Accounts Officer', phone: '(876) 979-9590', email: 'j.cunningham@jacitadel.com' },
      { name: 'Bryan Fletcher', role: 'Accounts Officer', phone: '(876) 979-9590', email: 'b.fletcher@jacitadel.com' },
      { name: 'Renee Campbell', role: 'Accounts Officer', phone: '(876) 979-9590', email: 'r.campbell@jacitadel.com' },
      { name: 'Claudette James', role: 'Administrative Assistant', phone: '(876) 979-9590', email: 'c.james@jacitadel.com' },
      { name: 'Dwayne Morgan', role: 'Sales Representative', phone: '(876) 979-9590', email: 'd.morgan@jacitadel.com' },
    ],
  },
  {
    id: 'tab-lucea',
    label: 'Lucea',
    members: [
      { name: 'Yvonne Sterling', role: 'Branch Representative', phone: '(876) 917-7224', email: 'y.sterling@jacitadel.com' },
      { name: 'Marcus Reid', role: 'Branch Representative', phone: '(876) 917-7236', email: 'm.reid@jacitadel.com' },
    ],
  },
  {
    id: 'tab-browns',
    label: "Brown's Town",
    members: [
      { name: 'Alicia Brown', role: 'Branch Representative', phone: '(876) 956-3136', email: 'a.brown@jacitadel.com' },
      { name: 'Courtney Lewis', role: 'Branch Representative', phone: '(876) 956-3137', email: 'c.lewis@jacitadel.com' },
    ],
  },
  {
    id: 'tab-savlamar',
    label: 'Savanna-la-Mar',
    members: [
      { name: 'Stacey Gordon', role: 'Branch Representative', phone: '(876) 918-3120', email: 's.gordon@jacitadel.com' },
      { name: 'Leroy Francis', role: 'Branch Representative', phone: '(876) 918-3120', email: 'l.francis@jacitadel.com' },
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
