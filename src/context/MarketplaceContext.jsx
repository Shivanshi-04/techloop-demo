import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import { PRODUCTS } from '../data/products';
import { calculateCartTotals } from '../utils/formatters';

const MarketplaceContext = createContext(null);

const CART_STORAGE_KEY = 'techloop_demo_cart_v1';
const WISHLIST_STORAGE_KEY = 'techloop_demo_wishlist_v1';

function getDefaultVariant(product) {
  const defaultColor = product.colors?.[0]?.name || 'Standard';
  const defaultStorage = product.storageOptions?.[0]?.label || product.specs || 'Standard';
  const delta = product.storageOptions?.[0]?.priceDelta || 0;
  return {
    selectedColor: defaultColor,
    selectedStorage: defaultStorage,
    unitPrice: product.price + delta,
    originalUnitPrice: product.originalPrice + delta,
  };
}

function buildVariantKey(productId, color, storage) {
  return `${productId}::${color}::${storage}`;
}

function sanitizeCartItems(rawList) {
  if (!Array.isArray(rawList)) return null;
  const cleaned = [];
  const seen = new Set();

  for (const entry of rawList) {
    if (!entry || typeof entry !== 'object') continue;
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    if (!product) continue;

    const defaults = getDefaultVariant(product);
    const selectedColor =
      typeof entry.selectedColor === 'string' && entry.selectedColor.trim()
        ? entry.selectedColor
        : defaults.selectedColor;
    const selectedStorage =
      typeof entry.selectedStorage === 'string' && entry.selectedStorage.trim()
        ? entry.selectedStorage
        : defaults.selectedStorage;

    const storageMatch = product.storageOptions?.find((s) => s.label === selectedStorage);
    const delta = storageMatch ? storageMatch.priceDelta : 0;
    const unitPrice = product.price + delta;
    const originalUnitPrice = product.originalPrice + delta;
    const quantity = Math.max(1, Math.min(10, Number.parseInt(entry.quantity, 10) || 1));
    const variantKey = buildVariantKey(product.id, selectedColor, selectedStorage);

    if (seen.has(variantKey)) continue;
    seen.add(variantKey);

    cleaned.push({
      productId: product.id,
      variantKey,
      selectedColor,
      selectedStorage,
      unitPrice,
      originalUnitPrice,
      quantity,
    });
  }

  return cleaned;
}

function sanitizeWishlist(rawList) {
  if (!Array.isArray(rawList)) return [];
  const validIds = new Set(PRODUCTS.map((p) => p.id));
  return [...new Set(rawList.filter((id) => typeof id === 'string' && validIds.has(id)))];
}

function getDefaultCart() {
  return sanitizeCartItems([
    { productId: 'iphone-13-128', quantity: 1 },
    { productId: 'airpods-pro-2', quantity: 1 },
  ]);
}

function readInitialState() {
  let cart = getDefaultCart();
  let wishlist = [];

  try {
    const rawCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (rawCart !== null) {
      const parsed = JSON.parse(rawCart);
      const sanitized = sanitizeCartItems(parsed);
      if (sanitized !== null) {
        cart = sanitized;
      }
    }
  } catch {
    cart = getDefaultCart();
  }

  try {
    const rawWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (rawWish !== null) {
      wishlist = sanitizeWishlist(JSON.parse(rawWish));
    }
  } catch {
    wishlist = [];
  }

  return {
    cart,
    wishlist,
    searchQuery: '',
    isCartOpen: false,
    isWishlistOpen: false,
    toasts: [],
  };
}

function marketplaceReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, selectedColor, selectedStorage, quantity = 1 } = action.payload;
      const defaults = getDefaultVariant(product);
      const color = selectedColor || defaults.selectedColor;
      const storage = selectedStorage || defaults.selectedStorage;
      const storageMatch = product.storageOptions?.find((s) => s.label === storage);
      const delta = storageMatch ? storageMatch.priceDelta : 0;
      const unitPrice = product.price + delta;
      const originalUnitPrice = product.originalPrice + delta;
      const variantKey = buildVariantKey(product.id, color, storage);

      const existing = state.cart.find((item) => item.variantKey === variantKey);
      const nextCart = existing
        ? state.cart.map((item) =>
            item.variantKey === variantKey
              ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
              : item
          )
        : [
            ...state.cart,
            {
              productId: product.id,
              variantKey,
              selectedColor: color,
              selectedStorage: storage,
              unitPrice,
              originalUnitPrice,
              quantity: Math.max(1, Math.min(10, quantity)),
            },
          ];

      return { ...state, cart: nextCart };
    }

    case 'UPDATE_CART_QTY': {
      const { variantKey, delta } = action.payload;
      const nextCart = state.cart
        .map((item) =>
          item.variantKey === variantKey
            ? { ...item, quantity: Math.min(10, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0);
      return { ...state, cart: nextCart };
    }

    case 'REMOVE_FROM_CART': {
      return {
        ...state,
        cart: state.cart.filter((item) => item.variantKey !== action.payload),
      };
    }

    case 'CLEAR_CART': {
      return { ...state, cart: [] };
    }

    case 'TOGGLE_WISHLIST': {
      const productId = action.payload;
      const exists = state.wishlist.includes(productId);
      const nextWishlist = exists
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId];
      return { ...state, wishlist: nextWishlist };
    }

    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };

    case 'SET_CART_OPEN':
      return {
        ...state,
        isCartOpen: action.payload,
        isWishlistOpen: action.payload ? false : state.isWishlistOpen,
      };

    case 'SET_WISHLIST_OPEN':
      return {
        ...state,
        isWishlistOpen: action.payload,
        isCartOpen: action.payload ? false : state.isCartOpen,
      };

    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [...state.toasts.slice(-2), action.payload],
      };

    case 'DISMISS_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.payload),
      };

    default:
      return state;
  }
}

export function MarketplaceProvider({ children }) {
  const [state, dispatch] = useReducer(marketplaceReducer, undefined, readInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [state.cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [state.wishlist]);

  const dismissToast = useCallback((id) => {
    dispatch({ type: 'DISMISS_TOAST', payload: id });
  }, []);

  const showToast = useCallback(
    ({ title, message = '', type = 'info', duration = 3200 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      dispatch({ type: 'ADD_TOAST', payload: { id, title, message, type } });
      window.setTimeout(() => {
        dispatch({ type: 'DISMISS_TOAST', payload: id });
      }, duration);
    },
    []
  );

  const addToCart = useCallback(
    (product, options = {}) => {
      dispatch({
        type: 'ADD_TO_CART',
        payload: {
          product,
          selectedColor: options.selectedColor,
          selectedStorage: options.selectedStorage,
          quantity: options.quantity || 1,
        },
      });
      const storageLabel =
        options.selectedStorage || product.storageOptions?.[0]?.label || product.specs;
      showToast({
        type: 'success',
        title: 'Added to cart',
        message: `${product.name} (${storageLabel}) added to your TechLoop bag.`,
      });
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((variantKey, delta) => {
    dispatch({ type: 'UPDATE_CART_QTY', payload: { variantKey, delta } });
  }, []);

  const removeFromCart = useCallback(
    (variantKey) => {
      dispatch({ type: 'REMOVE_FROM_CART', payload: variantKey });
      showToast({
        type: 'info',
        title: 'Removed from cart',
        message: 'Item removed from your TechLoop bag.',
      });
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
    showToast({
      type: 'info',
      title: 'Cart cleared',
      message: 'All items removed from your TechLoop bag.',
    });
  }, [showToast]);

  const toggleWishlist = useCallback(
    (product) => {
      const exists = state.wishlist.includes(product.id);
      dispatch({ type: 'TOGGLE_WISHLIST', payload: product.id });
      showToast({
        type: exists ? 'info' : 'success',
        title: exists ? 'Removed from wishlist' : 'Saved to wishlist',
        message: exists
          ? `${product.name} removed from your saved list.`
          : `${product.name} saved to your wishlist.`,
      });
    },
    [state.wishlist, showToast]
  );

  const moveWishlistToCart = useCallback(
    (product) => {
      addToCart(product);
      if (state.wishlist.includes(product.id)) {
        dispatch({ type: 'TOGGLE_WISHLIST', payload: product.id });
      }
    },
    [addToCart, state.wishlist]
  );

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  }, []);

  const setIsCartOpen = useCallback((open) => {
    dispatch({ type: 'SET_CART_OPEN', payload: Boolean(open) });
  }, []);

  const setIsWishlistOpen = useCallback((open) => {
    dispatch({ type: 'SET_WISHLIST_OPEN', payload: Boolean(open) });
  }, []);

  const cartDetails = useMemo(() => {
    return state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          ...product,
          ...entry,
        };
      })
      .filter(Boolean);
  }, [state.cart]);

  const cartCount = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.quantity, 0),
    [cartDetails]
  );

  const cartTotals = useMemo(() => calculateCartTotals(cartDetails), [cartDetails]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => state.wishlist.includes(p.id)),
    [state.wishlist]
  );

  const value = useMemo(
    () => ({
      products: PRODUCTS,
      cart: cartDetails,
      cartCount,
      cartSubtotal: cartTotals.subtotal,
      cartTotals,
      wishlist: state.wishlist,
      wishlistProducts,
      searchQuery: state.searchQuery,
      setSearchQuery,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      moveWishlistToCart,
      isWishlisted: (id) => state.wishlist.includes(id),
      isCartOpen: state.isCartOpen,
      setIsCartOpen,
      isWishlistOpen: state.isWishlistOpen,
      setIsWishlistOpen,
      toasts: state.toasts,
      showToast,
      dismissToast,
    }),
    [
      cartDetails,
      cartCount,
      cartTotals,
      state.wishlist,
      wishlistProducts,
      state.searchQuery,
      setSearchQuery,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      moveWishlistToCart,
      setIsCartOpen,
      state.isCartOpen,
      setIsWishlistOpen,
      state.isWishlistOpen,
      state.toasts,
      showToast,
      dismissToast,
    ]
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error('useMarketplace must be used inside MarketplaceProvider');
  }
  return ctx;
}
