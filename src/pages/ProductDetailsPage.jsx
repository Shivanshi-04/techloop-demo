import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Zap,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useMarketplace } from '../context/MarketplaceContext';
import { calculateDiscountPercent, formatINR } from '../utils/formatters';
import { Section } from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProductCard from '../components/marketplace/ProductCard';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const { addToCart, setIsCartOpen, isWishlisted, toggleWishlist } = useMarketplace();

  const product = useMemo(() => PRODUCTS.find((p) => p.slug === slug), [slug]);

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedStorage, setSelectedStorage] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setActiveImgIndex(0);
    setSelectedColor(product.colors?.[0]?.name || 'Standard');
    setSelectedStorage(product.storageOptions?.[0]?.label || product.specs);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <Section>
        <Card warm padding="lg" className="mx-auto max-w-xl text-center">
          <h1 className="tl-h2">Product Not Found</h1>
          <p className="tl-body mt-2">
            We couldn&apos;t locate that refurbished device in the TechLoop demo catalog.
          </p>
          <Button to="/buy" className="mt-5">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Products</span>
          </Button>
        </Card>
      </Section>
    );
  }

  const gallery = product.gallery?.length
    ? product.gallery
    : [{ id: 'main', label: 'View', src: product.image }];
  const activeImage = gallery[activeImgIndex] || gallery[0];

  const storageObj =
    product.storageOptions?.find((s) => s.label === selectedStorage) ||
    product.storageOptions?.[0] || { label: product.specs, priceDelta: 0 };

  const activePrice = product.price + (storageObj.priceDelta || 0);
  const activeOriginalPrice = product.originalPrice + (storageObj.priceDelta || 0);
  const discountPct = calculateDiscountPercent(activeOriginalPrice, activePrice);
  const wishlisted = isWishlisted(product.id);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = (openDrawerAfter = false) => {
    addToCart(product, {
      selectedColor,
      selectedStorage: storageObj.label,
      quantity,
    });
    if (openDrawerAfter) {
      setIsCartOpen(true);
    }
  };

  return (
    <Section className="py-7 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[var(--tl-text-secondary)]">
        <Link to="/" className="hover:text-[var(--tl-orange-primary)]">Home</Link>
        <span>/</span>
        <Link to="/buy" className="hover:text-[var(--tl-orange-primary)]">Buy</Link>
        <span>/</span>
        <span className="font-medium text-[var(--tl-navy-dark)]">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid gap-7 lg:grid-cols-12">
        {/* Left: Gallery */}
        <div className="lg:col-span-5">
          <Card padding="md" className="overflow-hidden">
            <div className="flex h-72 items-center justify-center rounded-[var(--tl-radius-md)] bg-white p-4 sm:h-80">
              <img
                src={activeImage.src}
                alt={`${product.name} - ${activeImage.label}`}
                className="max-h-full w-auto object-contain"
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1">
                {gallery.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveImgIndex(idx)}
                    aria-label={`View ${thumb.label}`}
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border bg-white p-1.5 transition-all ${
                      activeImgIndex === idx
                        ? 'border-[var(--tl-orange-primary)] ring-2 ring-[var(--tl-orange-light)]'
                        : 'border-[var(--tl-border)] hover:border-slate-300'
                    }`}
                  >
                    <img src={thumb.src} alt={thumb.label} className="max-h-full w-auto object-contain" />
                  </button>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right: Variant Controls & Purchase Actions */}
        <div className="lg:col-span-7">
          <Card padding="lg">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="discount">Save {discountPct}%</Badge>
              <Badge tone="warranty" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
                {product.warranty} (Demo)
              </Badge>
              <Badge tone="neutral">{product.condition}</Badge>
            </div>

            <h1 className="tl-h1 mt-3">{product.name}</h1>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--tl-text-secondary)]">
              <span>Brand: <strong className="text-[var(--tl-navy-dark)]">{product.brand}</strong></span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-[var(--tl-orange-primary)] text-[var(--tl-orange-primary)]" />
                <strong className="text-[var(--tl-navy-dark)]">{product.rating}</strong>
                ({product.reviewsCount} demo reviews)
              </span>
            </div>

            <p className="tl-body mt-3">{product.description}</p>

            {/* Price Block */}
            <div className="mt-5 flex items-baseline gap-3 rounded-[var(--tl-radius-md)] bg-[var(--tl-orange-tint)] px-4 py-3 border border-[#F3E5D8]">
              <span className="tl-price text-3xl text-[var(--tl-navy-dark)]">
                {formatINR(activePrice)}
              </span>
              <span className="tl-price text-base font-normal text-[var(--tl-text-muted)] line-through">
                {formatINR(activeOriginalPrice)}
              </span>
              <span className="ml-auto text-xs font-semibold text-[var(--tl-success)]">
                You save {formatINR(activeOriginalPrice - activePrice)}
              </span>
            </div>

            {/* Color & Storage Selectors */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {product.colors?.length > 0 && (
                <div>
                  <p className="tl-label text-[var(--tl-navy-dark)]">
                    Color: <span className="text-[var(--tl-orange-primary)]">{selectedColor}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                          selectedColor === c.name
                            ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-light)] text-[var(--tl-navy-dark)] font-semibold'
                            : 'border-[var(--tl-border)] bg-white text-[var(--tl-text-secondary)]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-slate-300"
                          style={{ backgroundColor: c.hex }}
                          aria-hidden="true"
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.storageOptions?.length > 0 && (
                <div>
                  <p className="tl-label text-[var(--tl-navy-dark)]">
                    Variant / Storage
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.storageOptions.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedStorage(opt.label)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          selectedStorage === opt.label
                            ? 'border-[var(--tl-orange-primary)] bg-[var(--tl-orange-primary)] text-white'
                            : 'border-[var(--tl-border)] bg-white text-[var(--tl-navy-dark)] hover:border-[var(--tl-orange-primary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quantity + Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[var(--tl-border)] bg-[var(--tl-bg-subtle)]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-2 text-slate-600 hover:text-[var(--tl-orange-primary)]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[28px] text-center text-sm font-bold text-[var(--tl-navy-dark)]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3 py-2 text-slate-600 hover:text-[var(--tl-orange-primary)]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button className="flex-1 min-w-[150px]" onClick={() => handleAdd(false)}>
                <ShoppingCart className="h-4 w-4" />
                <span>Add to Cart</span>
              </Button>

              <Button
                variant="dark"
                className="flex-1 min-w-[140px]"
                onClick={() => handleAdd(true)}
              >
                <Zap className="h-4 w-4 text-[var(--tl-orange-secondary)]" />
                <span>Buy Now</span>
              </Button>

              <Button
                variant="secondary"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart
                  className={`h-4 w-4 ${
                    wishlisted ? 'fill-[var(--tl-orange-primary)] text-[var(--tl-orange-primary)]' : ''
                  }`}
                />
                <span>{wishlisted ? 'Wishlisted' : 'Wishlist'}</span>
              </Button>
            </div>

            {/* Highlights & Specs Table */}
            <div className="mt-6 grid gap-5 border-t border-[var(--tl-border)] pt-5 sm:grid-cols-2">
              <div>
                <h2 className="tl-h4">Quality Verification</h2>
                <ul className="mt-2.5 space-y-2">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-[var(--tl-text-secondary)]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--tl-orange-primary)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-2 text-xs text-[var(--tl-text-secondary)]">
                    <RefreshCw className="h-4 w-4 shrink-0 text-[var(--tl-orange-primary)]" />
                    <span>7-Day Easy Replacement (Demo Policy)</span>
                  </li>
                </ul>
              </div>

              {product.specsTable && (
                <div>
                  <h2 className="tl-h4">Key Specifications</h2>
                  <dl className="mt-2.5 space-y-1.5 text-xs">
                    {Object.entries(product.specsTable).map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-3 border-b border-[var(--tl-border-subtle)] pb-1">
                        <dt className="text-[var(--tl-text-secondary)]">{k}</dt>
                        <dd className="text-right font-medium text-[var(--tl-navy-dark)]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="tl-h2 tl-heading-underline">Related Certified Deals</h2>
          <Link to="/buy" className="text-sm font-semibold text-[var(--tl-orange-primary)] hover:underline">
            View All &rarr;
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </Section>
  );
}
