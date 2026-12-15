import { useEffect } from 'react';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatINR } from '../../utils/formatters';
import Button from '../ui/Button';

export default function WishlistDrawer() {
  const {
    wishlistProducts,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    moveWishlistToCart,
  } = useMarketplace();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsWishlistOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isWishlistOpen, setIsWishlistOpen]);

  if (!isWishlistOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--tl-z-drawer)] flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      onClick={() => setIsWishlistOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--tl-border)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 fill-[var(--tl-orange-primary)] text-[var(--tl-orange-primary)]" />
            <h2 className="text-base font-bold text-[var(--tl-navy-dark)]">
              Saved Wishlist ({wishlistProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {wishlistProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)]">
                <Heart className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-[var(--tl-navy-dark)]">
                Your wishlist is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-[var(--tl-text-secondary)]">
                Tap the heart icon on any certified device to save it for later comparison.
              </p>
              <Button
                to="/buy"
                size="sm"
                className="mt-5"
                onClick={() => setIsWishlistOpen(false)}
              >
                Browse Products
              </Button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {wishlistProducts.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3.5 rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] p-3"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="h-16 w-16 shrink-0 rounded-lg bg-white p-1"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setIsWishlistOpen(false)}
                        className="truncate text-sm font-bold text-[var(--tl-navy-dark)] hover:text-[var(--tl-orange-primary)]"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        aria-label={`Remove ${item.name} from wishlist`}
                        className="rounded p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[var(--tl-text-secondary)]">
                      {item.specs} · {item.condition}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="tl-price text-sm text-[var(--tl-navy-dark)]">
                          {formatINR(item.price)}
                        </span>
                        <span className="tl-price text-[11px] font-normal text-[var(--tl-text-muted)] line-through">
                          {formatINR(item.originalPrice)}
                        </span>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => moveWishlistToCart(item)}
                        className="px-3 py-1.5 text-xs"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>Move to Cart</span>
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
