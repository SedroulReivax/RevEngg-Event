import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, Search, X } from "lucide-react";
import { AUTHORISED_PARTNERS, DEPARTMENTS, PRODUCTS } from "../data/nexoraData";
import { ProductCard } from "../components/ProductCard";

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedBrand = searchParams.get("brand") ?? "All";
  const selectedCategory = searchParams.get("category") ?? "";
  const categoryDeptMap: Record<string, string> = {
    laptops: "Laptops",
    headphones: "Audio",
    accessories: "Peripherals",
  };
  const categoryLabelMap: Record<string, string> = {
    smartphones: "Smartphones",
    laptops: "Laptops",
    headphones: "Headphones",
    smartwatches: "Smartwatches",
    tablets: "Tablets",
    accessories: "Accessories",
  };
  const selectedDept =
    searchParams.get("department") ?? categoryDeptMap[selectedCategory] ?? "All";
  const activeCategoryLabel = categoryLabelMap[selectedCategory] ?? "";
  const onlyNew = searchParams.get("filter") === "new";
  const query = searchParams.get("q") ?? "";
  const sortOrder = searchParams.get("sort") ?? "featured";

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (key === "department") {
      next.delete("category");
    }
    if (!value || value === "All") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedBrand !== "All" && p.brand !== selectedBrand) return false;
      if (selectedDept !== "All" && p.department !== selectedDept) return false;
      if (onlyNew && !p.isNew) return false;
      if (qLower) {
        const hay = `${p.name} ${p.brand} ${p.department} ${p.specs.join(" ")}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    if (sortOrder === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedBrand, selectedDept, onlyNew, query, sortOrder]);

  const filterSidebarContent = (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <span className="eyebrow-code">FILTER HARDWARE</span>
        <button
          type="button"
          onClick={resetFilters}
          className="font-mono text-[11px] text-zinc-500 hover:text-[#5B21B6]"
        >
          Reset
        </button>
      </div>

      {/* New In Toggle */}
      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-900">
        <span>New In Only</span>
        <input
          type="checkbox"
          checked={onlyNew}
          onChange={(e) => updateParam("filter", e.target.checked ? "new" : null)}
          className="h-4 w-4 accent-[#5B21B6]"
        />
      </label>

      {/* Departments */}
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Department
        </p>
        <div className="mt-2.5 space-y-1">
          {["All", ...DEPARTMENTS.map((d) => d.filterKey)].map((dept) => {
            const active = selectedDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => updateParam("department", dept)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#09090B] text-white"
                    : "text-zinc-700 hover:bg-zinc-200/70"
                }`}
              >
                <span>{dept}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Authorised Brands */}
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Authorised Partner
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["All", ...AUTHORISED_PARTNERS].map((brand) => {
            const active = selectedBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                onClick={() => updateParam("brand", brand)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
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
    </div>
  );

  return (
    <main className="min-h-screen bg-[#FAFAFC] pt-24 pb-20 text-[#09090B]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow-code">NEXORA CATALOG</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Explore{" "}
              <span className="serif-accent font-normal">
                {selectedBrand !== "All"
                  ? selectedBrand
                  : activeCategoryLabel
                    ? activeCategoryLabel
                    : selectedDept !== "All"
                      ? selectedDept
                      : onlyNew
                        ? "New Arrivals"
                        : "All Hardware"}
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <label htmlFor="explore-search" className="sr-only">
                Filter products by keyword
              </label>
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-400"
              />
              <input
                id="explore-search"
                type="search"
                value={query}
                onChange={(e) => updateParam("q", e.target.value || null)}
                placeholder="Filter by model or spec…"
                className="h-9 w-56 rounded-full border border-zinc-300 bg-white pl-9 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#5B21B6] focus:outline-none"
              />
            </div>

            <label htmlFor="explore-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="explore-sort"
              value={sortOrder}
              onChange={(e) => updateParam("sort", e.target.value)}
              className="h-9 rounded-full border border-zinc-300 bg-white px-3.5 text-xs font-medium text-zinc-800 focus:border-[#5B21B6] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 text-xs font-medium text-zinc-800 lg:hidden"
            >
              <Filter size={14} aria-hidden="true" />
              Filters
            </button>
          </div>
        </div>

        {/* Sidebar + Grid */}
        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
          {/* Desktop Left Sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 rounded-[18px] border border-zinc-200 bg-[#F4F3FA]/70 p-5">
              {filterSidebarContent}
            </div>
          </aside>

          {/* Mobile Filters Panel */}
          {mobileFiltersOpen ? (
            <div className="rounded-[18px] border border-zinc-200 bg-white p-5 lg:hidden">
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
              {filterSidebarContent}
            </div>
          ) : null}

          {/* Product Grid */}
          <div className="min-w-0 flex-1">
            {activeCategoryLabel && !categoryDeptMap[selectedCategory] && (
              <div className="mb-4 flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-600">
                <span>
                  <strong className="font-medium text-zinc-900">{activeCategoryLabel}</strong>{" "}
                  catalog items are not stocked yet — showing available hardware.
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-mono text-[11px] uppercase tracking-wider text-[#5B21B6] hover:underline"
                >
                  Clear
                </button>
              </div>
            )}
            <p className="mb-4 font-mono text-xs text-zinc-500 tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} verified systems &amp; parts
            </p>

            {filteredProducts.length === 0 ? (
              <div className="rounded-[18px] border border-zinc-200 bg-white p-12 text-center">
                <p className="text-base font-medium text-zinc-900">
                  No hardware matched your current filter combination.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-[#09090B] px-5 py-2 text-xs font-medium text-white hover:bg-[#5B21B6]"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant="light" />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
