import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { NexoraLogo } from "./NexoraLogo";
import { ShopMegaMenu } from "./ShopMegaMenu";
import { useStore } from "../context/StoreContext";
import { SHOWCASE_CATEGORIES, type ShowcaseCategory } from "../data/categoriesData";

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
  const [mobileShopExpanded, setMobileShopExpanded] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>(SHOWCASE_CATEGORIES[0]);
  const lastScrollY = useRef(0);
  const desktopSearchRef = useRef<HTMLInputElement>(null);
  const mobileSearchRef = useRef<HTMLInputElement>(null);
  const shopCloseTimerRef = useRef<number | null>(null);

  const cancelShopClose = () => {
    if (shopCloseTimerRef.current !== null) {
      window.clearTimeout(shopCloseTimerRef.current);
      shopCloseTimerRef.current = null;
    }
  };

  const openShopMenu = () => {
    cancelShopClose();
    setShopMenuOpen(true);
  };

  const scheduleShopClose = () => {
    cancelShopClose();
    shopCloseTimerRef.current = window.setTimeout(() => {
      setShopMenuOpen(false);
    }, 110);
  };

  useEffect(() => () => cancelShopClose(), []);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 18);

      if (currentY < 48 || mobileOpen || shopMenuOpen) {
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
  }, [mobileOpen, shopMenuOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setMobileShopExpanded(false);
    setShopMenuOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShopMenuOpen(false);
        setMobileOpen(false);
        return;
      }

      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;

      const activeEl = document.activeElement as HTMLElement | null;
      const tag = activeEl?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        activeEl?.isContentEditable
      ) {
        return;
      }

      e.preventDefault();
      setVisible(true);

      const desktopInput = desktopSearchRef.current;
      if (desktopInput && desktopInput.offsetParent !== null) {
        desktopInput.focus();
        return;
      }

      setMobileOpen(true);
      window.requestAnimationFrame(() => {
        mobileSearchRef.current?.focus();
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
    { label: "New In", to: "/explore?filter=new" },
    { label: "PC Builder", to: "/pc-builder" },
    { label: "Offers", to: "/offers" },
  ];

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ease-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? "border-zinc-200/90 bg-white shadow-[0_6px_28px_rgba(9,9,11,0.08)]"
          : "border-zinc-200/80 bg-white/[0.98]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 text-[#09090B] sm:px-6 lg:px-10">
        {/* Left: Logo (homepage navigation) + Nav Links */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            to="/"
            aria-label="nexora home"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
          >
            <NexoraLogo variant="on-light" size="sm" showWordmark />
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {/* Shop with hover mega-menu */}
            <div
              className="relative"
              onMouseEnter={openShopMenu}
              onMouseLeave={scheduleShopClose}
            >
              <Link
                to="/explore"
                aria-expanded={shopMenuOpen}
                onClick={() => setShopMenuOpen(false)}
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#09090B] ring-1 ring-zinc-200/85 shadow-[0_1px_4px_rgba(9,9,11,0.06)] transition-shadow hover:ring-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
              >
                <span>Shop</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    shopMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {shopMenuOpen ? (
                <div
                  onMouseEnter={openShopMenu}
                  onMouseLeave={scheduleShopClose}
                  className="fixed top-16 left-0 right-0 z-50 px-4 pt-3 sm:px-6 lg:px-10"
                >
                  <div className="mx-auto max-w-[1400px]">
                    <ShopMegaMenu
                      open={shopMenuOpen}
                      activeCategory={activeCategory}
                      onSelectCategory={setActiveCategory}
                      onClose={() => setShopMenuOpen(false)}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="inline-flex shrink-0 items-center whitespace-nowrap px-3 py-1.5 text-[13px] font-medium text-zinc-700 transition-colors hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center/Right: Search (borderless + /) + Wishlist + Cart + Sign In */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <form onSubmit={handleSearchSubmit} className="relative hidden lg:block">
            <label htmlFor="nexora-nav-search" className="sr-only">
              Search devices, brands...
            </label>
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-400"
            />
            <input
              ref={desktopSearchRef}
              id="nexora-nav-search"
              type="text"
              role="searchbox"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search devices, brands..."
              className="h-9 w-52 xl:w-60 rounded-full bg-zinc-100/90 pl-9 pr-9 text-[13px] text-[#09090B] placeholder:text-zinc-400 transition-colors focus:bg-zinc-100 focus:outline-none"
            />
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-zinc-200/90 bg-white px-1.5 py-0.5 font-mono text-[10px] leading-none text-zinc-500"
            >
              /
            </kbd>
          </form>

          <Link
            to="/explore"
            aria-label="Search and explore catalogue"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#09090B] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
          >
            <Search size={16} aria-hidden="true" />
          </Link>

          {/* Wishlist (Auth-gated, borderless with subtle circular grey hover) */}
          <button
            type="button"
            onClick={openWishlist}
            aria-label={
              user
                ? `Open wishlist (${wishlistIds.length} saved)`
                : "Wishlist (sign in required)"
            }
            title={user ? "Saved wishlist" : "Sign in to use wishlist"}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
          >
            <Heart
              size={16}
              aria-hidden="true"
              className={wishlistIds.length > 0 && user ? "fill-[#5B21B6] text-[#5B21B6]" : ""}
            />
            {user && wishlistIds.length > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6D28D9] px-1 font-mono text-[10px] text-white tabular-nums">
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
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#7C3AED] px-1 font-mono text-[10px] text-white tabular-nums">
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
              className="hidden sm:inline-flex h-9 items-center gap-2 rounded-full bg-[#09090B] px-4 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
            >
              <User size={14} aria-hidden="true" />
              <span className="max-w-[96px] truncate">{user.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openSignIn()}
              className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-[#09090B] px-5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-800 transition-colors hover:bg-zinc-100 hover:text-[#09090B] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-zinc-200 bg-white/95 px-4 pb-5 pt-3 text-[#09090B] shadow-lg backdrop-blur-xl md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <label htmlFor="nexora-mobile-search" className="sr-only">
              Search devices, brands...
            </label>
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-400"
            />
            <input
              ref={mobileSearchRef}
              id="nexora-mobile-search"
              type="text"
              role="searchbox"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search devices, brands..."
              className="h-10 w-full rounded-full bg-zinc-100 pl-9 pr-9 text-sm text-[#09090B] placeholder:text-zinc-400 focus:outline-none"
            />
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] leading-none text-zinc-500"
            >
              /
            </kbd>
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <div className="rounded-xl">
              <div className="flex items-center justify-between rounded-full border border-zinc-200 bg-white px-3 py-2.5">
                <Link
                  to="/explore"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-[#09090B]"
                >
                  Shop
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileShopExpanded((prev) => !prev)}
                  aria-expanded={mobileShopExpanded}
                  aria-label="Toggle Shop categories"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-zinc-600 hover:bg-zinc-100"
                >
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      mobileShopExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {mobileShopExpanded ? (
                <div className="mb-2 space-y-1 pl-3 pr-2">
                  {SHOWCASE_CATEGORIES.map((category) => (
                    <Link
                      key={category.id}
                      to={category.shopHref}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs hover:bg-zinc-100"
                    >
                      <img
                        src={category.menuImageSrc ?? category.imageSrc}
                        alt=""
                        loading="lazy"
                        style={{ objectPosition: category.menuImagePosition ?? category.imagePosition }}
                        className="size-10 shrink-0 rounded-md object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-normal text-[#09090B]">{category.name}</p>
                        <p className="text-[11px] text-zinc-500">
                          {category.menuDescription ?? category.description}
                        </p>
                      </div>
                      <span
                        className="font-mono text-[10px]"
                        style={{ color: category.accent }}
                      >
                        {category.indexLabel}
                      </span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 hover:text-[#09090B]"
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-3 border-t border-zinc-200 pt-3">
            {user ? (
              <button
                type="button"
                onClick={signOut}
                className="w-full rounded-full bg-[#09090B] py-2.5 text-sm font-medium text-white hover:bg-[#5B21B6]"
              >
                Signed in as {user.name} · Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openSignIn()}
                className="w-full rounded-full bg-[#09090B] py-2.5 text-sm font-medium text-white hover:bg-[#5B21B6]"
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
