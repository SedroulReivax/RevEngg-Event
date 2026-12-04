import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SHOWCASE_CATEGORIES, type ShowcaseCategory } from "../data/categoriesData";

interface ShopMegaMenuProps {
  open: boolean;
  activeCategory: ShowcaseCategory;
  onSelectCategory: (category: ShowcaseCategory) => void;
  onClose: () => void;
}

export function ShopMegaMenu({
  open,
  activeCategory,
  onSelectCategory,
  onClose,
}: ShopMegaMenuProps) {
  if (!open) return null;

  const totalCount = String(SHOWCASE_CATEGORIES.length).padStart(2, "0");

  return (
    <div
      role="region"
      aria-label="Shop categories"
      className="w-full max-w-[820px] overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(9,9,11,0.18)]"
    >
      <div className="flex flex-col md:flex-row">
        {/* Left 60%: Category list */}
        <div className="w-full p-5 sm:p-6 md:w-[60%]">
          <p className="mb-3 px-2.5 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-zinc-400">
            CATEGORIES
          </p>

          <ul className="space-y-1">
            {SHOWCASE_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategory.id;
              return (
                <li key={category.id}>
                  <Link
                    to={category.shopHref}
                    onMouseEnter={() => onSelectCategory(category)}
                    onFocus={() => onSelectCategory(category)}
                    onClick={onClose}
                    style={{
                      backgroundColor: isSelected
                        ? `rgba(${category.accentRgb}, 0.08)`
                        : "transparent",
                    }}
                    className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-normal leading-snug text-[#09090B]">
                        {category.name}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] font-normal text-zinc-500">
                        {category.menuDescription ?? category.description}
                      </p>
                    </div>

                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      style={{ color: category.accent }}
                      className={`shrink-0 transition-all duration-150 ${
                        isSelected
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-1 opacity-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right 40%: Hovered category preview image + metadata */}
        <div className="relative min-h-[240px] w-full overflow-hidden bg-[#0D0D12] md:min-h-[300px] md:w-[40%]">
          {SHOWCASE_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory.id;
            const imgSrc = category.menuImageSrc ?? category.imageSrc;
            return (
              <img
                key={category.id}
                src={imgSrc}
                alt={category.imageAlt}
                style={{
                  objectPosition: category.menuImagePosition ?? category.imagePosition ?? "50% 50%",
                }}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
                  isSelected ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              />
            );
          })}

          {/* Subtle overall darkening overlay + bottom gradient scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/22"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/10"
          />

          <div className="relative z-10 flex h-full min-h-[240px] flex-col justify-end p-5 text-white md:min-h-[300px]">
            <p
              className="font-mono text-[11px] font-medium tracking-[0.14em]"
              style={{ color: activeCategory.accentSoft }}
            >
              {activeCategory.indexLabel} / {totalCount}
            </p>
            <h3 className="mt-1 text-xl font-medium tracking-tight text-white">
              {activeCategory.name}
            </h3>
            <Link
              to={activeCategory.shopHref}
              onClick={onClose}
              className="mt-2.5 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
            >
              <span>BROWSE COLLECTION</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
