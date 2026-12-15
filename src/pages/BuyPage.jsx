import { useMemo, useState } from 'react';
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { BRANDS, CATEGORIES, CONDITIONS, STORAGES } from '../data/products';
import { useMarketplace } from '../context/MarketplaceContext';
import { filterProducts, PRICE_RANGES, SORT_OPTIONS, sortProducts } from '../utils/catalog';
import { Section } from '../components/layout/Container';
import ProductCard from '../components/marketplace/ProductCard';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Select } from '../components/ui/FormControls';

export default function BuyPage() {
  const { products, searchQuery, setSearchQuery } = useMarketplace();

  const [category, setCategory] = useState('All');
  const [brand, setBrand] = useState('All');
  const [priceRange, setPriceRange] = useState('all');
  const [condition, setCondition] = useState('All');
  const [storage, setStorage] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const matched = filterProducts(products, {
      search: searchQuery,
      category,
      brand,
      priceRange,
      condition,
      storage,
    });
    return sortProducts(matched, sortBy);
  }, [products, searchQuery, category, brand, priceRange, condition, storage, sortBy]);

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (category !== 'All' ? 1 : 0) +
    (brand !== 'All' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (condition !== 'All' ? 1 : 0) +
    (storage !== 'All' ? 1 : 0);

  const resetAllFilters = () => {
    setSearchQuery('');
    setCategory('All');
    setBrand('All');
    setPriceRange('all');
    setCondition('All');
    setStorage('All');
    setSortBy('popular');
  };

  const FilterPanel = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[var(--tl-border-subtle)] pb-3">
        <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--tl-navy-dark)]">
          <SlidersHorizontal className="h-4 w-4 text-[var(--tl-orange-primary)]" />
          Filters
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs font-semibold text-[var(--tl-orange-primary)] hover:text-[var(--tl-orange-hover)]"
          >
            Clear All ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <p className="tl-label text-[var(--tl-navy-dark)]">Category</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                category === cat
                  ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)] text-[var(--tl-orange-hover)] font-semibold'
                  : 'border-[var(--tl-border)] bg-white text-[var(--tl-text-secondary)] hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <Select
        id="filter-brand"
        label="Brand"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        options={BRANDS.map((b) => ({ value: b, label: b === 'All' ? 'All Brands' : b }))}
      />

      {/* Price Range */}
      <div>
        <p className="tl-label text-[var(--tl-navy-dark)]">Price Range</p>
        <div className="mt-2 space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex cursor-pointer items-center gap-2 text-xs text-[var(--tl-text-secondary)]"
            >
              <input
                type="radio"
                name="price-range"
                checked={priceRange === range.id}
                onChange={() => setPriceRange(range.id)}
                className="accent-[var(--tl-orange-primary)]"
              />
              <span className={priceRange === range.id ? 'font-semibold text-[var(--tl-navy-dark)]' : ''}>
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Condition */}
      <Select
        id="filter-condition"
        label="Condition"
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        options={CONDITIONS.map((c) => ({
          value: c,
          label: c === 'All' ? 'All Conditions' : `${c} Condition`,
        }))}
      />

      {/* Storage */}
      <Select
        id="filter-storage"
        label="Storage / Spec"
        value={storage}
        onChange={(e) => setStorage(e.target.value)}
        options={STORAGES.map((s) => ({ value: s, label: s === 'All' ? 'All Variants' : s }))}
      />
    </div>
  );

  return (
    <Section className="py-8 sm:py-10">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 border-b border-[var(--tl-border)] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="tl-eyebrow-accent">32-Point Certified Refurbished</p>
          <h1 className="tl-h1 mt-1">Buy Certified Refurbished Tech</h1>
          <p className="tl-body mt-1.5">
            Explore verified smartphones, laptops, tablets, and audio with warranty coverage (demo data).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--tl-text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model or brand..."
              aria-label="Filter catalog by name or brand"
              className="w-full rounded-full border border-[var(--tl-border)] bg-white py-2 pl-9 pr-8 text-sm focus:border-[var(--tl-orange-primary)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tl-border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--tl-navy-dark)] lg:hidden"
          >
            <Filter className="h-3.5 w-3.5 text-[var(--tl-orange-primary)]" />
            <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
          </button>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <Card className="mt-4 lg:hidden">{FilterPanel}</Card>
      )}

      {/* Main Grid: Sidebar Filters + Product Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <Card className="sticky top-24">{FilterPanel}</Card>
        </aside>

        <div className="min-w-0 lg:col-span-9">
          {/* Toolbar: Count + Sort */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] bg-white px-4 py-3">
            <p className="text-xs font-medium text-[var(--tl-text-secondary)] sm:text-sm">
              Showing <strong className="text-[var(--tl-navy-dark)]">{filtered.length}</strong> of{' '}
              <strong className="text-[var(--tl-navy-dark)]">{products.length}</strong> certified devices
              {searchQuery.trim() && (
                <span className="ml-1">
                  for &ldquo;<strong className="text-[var(--tl-orange-primary)]">{searchQuery.trim()}</strong>&rdquo;
                </span>
              )}
            </p>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-catalog" className="text-xs font-medium text-[var(--tl-text-secondary)]">
                Sort by:
              </label>
              <select
                id="sort-catalog"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-[var(--tl-border)] bg-[var(--tl-bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--tl-navy-dark)] focus:border-[var(--tl-orange-primary)] focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Product Results or Empty State */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Card warm padding="lg" className="py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)]">
                <Search className="h-5 w-5" />
              </div>
              <h2 className="tl-h3 mt-4">No devices match your current filters</h2>
              <p className="tl-body-sm mx-auto mt-1.5 max-w-md">
                Try clearing one or more filters, switching price ranges, or searching for another brand like Apple, Samsung, or OnePlus.
              </p>
              <Button onClick={resetAllFilters} className="mt-5" size="sm">
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset All Filters</span>
              </Button>
            </Card>
          )}
        </div>
      </div>
    </Section>
  );
}
