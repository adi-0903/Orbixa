export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 49,
    yearlyPrice: 588,
    seatLimit: 50,
    storageQuotaGb: 100,
    tagline: 'Flat price for small teams — up to 50 users included.',
    features: [
      'Up to 50 users included',
      '100 GB encrypted file storage',
      'Google & Microsoft SSO',
      '90-day message retention',
      'Standard email support',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    monthlyPrice: 149,
    yearlyPrice: 1490,
    yearlyPromo: '2 Months Free',
    seatLimit: 250,
    storageQuotaGb: 500,
    popular: true,
    tagline: 'Best value flat plan — up to 250 users included.',
    features: [
      'Up to 250 users included',
      '500 GB encrypted file storage',
      'Custom retention & MFA rules',
      'Phone screenshot & biometric locks',
      'Full activity log exports & priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    isCustom: true,
    seatLimit: null,
    storageQuotaGb: null,
    tagline: 'Tailored pricing and dedicated setup for larger teams.',
    features: [
      'Unlimited team members',
      'Custom encrypted storage (1 TB+)',
      'Dedicated data residency region',
      'Custom security review & uptime SLA',
      '24/7 direct phone & dedicated account lead',
    ],
  },
];

export const INITIAL_INVOICES = [];

export const WORKSPACE = {
  name: '',
  slug: '',
  domain: '',
  url: '',
  logoUrl: null,
  address: {
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
  },
  companyPhone: '',
  ownerPhone: '',
  billingEmail: '',
  taxId: '',
  orgId: '',
  rootKey: '',
  createdAt: '',
  rlsMode: 'FORCED',
  industry: '',
  region: '',
  teamSize: '',
  planId: 'starter',
  billingCycle: 'yearly',
  planLabel: 'Starter Plan',
  planPrice: '$588 / year',
  seatLimit: 50,
  storageQuotaGb: 100,
  storageUsedGb: 0,
  nextBillingDate: '—',
  auditCheckpoints: 0,
  lastVerifiedText: 'Not verified yet',
  txtToken: '',
};

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', group: 'main', ownerOnly: false },
  { id: 'people', label: 'People & Teams', group: 'main', ownerOnly: false },
  { id: 'channels', label: 'Channels & Updates', group: 'main', ownerOnly: false },
  { id: 'security', label: 'Security & Rules', group: 'owner', ownerOnly: true },
  { id: 'activity', label: 'Activity Log', group: 'owner', ownerOnly: true },
  { id: 'settings', label: 'Company Settings', group: 'owner', ownerOnly: true },
];

export const INITIAL_DEPARTMENTS = [];

export const INITIAL_EMPLOYEES = [];

export const INITIAL_CSV_ROWS = [];

export const INITIAL_CHANNELS = [];

export const INITIAL_ANNOUNCEMENTS = [];

export const INITIAL_ENDPOINTS = [];

export const INITIAL_AUDIT_LOGS = [];
