import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatINR, FREE_DELIVERY_THRESHOLD } from '../../utils/formatters';
import Button from '../ui/Button';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartTotals,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useMarketplace();

  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setConfirmClear(false);
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--tl-z-drawer)] flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={() => {
        setConfirmClear(false);
        setIsCartOpen(false);
      }}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--tl-border)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[var(--tl-orange-primary)]" />
            <h2 className="text-base font-bold text-[var(--tl-navy-dark)]">
              Your TechLoop Bag ({cartCount})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-xs font-medium text-[var(--tl-text-secondary)] transition-colors hover:text-[var(--tl-error)]"
              >
                Clear cart
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setConfirmClear(false);
                setIsCartOpen(false);
              }}
              aria-label="Close cart"
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Destructive Action Confirmation */}
        {confirmClear && (
          <div className="flex items-center justify-between gap-2 border-b border-[var(--tl-error-border)] bg-[var(--tl-error-bg)] px-5 py-2.5 text-xs">
            <span className="font-medium text-[var(--tl-error)]">Remove all items from cart?</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setConfirmClear(false);
                }}
                className="rounded-md bg-[var(--tl-error)] px-2.5 py-1 font-semibold text-white hover:opacity-90"
              >
                Yes, Clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-md bg-white px-2.5 py-1 font-semibold text-slate-700 border border-slate-200"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-[var(--tl-navy-dark)]">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-[var(--tl-text-secondary)]">
                Explore certified refurbished smartphones, laptops, and accessories to add items.
              </p>
              <Button
                to="/buy"
                size="sm"
                className="mt-5"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {cart.map((item) => (
                <li
                  key={item.variantKey}
                  className="flex gap-3.5 rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] p-3"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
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
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-sm font-bold text-[var(--tl-navy-dark)] hover:text-[var(--tl-orange-primary)]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[var(--tl-text-secondary)]">
                          {item.selectedColor} · {item.selectedStorage} · {item.condition}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.variantKey)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[var(--tl-border)] bg-slate-50">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.variantKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="px-2.5 py-1 text-slate-600 hover:text-[var(--tl-orange-primary)]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-semibold text-[var(--tl-navy-dark)]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.variantKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="px-2.5 py-1 text-slate-600 hover:text-[var(--tl-orange-primary)]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="tl-price text-sm text-[var(--tl-navy-dark)]">
                          {formatINR(item.unitPrice * item.quantity)}
                        </p>
                        {item.originalUnitPrice > item.unitPrice && (
                          <p className="tl-price text-[11px] font-normal text-[var(--tl-text-muted)] line-through">
                            {formatINR(item.originalUnitPrice * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[var(--tl-border)] bg-[var(--tl-bg-warm)] px-5 py-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[var(--tl-text-secondary)]">
                <span>Subtotal</span>
                <span className="tl-price text-[var(--tl-navy-dark)]">
                  {formatINR(cartTotals.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--tl-success)]">
                <span>Refurbished Savings</span>
                <span className="tl-price">&minus;{formatINR(cartTotals.discountSavings)}</span>
              </div>
              <div className="flex items-center justify-between text-[var(--tl-text-secondary)]">
                <span>Delivery (Demo)</span>
                <span className="font-semibold text-[var(--tl-navy-dark)]">
                  {cartTotals.deliveryFee === 0 ? 'FREE' : formatINR(cartTotals.deliveryFee)}
                </span>
              </div>
              {cartTotals.deliveryFee > 0 && (
                <p className="text-[11px] text-[var(--tl-text-muted)]">
                  Free demo delivery on orders above {formatINR(FREE_DELIVERY_THRESHOLD)}.
                </p>
              )}
              <div className="flex items-center justify-between border-t border-[var(--tl-border)] pt-2 text-sm font-bold text-[var(--tl-navy-dark)]">
                <span>Final Total</span>
                <span className="tl-price text-lg">{formatINR(cartTotals.finalTotal)}</span>
              </div>
            </div>

            <p className="mt-2 text-[11px] text-[var(--tl-text-muted)]">
              Frontend demo only &mdash; no real checkout or payment is processed.
            </p>

            <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
              <Button
                to="/buy"
                variant="secondary"
                className="flex-1"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setIsCartOpen(false);
                  showToast({
                    type: 'info',
                    title: 'Demo Checkout Summary',
                    message: `Illustrative order total ${formatINR(cartTotals.finalTotal)} — payment gateway is disabled in this demo.`,
                  });
                }}
              >
                Checkout (Demo)
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
