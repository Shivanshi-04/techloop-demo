export const SELL_CATEGORIES = [
  { id: 'smartphone', label: 'Smartphone', description: 'iPhone, Samsung, OnePlus & more' },
  { id: 'laptop', label: 'Laptop', description: 'MacBook Air, Pro, ThinkPad' },
  { id: 'tablet', label: 'Tablet', description: 'iPad & Galaxy Tab series' },
  { id: 'audio', label: 'Smart Audio', description: 'AirPods Pro & wireless earbuds' },
];

export const SELL_CATALOG = {
  smartphone: {
    Apple: [
      { id: 'iphone-14', name: 'iPhone 14', baseValue: 36500, storages: ['128GB', '256GB', '512GB'] },
      { id: 'iphone-13', name: 'iPhone 13', baseValue: 28000, storages: ['128GB', '256GB', '512GB'] },
      { id: 'iphone-12', name: 'iPhone 12', baseValue: 20500, storages: ['64GB', '128GB', '256GB'] },
    ],
    Samsung: [
      { id: 'galaxy-s23', name: 'Galaxy S23', baseValue: 31500, storages: ['128GB', '256GB'] },
      { id: 'galaxy-s22', name: 'Galaxy S22', baseValue: 22000, storages: ['128GB', '256GB'] },
      { id: 'galaxy-a54', name: 'Galaxy A54 5G', baseValue: 16500, storages: ['128GB', '256GB'] },
    ],
    OnePlus: [
      { id: 'oneplus-11', name: 'OnePlus 11 5G', baseValue: 29000, storages: ['128GB', '256GB'] },
      { id: 'oneplus-11r', name: 'OnePlus 11R', baseValue: 23500, storages: ['128GB', '256GB'] },
      { id: 'oneplus-nord-3', name: 'OnePlus Nord 3', baseValue: 15500, storages: ['128GB', '256GB'] },
    ],
  },
  laptop: {
    Apple: [
      { id: 'macbook-air-m2', name: 'MacBook Air M2', baseValue: 56000, storages: ['256GB', '512GB'] },
      { id: 'macbook-air-m1', name: 'MacBook Air M1', baseValue: 42500, storages: ['256GB', '512GB'] },
    ],
    Dell: [
      { id: 'xps-13', name: 'Dell XPS 13 (12th Gen)', baseValue: 44000, storages: ['512GB', '1TB'] },
    ],
  },
  tablet: {
    Apple: [
      { id: 'ipad-air-5', name: 'iPad Air (5th Gen)', baseValue: 31000, storages: ['64GB', '256GB'] },
      { id: 'ipad-9', name: 'iPad (9th Gen)', baseValue: 17500, storages: ['64GB', '256GB'] },
    ],
    Samsung: [
      { id: 'tab-s8', name: 'Galaxy Tab S8', baseValue: 26500, storages: ['128GB', '256GB'] },
    ],
  },
  audio: {
    Apple: [
      { id: 'airpods-pro-2', name: 'AirPods Pro (2nd Gen)', baseValue: 11500, storages: ['Standard'] },
      { id: 'airpods-3', name: 'AirPods (3rd Gen)', baseValue: 7500, storages: ['Standard'] },
    ],
  },
};

export const STORAGE_MULTIPLIERS = {
  '64GB': 0.94,
  '128GB': 1.0,
  '256GB': 1.1,
  '512GB': 1.18,
  '1TB': 1.25,
  Standard: 1.0,
};

export const CONDITION_QUESTIONS = [
  {
    key: 'powerOn',
    question: 'Does the device turn on and hold a charge?',
    options: [
      { value: 'yes', label: 'Yes, works normally', modifier: 1.0 },
      { value: 'weak-battery', label: 'Turns on, battery drains fast', modifier: 0.84 },
    ],
  },
  {
    key: 'screen',
    question: 'What is the condition of the display / glass?',
    options: [
      { value: 'flawless', label: 'Flawless, no scratches', modifier: 1.0 },
      { value: 'minor-scratches', label: 'Minor light scratches', modifier: 0.9 },
      { value: 'cracked', label: 'Cracked or dead pixels', modifier: 0.62 },
    ],
  },
  {
    key: 'body',
    question: 'How is the physical body & frame condition?',
    options: [
      { value: 'clean', label: 'Clean with minimal signs of use', modifier: 1.0 },
      { value: 'dents', label: 'Visible scuffs or small dents', modifier: 0.88 },
    ],
  },
  {
    key: 'accessories',
    question: 'Do you have the original box & charger?',
    options: [
      { value: 'both', label: 'Yes, original box & charger', modifier: 1.06 },
      { value: 'none', label: 'Device only', modifier: 0.96 },
    ],
  },
];

/**
 * Compute an illustrative demo trade-in value using mock pricing rules.
 */
export function calculateDemoSellQuote(form) {
  const categoryModels = SELL_CATALOG[form.category]?.[form.brand] || [];
  const model = categoryModels.find((m) => m.id === form.modelId);
  if (!model) return 0;

  const storageFactor = STORAGE_MULTIPLIERS[form.storage] || 1.0;
  let value = model.baseValue * storageFactor;

  CONDITION_QUESTIONS.forEach((q) => {
    const selected = q.options.find((opt) => opt.value === form.conditions[q.key]);
    if (selected) {
      value *= selected.modifier;
    }
  });

  return Math.max(1500, Math.round(value / 100) * 100);
}
