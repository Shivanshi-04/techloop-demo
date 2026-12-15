/**
 * Format numeric rupee amount in Indian numbering system (e.g. ₹34,999).
 */
export function formatINR(amount) {
  const safe = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

/**
 * Calculate rounded percentage discount from original MRP and selling price.
 */
export function calculateDiscountPercent(originalPrice, sellingPrice) {
  if (!originalPrice || originalPrice <= sellingPrice) return 0;
  return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
}

export const FREE_DELIVERY_THRESHOLD = 25000;
export const DEMO_DELIVERY_FEE = 149;

/**
 * Compute consistent cart subtotal, MRP savings, demo delivery charge, and final total.
 */
export function calculateCartTotals(cartItems = []) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.unitPrice || 0) * Number(item.quantity || 0),
    0
  );

  const originalTotal = cartItems.reduce(
    (sum, item) => sum + Number(item.originalUnitPrice || item.unitPrice || 0) * Number(item.quantity || 0),
    0
  );

  const discountSavings = Math.max(0, originalTotal - subtotal);
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DEMO_DELIVERY_FEE;
  const finalTotal = subtotal + deliveryFee;

  return {
    subtotal,
    originalTotal,
    discountSavings,
    deliveryFee,
    finalTotal,
  };
}
