export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Buy', to: '/buy' },
  { label: 'Sell', to: '/sell' },
  { label: 'Repair', to: '/repair' },
  { label: 'Store Locator', to: '/stores' },
  { label: 'About', to: '/about' },
];

export const TRUST_BENEFITS = [
  {
    id: 'warranty',
    icon: 'ShieldCheck',
    title: '6 Months - 12 Months',
    subtitle: 'Warranty',
    caption: 'Quality you can trust',
  },
  {
    id: 'returns',
    icon: 'RefreshCw',
    title: '7 Days',
    subtitle: 'Easy Return',
    caption: 'Hassle free exchange',
  },
  {
    id: 'payments',
    icon: 'Truck',
    title: '100% Safe',
    subtitle: '& Secure Payments',
    caption: 'Multiple payment options',
  },
  {
    id: 'support',
    icon: 'Headset',
    title: 'Expert Support',
    subtitle: '',
    caption: 'Always here to help',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'genuine',
    icon: 'ShieldCheck',
    title: 'Genuine Products',
    description: '100% tested & verified',
  },
  {
    id: 'prices',
    icon: 'Tag',
    title: 'Best Prices',
    description: 'Get more value for your device.',
  },
  {
    id: 'sustainable',
    icon: 'Recycle',
    title: 'Sustainable Choice',
    description: 'Reduce e-waste, build a greener future.',
  },
  {
    id: 'hassle-free',
    icon: 'Headset',
    title: 'Hassle-Free Experience',
    description: 'From buying to after-sales.',
  },
];

export const SELL_STEPS = [
  {
    step: 1,
    title: 'Get Quote',
    subtitle: 'Online',
  },
  {
    step: 2,
    title: 'Schedule',
    subtitle: 'Pickup',
  },
  {
    step: 3,
    title: 'Get Paid',
    subtitle: 'Instantly',
  },
];

export const SERVICES_LIST = [
  {
    id: 'buy-refurbished',
    title: 'Buy Refurbished',
    description: 'Premium devices at lower prices.',
    cta: 'Explore',
    to: '/buy',
    image: '/assets/services/buy-refurbished.jpg',
    imageAlt: 'Certified refurbished smartphones display',
  },
  {
    id: 'sell-device',
    title: 'Sell Your Device',
    description: 'Get the best value for your old gadgets.',
    cta: 'Get Quote',
    to: '/sell',
    image: '/assets/services/sell-device.jpg',
    imageAlt: 'Trade in old smartphone for instant value',
  },
  {
    id: 'repair-services',
    title: 'Repair Services',
    description: 'Expert repair for all major brands.',
    cta: 'Book Now',
    to: '/repair',
    image: '/assets/services/repair-services.jpg',
    imageAlt: 'Technician performing precision smartphone repair',
  },
  {
    id: 'find-store',
    title: 'Find a Store',
    description: 'Visit your nearest TechLoop store.',
    cta: 'Locate',
    to: '/stores',
    image: '/assets/services/find-store.jpg',
    imageAlt: 'Modern TechLoop retail storefront exterior',
  },
];

export const HERO_AVATARS = [
  { id: 'a1', initials: 'AR', bg: '#FDE68A', color: '#92400E', name: 'Aarav R.' },
  { id: 'a2', initials: 'PK', bg: '#FED7AA', color: '#9A3412', name: 'Priya K.' },
  { id: 'a3', initials: 'MS', bg: '#E2E8F0', color: '#1E293B', name: 'Manish S.' },
  { id: 'a4', initials: 'ND', bg: '#FFEDD5', color: '#C2410C', name: 'Neha D.' },
];

export const HERO_SLIDES = [
  {
    id: 'flagship-bundle',
    image: '/assets/hero/hero-devices.jpg',
    imageAlt: 'Refurbished flagship smartphone, MacBook laptop, smartwatch, and wireless earbuds showcase',
    caption: 'Premium devices at unbeatable prices',
    badgeTop: 'Upto 12 Months Warranty',
    badgeRight: 'Better for The Planet',
  },
  {
    id: 'productivity-bundle',
    image: '/assets/products/macbook-air-m1.jpg',
    imageAlt: 'Refurbished MacBook Air M1 certified laptop showcase',
    caption: '32-Point certified laptops & tablets',
    badgeTop: 'Upto 12 Months Warranty',
    badgeRight: 'Save up to 40%',
  },
];
