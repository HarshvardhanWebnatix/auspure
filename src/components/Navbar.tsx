import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, MapPin, Menu, X, Phone, Search, User, LogIn } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/content';

const GlobalSearchModal = lazy(() =>
  import('./GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/rate-list', label: 'Rate List' },
  { to: '/suburbs', label: 'Suburbs' },
  { to: '/about', label: 'Our Story' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/blog', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { region, setRegion, cartCount, wishlist, profile, isAuthenticated } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Non-sticky Top Heritage Utility Strip (Full Width) */}
      <div className="bg-[#0B291B] text-[#FAF7F0] text-xs py-2 border-b border-[#C9A46B]/25 relative z-40">
        <div className="w-full px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#DFC08A] font-medium">
              <MapPin className="w-3.5 h-3.5" />
              Milled in Bayswater, VIC · {BRAND_INFO.capacity}
            </span>
            <a
              href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#DFC08A] transition-colors"
            >
              <Phone className="w-3 h-3" />
              {BRAND_INFO.phonePrimary}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#FAF7F0]/75 hidden sm:inline">Delivering to:</span>
            <div className="inline-flex rounded-full bg-[#006B38]/50 p-0.5 border border-[#C9A46B]/40">
              {BRAND_INFO.regions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                    region === r
                      ? 'bg-[#C9A46B] text-[#0B291B] shadow-sm'
                      : 'text-[#FAF7F0]/80 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation Bar: Transparent over Home Hero -> Glass on Scroll */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent py-3.5'
            : scrolled
            ? 'bg-[#FAF7F0]/80 backdrop-blur-xl shadow-md border-b border-[#C9A46B]/30 py-2.5'
            : 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#C9A46B]/20 py-3.5'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group shrink-0"
          >
            <img
              src="/images/brand/logo.png"
              alt="Aus Pure Foods Logo"
              className={`h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
                isTransparent ? 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]' : ''
              }`}
            />
          </Link>

          {/* Desktop Links with Gliding Active Pill (Full-Width Centered, Single Line) */}
          <nav
            className={`hidden xl:flex items-center gap-0.5 2xl:gap-1 p-1 rounded-full border transition-colors shrink-0 ${
              isTransparent
                ? 'bg-[#0B291B]/35 backdrop-blur-md border-white/20'
                : 'bg-[#F3EDE0]/85 border-[#C9A46B]/25'
            }`}
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`relative px-3 2xl:px-4 py-2 text-[13px] 2xl:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-white'
                      : isTransparent
                      ? 'text-white/90 hover:text-white'
                      : 'text-[#1B241E] hover:text-[#006B38]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#006B38] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Actions (Single Line, Zero Wrap) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className={`p-2.5 rounded-full border transition-colors cursor-pointer shrink-0 ${
                isTransparent
                  ? 'bg-[#0B291B]/35 backdrop-blur-md border-white/25 text-white hover:bg-[#0B291B]/55'
                  : 'bg-white border-[#C9A46B]/50 text-[#0B291B] hover:border-[#006B38] hover:text-[#006B38]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            {isAuthenticated ? (
              <Link
                to="/account"
                className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                  isTransparent
                    ? 'bg-white/15 backdrop-blur-md border-[#DFC08A]/50 text-white hover:bg-white/25'
                    : 'bg-[#F3EDE0] text-[#0B291B] border-[#C9A46B]/50 hover:border-[#006B38]'
                }`}
              >
                <User className="w-3.5 h-3.5 text-[#DFC08A] shrink-0" />
                <span>{profile.name.split(' ')[0]}</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#B81D24] text-white text-[10px]">
                  {profile.loyaltyPoints} PTS
                </span>
              </Link>
            ) : (
              <div className="hidden md:flex items-center gap-1.5 shrink-0">
                <Link
                  to="/login"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                    isTransparent
                      ? 'bg-white/12 backdrop-blur-md border-[#DFC08A]/50 text-white hover:bg-white/25'
                      : 'bg-white text-[#0B291B] border-[#C9A46B]/55 hover:border-[#006B38]'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 text-[#DFC08A] shrink-0" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center px-3.5 py-2 rounded-full text-xs font-bold bg-[#DFC08A] hover:bg-white text-[#0B291B] transition-colors shadow-xs whitespace-nowrap shrink-0"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <Link
              to="/contact"
              className={`hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors whitespace-nowrap shrink-0 ${
                isTransparent
                  ? 'bg-white/15 backdrop-blur-md border-[#DFC08A]/60 text-[#DFC08A] hover:bg-[#C9A46B] hover:text-[#0B291B]'
                  : 'bg-[#C9A46B]/20 text-[#0B291B] border-[#C9A46B] hover:bg-[#C9A46B]'
              }`}
            >
              Get a Quote
            </Link>

            <Link
              to="/cart"
              aria-label="Open cart page"
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#006B38] text-white text-sm font-semibold hover:bg-[#00572D] transition-all shadow-sm hover:shadow whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Cart</span>
              {wishlist.length > 0 && cartCount === 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-4.5 px-1 rounded-full bg-white/20 text-white text-[10px] font-bold">
                  {wishlist.length}♡
                </span>
              )}
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#C9A46B] text-[#0B291B] text-xs font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className={`xl:hidden p-2 rounded-lg border cursor-pointer shrink-0 ${
                isTransparent
                  ? 'bg-[#0B291B]/40 border-white/25 text-white'
                  : 'border-[#C9A46B]/40 text-[#0B291B] hover:bg-[#F3EDE0]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden overflow-hidden bg-[#FAF7F0]/95 backdrop-blur-lg border-t border-[#C9A46B]/25 mt-2"
            >
              <div className="px-4 py-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-xl text-sm font-semibold ${
                        isActive
                          ? 'bg-[#006B38] text-white'
                          : 'text-[#1B241E] hover:bg-[#F3EDE0]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="pt-2 mt-2 border-t border-[#C9A46B]/30 flex gap-2">
                  {isAuthenticated ? (
                    <Link
                      to="/account"
                      className="flex-1 text-center px-4 py-2.5 rounded-xl bg-[#0B291B] text-[#DFC08A] text-xs font-bold"
                    >
                      My Account ({profile.loyaltyPoints} PTS)
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="flex-1 text-center px-4 py-2.5 rounded-xl border border-[#C9A46B]/50 text-[#0B291B] text-xs font-bold bg-white"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/signup"
                        className="flex-1 text-center px-4 py-2.5 rounded-xl bg-[#0B291B] text-[#DFC08A] text-xs font-bold"
                      >
                        Sign Up Free
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
};
