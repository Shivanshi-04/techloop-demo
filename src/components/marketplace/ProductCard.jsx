import { Link } from 'react-router-dom';
import { ArrowDown, Heart, ShieldCheck } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { useMarketplace } from '../../context/MarketplaceContext';
import Badge from '../ui/Badge';

/**
 * Product deal card using semantic Link + sibling wishlist button (no nested interactive elements).
 */
export default function ProductCard({ product }) {
  const { isWishlisted, toggleWishlist } = useMarketplace();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group tl-card tl-card-interactive relative flex h-full min-w-0 flex-col justify-between p-2.5 text-left sm:p-3.5">
      {/* Top Badge Row + Wishlist Button (sibling above stretched link) */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <Badge
          tone="discount"
          icon={<ArrowDown className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />}
        >
          {product.discountPercent}%
        </Badge>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            wishlisted
              ? 'bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)]'
              : 'text-slate-400 hover:bg-slate-100 hover:text-[var(--tl-orange-primary)]'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${wishlisted ? 'fill-[var(--tl-orange-primary)]' : ''}`}
          />
        </button>
      </div>

      {/* Main Card Link */}
      <Link
        to={`/product/${product.slug}`}
        className="flex flex-1 flex-col justify-between focus-visible:outline-none"
      >
        <div className="my-2 flex h-24 items-center justify-center overflow-hidden rounded-lg bg-white px-1.5 sm:my-2.5 sm:h-32 sm:px-2">
          <img
            src={product.image}
            alt={`${product.name} ${product.specs} refurbished`}
            className="tl-img-zoom max-h-full w-auto rounded-md object-contain"
          />
        </div>

        <div className="mt-1 flex flex-col">
          <h3 className="truncate font-[family-name:var(--tl-font-heading)] text-[0.875rem] font-bold text-[var(--tl-navy-dark)] transition-colors group-hover:text-[var(--tl-orange-primary)] sm:text-[0.95rem]">
            {product.name}
          </h3>

          <p className="mt-0.5 truncate text-[0.68rem] text-[var(--tl-text-secondary)] sm:text-[0.72rem]">
            {product.specs} <span className="mx-0.5 text-slate-300">|</span> {product.condition}
          </p>

          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="tl-price text-[0.95rem] text-[var(--tl-navy-dark)] sm:text-[1.02rem]">
              {formatINR(product.price)}
            </span>
            <span className="tl-price text-[0.7rem] font-normal text-[var(--tl-text-muted)] line-through sm:text-[0.74rem]">
              {formatINR(product.originalPrice)}
            </span>
          </div>

          <div className="mt-2.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-[var(--tl-orange-tint)] px-1.5 py-1 text-[0.62rem] font-semibold text-[#C2410C] sm:px-2 sm:text-[0.68rem]">
              <ShieldCheck className="h-3 w-3 shrink-0 text-[var(--tl-orange-primary)]" aria-hidden="true" />
              <span className="truncate">+ {product.warranty}</span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
