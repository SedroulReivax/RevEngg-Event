import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import {
  CATALOG_BRANDS,
  CATALOG_CATEGORIES,
  EDITOR_PICK_IDS,
  EXPLORE_PRODUCTS,
  formatINR,
  type CatalogProduct,
} from "../data/nexoraData";
import { CatalogProductCard } from "../components/ProductCard";

type SortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "popular";

interface FilterState {
  category: string;
  brand: string;
  minPrice: string;
  maxPrice: string;
  minRating: number | null;
}

const ITEMS_PER_PAGE = 12;
const EDITOR_PICKS = new Set<string>(EDITOR_PICK_IDS);

const CATEGORY_SLUG_MAP: Record<string, string> = {
  accessories: "Accessories",
  headphones: "Headphones",
  laptops: "Laptops",
  smartphones: "Smartphones",
  smartwatches: "Smartwatches",
  tablets: "Tablets",
  audio: "Headphones",
  peripherals: "Accessories",
};

const EMPTY_FILTERS: FilterState = {
  category: "All Categories",
  brand: "All Brands",
  minPrice: "",
  maxPrice: "",
  minRating: null,
};

const RATING_THRESHOLDS = [
  { value: 4, label: "4 Stars & Above" },
  { value: 3, label: "3 Stars & Above" },
  { value: 2, label: "2 Stars & Above" },
];

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const paramFilter = searchParams.get("filter");
  const paramCategory = searchParams.get("category") ?? searchParams.get("department") ?? "";
  const paramBrand = searchParams.get("brand") ?? "";
  const paramQuery = searchParams.get("q") ?? "";
  const paramSort = searchParams.get("sort");
  const initialSort: SortOption =
    paramSort === "popular" ||
    paramSort === "price-asc" ||
    paramSort === "price-desc" ||
    paramSort === "rating-desc"
      ? paramSort
      : "newest";

  const mappedInitialCategory =
    CATEGORY_SLUG_MAP[paramCategory.toLowerCase()] ?? "All Categories";

  const hasDeepLinkFilter = Boolean(paramCategory || paramBrand || paramQuery || paramSort);
  const startsAsNewInLanding = paramFilter === "new" && !hasDeepLinkFilter;

  const [isInitialLandingView, setIsInitialLandingView] = useState(startsAsNewInLanding);
  const [searchQuery, setSearchQuery] = useState(paramQuery);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [currentPage, setCurrentPage] = useState(1);

  const hasCatalogBrand = EXPLORE_PRODUCTS.some(
    (p) => p.brand.toLowerCase() === paramBrand.toLowerCase(),
  );
  const initialBrand = hasCatalogBrand
    ? EXPLORE_PRODUCTS.find((p) => p.brand.toLowerCase() === paramBrand.toLowerCase())!.brand
    : "All Brands";

  const [draftFilters, setDraftFilters] = useState<FilterState>(() => ({
    category: mappedInitialCategory,
    brand: initialBrand,
    minPrice: "",
    maxPrice: "",
    minRating: null,
  }));

  const [appliedFilters, setAppliedFilters] = useState<FilterState>(() => ({
    category: mappedInitialCategory,
    brand: initialBrand,
    minPrice: "",
    maxPrice: "",
    minRating: null,
  }));

  const [priceError, setPriceError] = useState<string | null>(null);

  // Sync URL navigation clicks (e.g., clicking NEW IN vs Shop vs CategoryShowcase links)
  useEffect(() => {
    const nextCategory =
      CATEGORY_SLUG_MAP[paramCategory.toLowerCase()] ?? "All Categories";
    const matchedBrand = EXPLORE_PRODUCTS.find(
      (p) => p.brand.toLowerCase() === paramBrand.toLowerCase(),
    )?.brand;
    const nextBrand = matchedBrand ?? "All Brands";
    const nextHasDeepLink = Boolean(paramCategory || matchedBrand || paramQuery || paramSort);

    setSearchQuery(paramQuery);
    setSortBy(initialSort);
    setCurrentPage(1);
    setPriceError(null);

    if (paramFilter === "new" && !nextHasDeepLink) {
      setIsInitialLandingView(true);
      setDraftFilters(EMPTY_FILTERS);
      setAppliedFilters(EMPTY_FILTERS);
    } else {
      setIsInitialLandingView(false);
      const nextFilters: FilterState = {
        category: nextCategory,
        brand: nextBrand,
        minPrice: "",
        maxPrice: "",
        minRating: null,
      };
      setDraftFilters(nextFilters);
      setAppliedFilters(nextFilters);
    }
  }, [paramFilter, paramCategory, paramBrand, paramQuery, paramSort, initialSort]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value: SortOption) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleApplyFilters = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const minVal = draftFilters.minPrice.trim() ? Number(draftFilters.minPrice) : null;
    const maxVal = draftFilters.maxPrice.trim() ? Number(draftFilters.maxPrice) : null;

    if (minVal !== null && minVal < 0) {
      setPriceError("Minimum price cannot be negative.");
      return;
    }
    if (maxVal !== null && maxVal < 0) {
      setPriceError("Maximum price cannot be negative.");
      return;
    }
    if (minVal !== null && maxVal !== null && minVal > maxVal) {
      setPriceError("Minimum price cannot exceed maximum price.");
      return;
    }

    setPriceError(null);
    setIsInitialLandingView(false);
    setAppliedFilters({ ...draftFilters });
    setCurrentPage(1);
    setMobileFiltersOpen(false);

    if (paramFilter === "new") {
      const next = new URLSearchParams(searchParams);
      next.delete("filter");
      setSearchParams(next, { replace: true });
    }
  };

  const handleResetFilters = () => {
    setPriceError(null);
    setDraftFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
    setIsInitialLandingView(false);
    setCurrentPage(1);
    setMobileFiltersOpen(false);

    // Keep independent search query in URL if present; clear filter params
    const next = new URLSearchParams();
    if (searchQuery.trim()) {
      next.set("q", searchQuery.trim());
    }
    setSearchParams(next, { replace: true });
  };

  // Pipeline: dataset -> search -> category -> brand -> price -> rating -> sort -> paginate
  const filteredAndSortedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const useInitialFive = isInitialLandingView && !q;

    const baseDataset: CatalogProduct[] = useInitialFive
      ? EXPLORE_PRODUCTS.filter((p) => p.initialNewInOrder != null).sort(
          (a, b) => (a.initialNewInOrder ?? 99) - (b.initialNewInOrder ?? 99),
        )
      : [...EXPLORE_PRODUCTS].sort((a, b) =>
          a.pageGroup !== b.pageGroup
            ? a.pageGroup - b.pageGroup
            : a.pageOrder - b.pageOrder,
        );

    const minPriceNum = appliedFilters.minPrice.trim()
      ? Number(appliedFilters.minPrice)
      : null;
    const maxPriceNum = appliedFilters.maxPrice.trim()
      ? Number(appliedFilters.maxPrice)
      : null;

    const matching = baseDataset.filter((product) => {
      if (paramFilter === "editors-picks" && !EDITOR_PICKS.has(product.id)) return false;

      if (q) {
        const hay = `${product.name} ${product.brand} ${product.searchAlias ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (
        !useInitialFive &&
        appliedFilters.category !== "All Categories" &&
        product.category !== appliedFilters.category
      ) {
        return false;
      }

      if (
        !useInitialFive &&
        appliedFilters.brand !== "All Brands" &&
        product.brand.toLowerCase() !== appliedFilters.brand.toLowerCase()
      ) {
        return false;
      }

      if (minPriceNum !== null) {
        if (product.price == null || product.price < minPriceNum) return false;
      }

      if (maxPriceNum !== null) {
        if (product.price == null || product.price > maxPriceNum) return false;
      }

      if (appliedFilters.minRating !== null) {
        if (product.rating == null || product.rating < appliedFilters.minRating) {
          return false;
        }
      }

      return true;
    });

    if (sortBy === "newest") {
      return matching;
    }

    const sorted = [...matching];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => {
        if (a.price == null && b.price == null) return 0;
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return a.price - b.price;
      });
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => {
        if (a.price == null && b.price == null) return 0;
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return b.price - a.price;
      });
    } else if (sortBy === "rating-desc") {
      sorted.sort((a, b) => {
        if (a.rating == null && b.rating == null) return 0;
        if (a.rating == null) return 1;
        if (b.rating == null) return -1;
        return b.rating - a.rating;
      });
    } else if (sortBy === "popular") {
      sorted.sort((a, b) => b.popularityScore - a.popularityScore);
    }

    return sorted;
  }, [isInitialLandingView, searchQuery, appliedFilters, sortBy, paramFilter]);

  const totalMatching = filteredAndSortedProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalMatching / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleProducts = filteredAndSortedProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const filterPanelBody = (
    <form onSubmit={handleApplyFilters} className="space-y-6">
      {/* Panel Heading */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-4">
        <div className="flex items-center gap-2 text-[#09090B]">
          <SlidersHorizontal size={15} aria-hidden="true" className="text-[#5B21B6]" />
          <span className="font-mono text-xs font-semibold tracking-[0.14em] uppercase">
            FILTERS
          </span>
        </div>

        <button
          type="button"
          onClick={handleResetFilters}
          className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase transition-colors hover:text-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
        >
          RESET FILTERS
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
          CATEGORY
        </p>
        <div className="mt-2.5 space-y-1">
          {["All Categories", ...CATALOG_CATEGORIES].map((cat) => {
            const active = draftFilters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() =>
                  setDraftFilters((prev) => ({ ...prev, category: cat }))
                }
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] ${
                  active
                    ? "bg-[#09090B] text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
          BRAND
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["All Brands", ...CATALOG_BRANDS].map((brand) => {
            const active = draftFilters.brand === brand;
            return (
              <button
                key={brand}
                type="button"
                onClick={() =>
                  setDraftFilters((prev) => ({ ...prev, brand }))
                }
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] ${
                  active
                    ? "border-[#5B21B6] bg-[#5B21B6] text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range (₹) */}
      <div>
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
          PRICE RANGE (₹)
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="filter-price-min" className="block text-[11px] text-zinc-500">
              Min (₹)
            </label>
            <input
              id="filter-price-min"
              type="number"
              min={0}
              step={500}
              inputMode="numeric"
              value={draftFilters.minPrice}
              onChange={(e) => {
                setPriceError(null);
                setDraftFilters((prev) => ({ ...prev, minPrice: e.target.value }));
              }}
              placeholder="0"
              className="mt-1 h-9 w-full rounded-xl border border-zinc-200 bg-[#FAFAFC] px-2.5 font-sans text-xs text-[#09090B] tabular-nums focus:border-[#5B21B6] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="filter-price-max" className="block text-[11px] text-zinc-500">
              Max (₹)
            </label>
            <input
              id="filter-price-max"
              type="number"
              min={0}
              step={500}
              inputMode="numeric"
              value={draftFilters.maxPrice}
              onChange={(e) => {
                setPriceError(null);
                setDraftFilters((prev) => ({ ...prev, maxPrice: e.target.value }));
              }}
              placeholder="1,50,000"
              className="mt-1 h-9 w-full rounded-xl border border-zinc-200 bg-[#FAFAFC] px-2.5 font-sans text-xs text-[#09090B] tabular-nums focus:border-[#5B21B6] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {(draftFilters.minPrice || draftFilters.maxPrice) && !priceError ? (
          <p className="mt-1.5 font-mono text-[10px] text-zinc-500 tabular-nums">
            {draftFilters.minPrice ? formatINR(Number(draftFilters.minPrice)) : "₹0"} —{" "}
            {draftFilters.maxPrice ? formatINR(Number(draftFilters.maxPrice)) : "Any"}
          </p>
        ) : null}

        {priceError ? (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
            {priceError}
          </p>
        ) : null}
      </div>

      {/* Customer Rating */}
      <div>
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
          CUSTOMER RATING
        </p>
        <div className="mt-2.5 space-y-1.5">
          {RATING_THRESHOLDS.map((item) => {
            const active = draftFilters.minRating === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() =>
                  setDraftFilters((prev) => ({
                    ...prev,
                    minRating: prev.minRating === item.value ? null : item.value,
                  }))
                }
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] ${
                  active
                    ? "border-[#5B21B6] bg-[#5B21B6]/10 text-[#4C1D95]"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Star
                    size={13}
                    aria-hidden="true"
                    className="fill-[#F59E0B] text-[#F59E0B]"
                  />
                  {item.label}
                </span>
                {active ? (
                  <span className="h-2 w-2 rounded-full bg-[#5B21B6]" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Apply Filters CTA */}
      <button
        type="submit"
        className="w-full rounded-xl bg-[#5B21B6] py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#4C1D95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] focus-visible:ring-offset-2"
      >
        APPLY FILTERS
      </button>
    </form>
  );

  return (
    <main className="min-h-screen bg-[#FAFAFC] pt-24 pb-20 text-[#09090B]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Page Header + Search & Sort Toolbar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
              ALL / ALL COLLECTIONS IN
            </p>
            <h1 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              Explore Catalog
            </h1>
            <p className="mt-2 font-sans text-xs font-normal tracking-[0.06em] text-zinc-500 uppercase tabular-nums">
              SHOWING {visibleProducts.length} OF {totalMatching} PREMIUM ELECTRONICS
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Bar */}
            <div className="relative flex-1 sm:flex-initial">
              <label htmlFor="explore-catalog-search" className="sr-only">
                Search in catalog
              </label>
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-400"
              />
              <input
                id="explore-catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search in catalog"
                className="h-10 w-full rounded-xl border border-zinc-200 bg-white pr-9 pl-9 text-xs text-[#09090B] placeholder:text-zinc-400 focus:border-[#5B21B6] focus:outline-none sm:w-64"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Native Sort Dropdown */}
            <div>
              <label htmlFor="explore-catalog-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="explore-catalog-sort"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="h-10 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-[#09090B] focus:border-[#5B21B6] focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-[#09090B] lg:hidden"
            >
              <SlidersHorizontal size={14} aria-hidden="true" className="text-[#5B21B6]" />
              Filters
            </button>
          </div>
        </div>

        {/* Subtle Horizontal Separator */}
        <div className="my-7 h-px w-full bg-[#09090B]/10" />

        {/* Main Catalogue Layout: Left Floating Filter Panel + Right 3-Col Product Grid */}
        <div className="flex flex-col items-start gap-8 lg:flex-row">
          {/* Desktop Floating Filter Panel */}
          <aside aria-label="Catalogue filters" className="hidden w-[272px] shrink-0 lg:block">
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(9,9,11,0.05)]">
              {filterPanelBody}
            </div>
          </aside>

          {/* Mobile/Tablet Floating Filter Panel */}
          {mobileFiltersOpen ? (
            <div className="w-full rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_12px_32px_rgba(9,9,11,0.08)] lg:hidden">
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-full p-1 text-zinc-500 hover:bg-zinc-100"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              {filterPanelBody}
            </div>
          ) : null}

          {/* Right Product Grid & Pagination */}
          <div className="w-full min-w-0 flex-1">
            {visibleProducts.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center shadow-[0_4px_20px_rgba(9,9,11,0.03)]">
                <p className="text-base font-semibold text-[#09090B]">
                  No products match your current search or filter settings.
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Adjust your filters or reset to browse all 24 curated electronics.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 rounded-xl bg-[#5B21B6] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#4C1D95]"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProducts.map((product) => (
                  <CatalogProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination: PREVIOUS  1  2  NEXT */}
            {totalMatching > ITEMS_PER_PAGE ? (
              <nav
                aria-label="Catalog pagination"
                className="mt-10 flex items-center justify-center gap-2 border-t border-[#09090B]/10 pt-8"
              >
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#09090B] uppercase transition-colors hover:border-[#5B21B6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  PREVIOUS
                </button>

                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                    const active = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        aria-current={active ? "page" : undefined}
                        onClick={() => {
                          setCurrentPage(pageNum);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`flex h-9 w-9 items-center justify-center rounded-xl font-mono text-xs font-semibold transition-colors ${
                          active
                            ? "bg-[#5B21B6] text-white"
                            : "border border-zinc-200 bg-white text-[#09090B] hover:border-[#5B21B6]"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#09090B] uppercase transition-colors hover:border-[#5B21B6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  NEXT
                </button>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
