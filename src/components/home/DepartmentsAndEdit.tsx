import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { CATALOG_PRODUCTS, EDITOR_PICK_IDS, type CatalogProduct } from "../../data/nexoraData";
import { SHOWCASE_CATEGORIES, type ShowcaseCategory } from "../../data/categoriesData";
import { CatalogProductCard } from "../ProductCard";

type EditCollectionKey = "edit-topics" | "trending" | "just-landed";

interface EditCollectionConfig {
  key: EditCollectionKey;
  label: string;
  productIds: readonly string[];
  ctaText: string;
  ctaHref: string;
}

const EDIT_COLLECTIONS: EditCollectionConfig[] = [
  {
    key: "edit-topics",
    label: "Edit Topics",
    productIds: EDITOR_PICK_IDS,
    ctaText: "See all editor's picks",
    ctaHref: "/explore?filter=editors-picks",
  },
  {
    key: "trending",
    label: "Trending",
    productIds: [
      "samsung-galaxy-z-fold6",
      "sony-wf-1000xm5",
      "apple-watch-series-10",
      "bose-quietcomfort-45",
    ],
    ctaText: "See all trending",
    ctaHref: "/explore?sort=popular",
  },
  {
    key: "just-landed",
    label: "Just Landed",
    productIds: [
      "oneplus-buds-pro-2",
      "apple-iphone-16",
      "samsung-galaxy-s25-plus",
      "oneplus-13",
    ],
    ctaText: "See all just landed",
    ctaHref: "/explore?filter=new",
  },
];

interface DepartmentCardProps {
  category: ShowcaseCategory;
  deviceCount: number;
  className?: string;
}

function DepartmentPanel({ category, deviceCount, className = "" }: DepartmentCardProps) {
  const imageSrc = category.menuImageSrc ?? category.imageSrc;
  const imagePos = category.menuImagePosition ?? category.imagePosition ?? "50% 50%";

  return (
    <Link
      to={category.shopHref}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-[20px] border border-zinc-200/80 bg-[#0B0B10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] ${className}`}
    >
      {/* Full-bleed shared category photograph */}
      <img
        src={imageSrc}
        alt={category.imageAlt}
        loading="lazy"
        style={{ objectPosition: imagePos }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Darkest bottom gradient fading cleanly to transparent at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/32 to-transparent"
      />

      {/* Subtle category-specific color tint appearing on hover */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: `rgba(${category.accentRgb}, 0.24)` }}
        className="pointer-events-none absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(180deg, rgba(${category.accentRgb}, 0.14) 0%, rgba(${category.accentRgb}, 0.24) 100%)`,
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Bottom bar: Count + Title at bottom-left, hover-only arrow at bottom-right */}
      <div className="relative z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-white/80 uppercase">
            {deviceCount} {deviceCount === 1 ? "Device" : "Devices"}
          </p>
          <h3 className="mt-1 font-sans text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
            {category.name}
          </h3>
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 translate-y-1.5 scale-95 items-center justify-center rounded-full bg-white text-[#09090B] opacity-0 shadow-md transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
        >
          <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}

export function DepartmentsAndEdit() {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeCollectionKey, setActiveCollectionKey] =
    useState<EditCollectionKey>("edit-topics");

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    CATALOG_PRODUCTS.forEach((product) => {
      map[product.category] = (map[product.category] ?? 0) + 1;
    });
    return map;
  }, []);

  const byCategoryId = useMemo(() => {
    const map: Record<string, ShowcaseCategory> = {};
    SHOWCASE_CATEGORIES.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const smartphones = byCategoryId["smartphones"];
  const laptops = byCategoryId["laptops"];
  const headphones = byCategoryId["headphones"];
  const tablets = byCategoryId["tablets"];
  const smartwatches = byCategoryId["smartwatches"];
  const accessories = byCategoryId["accessories"];

  const activeCollection =
    EDIT_COLLECTIONS.find((c) => c.key === activeCollectionKey) ?? EDIT_COLLECTIONS[0];

  const activeProducts = useMemo(() => {
    return activeCollection.productIds
      .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id))
      .filter((p): p is CatalogProduct => Boolean(p));
  }, [activeCollection]);

  return (
    <section className="bg-[#FAFAFC] py-16 text-[#09090B] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* DEPARTMENTS */}
        <div>
          <div>
            <p className="eyebrow-code">THE DEPARTMENTS</p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              six aisles.
            </h2>
            <p className="mt-2 font-sans text-base text-zinc-600 sm:text-lg">
              <span className="font-serif italic text-[#6D28D9]">Nothing</span> filler.
            </p>
          </div>

          {/* Hierarchical 6-Category Bento Grid (Smartphones prominent -> Laptops -> Headphones -> Tablets/Smartwatches/Accessories) */}
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* 1. Smartphones: largest & most prominent (5 cols instead of excessive width, full 2-row height) */}
            {smartphones ? (
              <DepartmentPanel
                category={smartphones}
                deviceCount={categoryCounts[smartphones.name] ?? 0}
                className="min-h-[340px] lg:col-span-5 lg:min-h-[556px]"
              />
            ) : null}

            {/* Right asymmetric region */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              {/* Top row: 2. Laptops (wider) + 3. Headphones */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                {laptops ? (
                  <DepartmentPanel
                    category={laptops}
                    deviceCount={categoryCounts[laptops.name] ?? 0}
                    className="min-h-[268px] sm:col-span-7"
                  />
                ) : null}
                {headphones ? (
                  <DepartmentPanel
                    category={headphones}
                    deviceCount={categoryCounts[headphones.name] ?? 0}
                    className="min-h-[268px] sm:col-span-5"
                  />
                ) : null}
              </div>

              {/* Bottom row: 4. Tablets, 5. Smartwatches, 6. Accessories */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {tablets ? (
                  <DepartmentPanel
                    category={tablets}
                    deviceCount={categoryCounts[tablets.name] ?? 0}
                    className="min-h-[272px]"
                  />
                ) : null}
                {smartwatches ? (
                  <DepartmentPanel
                    category={smartwatches}
                    deviceCount={categoryCounts[smartwatches.name] ?? 0}
                    className="min-h-[272px]"
                  />
                ) : null}
                {accessories ? (
                  <DepartmentPanel
                    category={accessories}
                    deviceCount={categoryCounts[accessories.name] ?? 0}
                    className="min-h-[272px]"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* THE EDIT */}
        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow-code">THE EDIT</p>
              <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#09090B] sm:text-4xl">
                What people are{" "}
                <span className="font-serif font-normal italic text-[#6D28D9]">actually</span>{" "}
                buying.
              </h2>
            </div>

            {/* 3-Option Segmented Pill Tabs */}
            <div
              role="tablist"
              aria-label="The Edit product collections"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-zinc-200/90 bg-white p-1 shadow-[0_2px_10px_rgba(9,9,11,0.04)]"
            >
              {EDIT_COLLECTIONS.map((tab) => {
                const isSelected = tab.key === activeCollectionKey;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCollectionKey(tab.key)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] sm:text-[13px] ${
                      isSelected
                        ? "bg-[#09090B] text-white"
                        : "text-zinc-600 hover:text-[#09090B]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeCollection.key}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeProducts.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </motion.div>

          {/* Dynamic Collection Footer Pill */}
          <div className="mt-9 flex justify-center">
            <Link
              to={activeCollection.ctaHref}
              className="inline-flex items-center gap-3.5 rounded-full border border-zinc-200/90 bg-white py-2 pr-2 pl-5 text-sm font-medium text-[#09090B] shadow-[0_2px_12px_rgba(9,9,11,0.05)] transition-all duration-200 hover:border-zinc-300 hover:shadow-[0_6px_20px_rgba(9,9,11,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
            >
              <span>{activeCollection.ctaText}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#09090B] text-white">
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
