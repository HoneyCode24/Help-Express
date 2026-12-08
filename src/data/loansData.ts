export interface BankingPartner {
  id: string;
  name: string;
  shortTag: string;
  accentColor: string;
}

export interface LoanChapter {
  id: string;
  number: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  startingRate: string;
  maxFunding: string;
  turnaround: string;
  highlights: string[];
  defaultAmount: number;
  defaultRate: number;
  defaultTenureYears: number;
}

export interface ClientExperience {
  id: string;
  author: string;
  quote: string;
}

export const BANKING_PARTNERS: BankingPartner[] = [
  { id: 'pnb', name: 'Punjab National Bank', shortTag: 'pnb', accentColor: '#A20A3A' },
  { id: 'idfc', name: 'IDFC FIRST Bank', shortTag: 'IDFC FIRST Bank', accentColor: '#9D1D27' },
  { id: 'bandhan', name: 'Bandhan Bank', shortTag: 'Bandhan Bank', accentColor: '#D71920' },
  { id: 'smfg', name: 'SMFG India Credit', shortTag: 'SMFG IndiaCredit', accentColor: '#006837' },
  { id: 'chola', name: 'Cholamandalam', shortTag: 'Chola', accentColor: '#004A8F' },
  { id: 'piramal', name: 'Piramal Finance', shortTag: 'Piramal Finance', accentColor: '#F26522' },
  { id: 'icici-hfc', name: 'ICICI HFC', shortTag: 'ICICI HFC', accentColor: '#B02A30' },
  { id: 'kotak', name: 'Kotak Mahindra Bank', shortTag: 'kotak', accentColor: '#ED1C24' },
  { id: 'axis', name: 'Axis Bank', shortTag: 'AXIS BANK', accentColor: '#97144D' },
  { id: 'finnable', name: 'Finnable', shortTag: 'FINNABLE', accentColor: '#0F62FE' },
  { id: 'tata', name: 'Tata Capital', shortTag: 'TATA CAPITAL', accentColor: '#1E5CA8' },
];

export const LOAN_CHAPTERS: LoanChapter[] = [
  {
    id: 'personal-loan',
    number: '01',
    titleLine1: 'Personal',
    titleLine2: 'Loan',
    description: 'For weddings, medical needs, education or personal milestones.',
    startingRate: '10.49%',
    maxFunding: 'Up to ₹40L',
    turnaround: '24–48 Hrs',
    highlights: [
      'Zero collateral required',
      '11-bank rate screening with 1 soft check',
      'Flexible 12m to 60m repayment options',
    ],
    defaultAmount: 500000,
    defaultRate: 12,
    defaultTenureYears: 5,
  },
  {
    id: 'business-loan',
    number: '02',
    titleLine1: 'Business',
    titleLine2: 'Loan',
    description: 'For working capital, stock, machinery or Selaqui MSME expansion.',
    startingRate: '11.25%',
    maxFunding: 'Up to ₹2 Cr',
    turnaround: '48–72 Hrs',
    highlights: [
      'GST & banking turnover based sanction',
      'Term loan & overdraft structures',
      'Dedicated industrial & trader desk',
    ],
    defaultAmount: 1500000,
    defaultRate: 13.5,
    defaultTenureYears: 4,
  },
  {
    id: 'home-loan',
    number: '03',
    titleLine1: 'Home',
    titleLine2: 'Loan',
    description: 'To buy, build, renovate a home or transfer an existing balance.',
    startingRate: '8.40%',
    maxFunding: 'Up to ₹5 Cr',
    turnaround: '4–6 Days',
    highlights: [
      'Up to 90% property cost funding',
      'Seamless high-rate balance transfers',
      'Doorstep legal & valuation coordination',
    ],
    defaultAmount: 3500000,
    defaultRate: 8.6,
    defaultTenureYears: 20,
  },
  {
    id: 'lap',
    number: '04',
    titleLine1: 'Loan Against',
    titleLine2: 'Property',
    description: 'Raise high-value capital against a house, shop or commercial plot.',
    startingRate: '9.25%',
    maxFunding: 'Up to ₹10 Cr',
    turnaround: '5–7 Days',
    highlights: [
      'Up to 75% market property LTV',
      'Long tenures up to 15 years for low EMIs',
      'Residential, commercial & industrial assets',
    ],
    defaultAmount: 5000000,
    defaultRate: 9.5,
    defaultTenureYears: 12,
  },
];

export const CLIENT_EXPERIENCES: ClientExperience[] = [
  {
    id: 'c1',
    author: 'RAHUL SHARMA',
    quote:
      'Mujhe apne business loan ke liye bahut hi kam samay mein aur bina kisi pareshani ke funding mil gayi. Help Express ki team ka support shandar tha!',
  },
  {
    id: 'c2',
    author: 'PRIYA VERMA',
    quote:
      'Apne ghar ke liye Home Loan lena bahut aasaan ho gaya inki wajah se. Har ek step par transparent guidance mili. Highly recommended!',
  },
  {
    id: 'c3',
    author: 'AMIT PATEL',
    quote:
      'Fast loan approval aur best interest rates ke liye yeh sabse best platform hai. Thank you team!',
  },
];
