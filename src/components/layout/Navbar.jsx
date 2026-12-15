import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/homepage';
import { formatINR } from '../../utils/formatters';
import { useMarketplace } from '../../context/MarketplaceContext';
import { Container } from './Container';
import Logo from '../ui/Logo';

export default function Navbar() {
  const {
    products,
    cartCount,
    wishlist,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    setIsWishlistOpen,
    showToast,
  } = useMarketplace();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef(null);
  const profileRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setSearchFocused(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setSearchFocused(false);
        setProfileOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matchingProducts = trimmedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.brand.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const handleSearchSubmit = (e) => {
    e?.preventDefault?.();
    if (!trimmedQuery) {
      navigate('/buy');
      return;
    }
    setSearchFocused(false);
    setMobileOpen(false);
    navigate('/buy');
    if (matchingProducts.length === 0) {
      showToast({
        type: 'info',
        title: 'No matching device found',
        message: `No catalog matches for "${searchQuery}". Try iPhone, Samsung, MacBook, or AirPods.`,
      });
    }
  };

  return (
    <header className="sticky top-0 z-[var(--tl-z-sticky)] border-b border-[var(--tl-border)] bg-white/95 backdrop-blur-md">
      <Container>
        <div className="flex h-[var(--tl-nav-height)] items-center justify-between gap-3 lg:gap-5">
          {/* Left: Brand Logo & Tagline */}
          <div className="flex shrink-0 items-center">
            <Logo />
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[0.875rem] font-medium transition-colors duration-[var(--tl-duration-fast)] ${
                    isActive
                      ? 'font-semibold text-[var(--tl-orange-primary)]'
                      : 'text-[var(--tl-navy-dark)] hover:text-[var(--tl-orange-primary)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-[var(--tl-orange-primary)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Search, Wishlist, Cart, Profile, Mobile Menu */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            {/* Desktop / Tablet Search Input */}
            <div ref={searchRef} className="relative hidden md:block md:w-56 xl:w-72">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--tl-text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Search for mobiles, laptops, accessories..."
                  aria-label="Search for mobiles, laptops, accessories"
                  className="w-full rounded-full border border-[var(--tl-border)] bg-[var(--tl-bg-subtle)] py-2 pl-10 pr-8 text-sm text-[var(--tl-text-primary)] placeholder:text-[var(--tl-text-muted)] transition-all duration-[var(--tl-duration-fast)] focus:border-[var(--tl-orange-primary)] focus:bg-white focus:outline-none focus:shadow-[var(--tl-shadow-focus)]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>

              {searchFocused && trimmedQuery.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[var(--tl-z-dropdown)] overflow-hidden rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] bg-white shadow-[var(--tl-shadow-lg)]">
                  {matchingProducts.length > 0 ? (
                    <>
                      <ul className="max-h-72 divide-y divide-[var(--tl-border-subtle)] overflow-y-auto">
                        {matchingProducts.map((product) => (
                          <li key={product.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setSearchFocused(false);
                                navigate(`/product/${product.slug}`);
                              }}
                              className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--tl-orange-tint)]"
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-10 w-10 rounded-md border border-[var(--tl-border-subtle)] bg-white object-contain p-0.5"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-[var(--tl-navy-dark)]">
                                  {product.name}
                                </p>
                                <p className="truncate text-xs text-[var(--tl-text-secondary)]">
                                  {product.brand} · {product.specs}
                                </p>
                              </div>
                              <span className="tl-price text-sm text-[var(--tl-orange-primary)]">
                                {formatINR(product.price)}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full border-t border-[var(--tl-border-subtle)] bg-[var(--tl-bg-warm)] px-3.5 py-2 text-center text-xs font-semibold text-[var(--tl-orange-primary)] hover:bg-[var(--tl-orange-light)]"
                      >
                        View all {matchingProducts.length} results on Buy page &rarr;
                      </button>
                    </>
                  ) : (
                    <div className="px-4 py-4 text-center text-xs text-[var(--tl-text-secondary)]">
                      No devices matched &ldquo;{searchQuery}&rdquo;. Try iPhone, Samsung, or MacBook.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist Button -> Opens WishlistDrawer */}
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--tl-navy-dark)] transition-colors hover:bg-[var(--tl-orange-light)] hover:text-[var(--tl-orange-primary)] sm:h-9 sm:w-9"
            >
              <Heart className="h-[19px] w-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--tl-orange-primary)] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button -> Opens CartDrawer */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping cart (${cartCount} items)`}
              className="relative inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--tl-navy-dark)] transition-colors hover:bg-[var(--tl-orange-light)] hover:text-[var(--tl-orange-primary)] sm:h-9 sm:w-9"
            >
              <ShoppingCart className="h-[19px] w-[19px]" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[var(--tl-orange-primary)] px-1 text-[10px] font-bold text-white shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile Button */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-label="User account menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[var(--tl-navy-dark)] transition-colors hover:bg-[var(--tl-orange-light)] hover:text-[var(--tl-orange-primary)] sm:h-9 sm:w-9"
              >
                <User className="h-[18px] w-[18px]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-[calc(100%+10px)] z-[var(--tl-z-dropdown)] w-60 rounded-[var(--tl-radius-md)] border border-[var(--tl-border)] bg-white p-3.5 shadow-[var(--tl-shadow-lg)]">
                  <div className="border-b border-[var(--tl-border-subtle)] pb-2.5">
                    <p className="text-sm font-bold text-[var(--tl-navy-dark)]">Demo Shopper</p>
                    <p className="text-xs text-[var(--tl-text-secondary)]">
                      Frontend Guest Mode
                    </p>
                  </div>
                  <div className="mt-2.5 flex flex-col gap-1 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        setIsCartOpen(true);
                      }}
                      className="rounded-lg px-2.5 py-2 text-left font-medium text-[var(--tl-navy-dark)] hover:bg-[var(--tl-orange-tint)]"
                    >
                      View Cart ({cartCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        setIsWishlistOpen(true);
                      }}
                      className="rounded-lg px-2.5 py-2 text-left font-medium text-[var(--tl-navy-dark)] hover:bg-[var(--tl-orange-tint)]"
                    >
                      Saved Wishlist ({wishlist.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/sell');
                      }}
                      className="rounded-lg px-2.5 py-2 text-left font-medium text-[var(--tl-orange-primary)] hover:bg-[var(--tl-orange-tint)]"
                    >
                      Sell Old Device
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/contact');
                      }}
                      className="rounded-lg px-2.5 py-2 text-left font-medium text-[var(--tl-text-secondary)] hover:bg-slate-50"
                    >
                      Contact Support
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--tl-border)] text-[var(--tl-navy-dark)] sm:h-9 sm:w-9 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu + Search Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--tl-border)] py-3.5 lg:hidden">
            <form onSubmit={handleSearchSubmit} className="mb-3 md:hidden">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--tl-text-muted)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for mobiles, laptops, accessories..."
                  className="w-full rounded-full border border-[var(--tl-border)] bg-[var(--tl-bg-subtle)] py-2 pl-10 pr-8 text-sm text-[var(--tl-text-primary)] focus:border-[var(--tl-orange-primary)] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear mobile search"
                    className="absolute right-2.5 rounded-full p-0.5 text-slate-400"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              {trimmedQuery.length > 0 && (
                <div className="mt-2 rounded-[var(--tl-radius-sm)] border border-[var(--tl-border)] bg-white p-2">
                  {matchingProducts.length > 0 ? (
                    matchingProducts.slice(0, 4).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          navigate(`/product/${p.slug}`);
                        }}
                        className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs hover:bg-[var(--tl-orange-tint)]"
                      >
                        <span className="font-semibold text-[var(--tl-navy-dark)]">{p.name}</span>
                        <span className="tl-price text-[var(--tl-orange-primary)]">
                          {formatINR(p.price)}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="px-2 py-1.5 text-xs text-[var(--tl-text-secondary)]">
                      No matching products found.
                    </p>
                  )}
                </div>
              )}
            </form>

            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--tl-orange-light)] font-semibold text-[var(--tl-orange-primary)]'
                        : 'text-[var(--tl-navy-dark)] hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
