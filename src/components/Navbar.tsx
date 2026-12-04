import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { NexoraLogo } from "./NexoraLogo";
import { useStore } from "../context/StoreContext";
import { ACTIVE_OFFERS } from "../data/nexoraData";

export function Navbar() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const {
    user,
    openSignIn,
    signOut,
    cartCount,
    openCart,
    wishlistIds,
    openWishlist,
    showToast,
  } = useStore();

  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 18);

      if (currentY < 48 || mobileOpen) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        setVisible(false);
      } else if (currentY < lastScrollY.current - 6) {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, search]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      navigate("/explore");
      return;
    }
    navigate(`/explore?q=${encodeURIComponent(trimmed)}`);
  };

  const handleCartClick = () => {
    if (cartCount === 0) {
      showToast("Your cart is empty — explore hardware");
      navigate("/explore");
      return;
    }
    openCart();
  };

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/explore" },
    { label: "New In", to: "/explore?filter=new" },
    { label: "PC Builder", to: "/pc-builder" },
    { label: "Offers", to: "/offers", badge: ACTIVE_OFFERS.length },
  ];

  const isHomepage = pathname === "/";

  if (isHomepage) {
    return (
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center px-6 sm:px-10 lg:px-14">
          <Link
            to="/"
            aria-label="nexora home"
            className="pointer-events-auto inline-flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            <NexoraLogo variant="on-dark" size="md" />
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-transform duration-300 ease-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div
        className={`mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 transition-colors duration-200 ${
          scrolled
            ? "bg-[#09090D]/84 backdrop-blur-xl border-b border-[#C4B5FD]/15 shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
            : "bg-[#09090D]/76 backdrop-blur-xl border-b border-white/10"
        }`}
      >
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            to="/"
            aria-label="nexora home"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            <NexoraLogo variant="on-dark" size="sm" showWordmark />
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const isNewFilter = search.includes("filter=new");
              const isActive =
                item.to === "/"
                  ? pathname === "/"
                  : item.to === "/explore?filter=new"
                    ? pathname === "/explore" && isNewFilter
                    : item.to === "/explore"
                      ? pathname === "/explore" && !isNewFilter
                      : pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] ${
                    isActive
                      ? "bg-white/12 text-white"
                      : "text-zinc-300 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6D28D9] px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center/Right: Search + Wishlist + Cart + Sign In */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <form onSubmit={handleSearchSubmit} className="relative hidden lg:block">
            <label htmlFor="nexora-nav-search" className="sr-only">
              Search hardware
            </label>
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-400"
            />
            <input
              id="nexora-nav-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search GPUs, OLEDs, rigs…"
              className="h-9 w-48 xl:w-56 rounded-full border border-white/15 bg-white/8 pl-9 pr-3 text-[13px] text-white placeholder:text-zinc-400 transition-colors focus:border-[#C4B5FD]/70 focus:bg-white/12 focus:outline-none"
            />
          </form>

          <Link
            to="/explore"
            aria-label="Search and explore catalog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/6 text-zinc-200 transition-colors hover:border-[#C4B5FD]/50 hover:text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            <Search size={16} aria-hidden="true" />
          </Link>

          {/* Wishlist (Auth-gated) */}
          <button
            type="button"
            onClick={openWishlist}
            aria-label={
              user
                ? `Open wishlist (${wishlistIds.length} saved)`
                : "Wishlist (sign in required)"
            }
            title={user ? "Saved wishlist" : "Sign in to use wishlist"}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/6 text-zinc-200 transition-colors hover:border-[#C4B5FD]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            <Heart
              size={16}
              aria-hidden="true"
              className={wishlistIds.length > 0 && user ? "fill-[#C4B5FD] text-[#C4B5FD]" : ""}
            />
            {user && wishlistIds.length > 0 ? (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6D28D9] px-1 font-mono text-[10px] text-white tabular-nums">
                {wishlistIds.length}
              </span>
            ) : null}
          </button>

          {/* Cart (Empty -> Explore) */}
          <button
            type="button"
            onClick={handleCartClick}
            aria-label={
              cartCount === 0
                ? "Cart is empty, go to explore"
                : `Open cart (${cartCount} items)`
            }
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/6 text-zinc-200 transition-colors hover:border-[#C4B5FD]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#7C3AED] px-1 font-mono text-[10px] text-white tabular-nums">
                {cartCount}
              </span>
            ) : null}
          </button>

          {/* Sign In Pill: black pill turning dark lavender on hover */}
          {user ? (
            <button
              type="button"
              onClick={signOut}
              title="Click to sign out"
              className="hidden sm:inline-flex h-9 items-center gap-2 rounded-full border border-[#C4B5FD]/35 bg-[#09090B] px-4 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              <User size={14} aria-hidden="true" />
              <span className="max-w-[96px] truncate">{user.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openSignIn()}
              className="hidden sm:inline-flex h-9 items-center justify-center rounded-full border border-white/15 bg-[#09090B] px-5 text-[13px] font-medium text-white transition-colors duration-200 hover:border-[#C4B5FD]/50 hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              Sign in
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-b border-white/10 bg-[#09090D]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <label htmlFor="nexora-mobile-search" className="sr-only">
              Search hardware
            </label>
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-400"
            />
            <input
              id="nexora-mobile-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search GPUs, OLEDs, rigs…"
              className="h-10 w-full rounded-full border border-white/15 bg-white/8 pl-9 pr-4 text-sm text-white placeholder:text-zinc-400 focus:border-[#C4B5FD] focus:outline-none"
            />
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/10 hover:text-white"
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="rounded-full bg-[#6D28D9] px-2 py-0.5 font-mono text-[11px] text-white">
                    {item.badge} deals
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>

          <div className="mt-3 pt-3 border-t border-white/10">
            {user ? (
              <button
                type="button"
                onClick={signOut}
                className="w-full rounded-full bg-[#09090B] border border-[#C4B5FD]/30 py-2.5 text-sm font-medium text-white hover:bg-[#5B21B6]"
              >
                Signed in as {user.name} · Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openSignIn()}
                className="w-full rounded-full bg-[#09090B] border border-white/20 py-2.5 text-sm font-medium text-white hover:bg-[#5B21B6]"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
