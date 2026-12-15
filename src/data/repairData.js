export const REPAIR_CATEGORIES = [
  { id: 'smartphone', label: 'Smartphone' },
  { id: 'laptop', label: 'Laptop' },
  { id: 'tablet', label: 'Tablet' },
];

export const REPAIR_BRANDS = {
  smartphone: {
    Apple: ['iPhone 14 Pro', 'iPhone 13', 'iPhone 12', 'iPhone 11'],
    Samsung: ['Galaxy S23', 'Galaxy S22', 'Galaxy A54'],
    OnePlus: ['OnePlus 11R', 'OnePlus 11', 'OnePlus Nord 3'],
  },
  laptop: {
    Apple: ['MacBook Air M1', 'MacBook Air M2', 'MacBook Pro 14'],
    Dell: ['Dell XPS 13', 'Dell Inspiron 15'],
  },
  tablet: {
    Apple: ['iPad 9th Gen', 'iPad Air 5th Gen'],
    Samsung: ['Galaxy Tab S8'],
  },
};

export const REPAIR_ISSUES = [
  {
    id: 'screen',
    label: 'Screen / Display Replacement',
    duration: '60–90 mins (Demo)',
    price: 4999,
    description: 'Precision calibrated OEM-grade replacement display.',
  },
  {
    id: 'battery',
    label: 'Battery Replacement',
    duration: '45 mins (Demo)',
    price: 2499,
    description: 'Fresh high-cycle cell with power diagnostic test.',
  },
  {
    id: 'charging',
    label: 'Charging Port & Power IC',
    duration: '60 mins (Demo)',
    price: 1799,
    description: 'Fix loose USB-C / Lightning port or slow charging.',
  },
  {
    id: 'speaker-mic',
    label: 'Speaker, Mic & Audio Mesh',
    duration: '45 mins (Demo)',
    price: 1499,
    description: 'Ultrasonic cleaning or acoustic module replacement.',
  },
  {
    id: 'diagnostics',
    label: 'Full Hardware & OS Diagnostics',
    duration: '30 mins (Demo)',
    price: 699,
    description: 'Complete 32-point inspection & firmware refresh.',
  },
];

export const REPAIR_SERVICE_TYPES = [
  {
    id: 'doorstep',
    label: 'Doorstep Technician Visit',
    fee: 199,
    description: 'Certified technician visits your home or office (demo preview).',
  },
  {
    id: 'store-drop',
    label: 'Visit Nearest Demo Store',
    fee: 0,
    description: 'Express counter service at a TechLoop demonstration hub.',
  },
];

export const REPAIR_TIME_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:30 PM – 02:30 PM',
  '03:00 PM – 05:00 PM',
  '05:30 PM – 07:30 PM',
];
