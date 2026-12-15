export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-25k', label: 'Under ₹25,000', min: 0, max: 24999 },
  { id: '25k-40k', label: '₹25,000 – ₹40,000', min: 25000, max: 40000 },
  { id: 'above-40k', label: 'Above ₹40,000', min: 40001, max: Infinity },
];

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'discount-desc', label: 'Highest Discount' },
];

/**
 * Apply combined search, category, brand, price range, condition, and storage filters.
 */
export function filterProducts(products, filters) {
  const query = (filters.search || '').trim().toLowerCase();
  const range = PRICE_RANGES.find((r) => r.id === filters.priceRange) || PRICE_RANGES[0];

  return products.filter((product) => {
    if (query) {
      const haystack = `${product.name} ${product.brand} ${product.category} ${product.specs}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    if (filters.category && filters.category !== 'All' && product.category !== filters.category) {
      return false;
    }

    if (filters.brand && filters.brand !== 'All' && product.brand !== filters.brand) {
      return false;
    }

    if (filters.condition && filters.condition !== 'All') {
      if (!product.condition.toLowerCase().includes(filters.condition.toLowerCase())) {
        return false;
      }
    }

    if (filters.storage && filters.storage !== 'All') {
      const storagePool = product.storageOptions?.map((s) => s.label) || [product.specs];
      if (!storagePool.some((label) => label.toLowerCase().includes(filters.storage.toLowerCase()))) {
        return false;
      }
    }

    if (product.price < range.min || product.price > range.max) {
      return false;
    }

    return true;
  });
}

/**
 * Sort filtered catalog products cleanly without mutating the source array.
 */
export function sortProducts(products, sortBy = 'popular') {
  const copy = [...products];
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'discount-desc':
      return copy.sort((a, b) => b.discountPercent - a.discountPercent);
    case 'popular':
    default:
      return copy.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }
}
