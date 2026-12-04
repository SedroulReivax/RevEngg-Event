import { useRef, useState } from "react";
import { Heart, Plus, Star } from "lucide-react";
import {
  formatINR,
  type CatalogProduct,
  type Product,
} from "../data/nexoraData";
import { useStore } from "../context/StoreContext";
import { HardwareVisual } from "./HardwareVisual";

interface ProductCardProps {
  product: Product;
  variant?: "light" | "dark";
}

export function ProductCard({ product, variant = "light" }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const isLight = variant === "light";

  return (
    <article
      className={`group flex flex-col justify-between rounded-[18px] border p-4 transition-colors duration-200 ${
        isLight
          ? "border-zinc-200 bg-white hover:border-[#6D28D9]/45"
          : "border-[#C4B5FD]/25 bg-[#100F17] hover:border-[#C4B5FD]/65"
      }`}
    >
      <div>
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-[12px] ${
            isLight ? "bg-[#F4F3FA]" : "bg-[#09090D]"
          }`}
        >
          <HardwareVisual
            kind={product.visual}
            theme={variant}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />

          {product.badge ? (
            <span
              className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                isLight
                  ? "bg-[#09090B] text-white"
                  : "border border-[#C4B5FD]/35 bg-[#09090B]/85 text-[#DDD6FE]"
              }`}
            >
              {product.badge}
            </span>
          ) : null}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
              isLight
                ? "border-zinc-200 bg-white/90 text-zinc-700 hover:border-[#6D28D9] hover:text-[#6D28D9]"
                : "border-white/15 bg-[#09090B]/80 text-zinc-300 hover:border-[#C4B5FD] hover:text-white"
            }`}
          >
            <Heart
              size={14}
              aria-hidden="true"
              className={saved ? "fill-[#6D28D9] text-[#6D28D9]" : ""}
            />
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] uppercase tracking-wider ${
                isLight ? "text-[#5B21B6]" : "text-[#C4B5FD]"
              }`}
            >
              {product.brand}
            </span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                isLight ? "text-zinc-500" : "text-zinc-400"
              }`}
            >
              {product.department}
            </span>
          </div>

          <h3
            className={`mt-1 text-base font-semibold tracking-tight ${
              isLight ? "text-zinc-950" : "text-white"
            }`}
          >
            {product.name}
          </h3>

          <p
            className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
              isLight ? "text-zinc-600" : "text-zinc-400"
            }`}
          >
            {product.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.specs.slice(0, 2).map((spec) => (
              <span
                key={spec}
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] ${
                  isLight
                    ? "bg-zinc-100 text-zinc-700"
                    : "bg-white/6 text-zinc-300"
                }`}
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`mt-4 flex items-center justify-between border-t pt-3 ${
          isLight ? "border-zinc-100" : "border-white/10"
        }`}
      >
        <div className="flex items-baseline gap-2">
          <span
            className={`font-mono text-base font-semibold tabular-nums ${
              isLight ? "text-zinc-950" : "text-white"
            }`}
          >
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice ? (
            <span
              className={`font-mono text-xs line-through tabular-nums ${
                isLight ? "text-zinc-500" : "text-zinc-400"
              }`}
            >
              ${product.originalPrice.toLocaleString()}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
            isLight
              ? "bg-[#09090B] text-white hover:bg-[#5B21B6]"
              : "bg-white text-[#09090B] hover:bg-[#C4B5FD]"
          }`}
        >
          <Plus size={13} aria-hidden="true" />
          Add
        </button>
      </div>
    </article>
  );
}

interface CatalogProductCardProps {
  product: CatalogProduct;
}

/** Explore Catalog card with subtle 3D tilt, lift, dual-image hover swap / single-image zoom, INR formatting, and expanding + ADD pill. */
export function CatalogProductCard({ product }: CatalogProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const saved = isWishlisted(product.id);
  const hasAlternateImage = Boolean(product.hoverImage);
  const imageBg = product.imageBg ?? "#FFFFFF";
  const isDarkImageSurface =
    imageBg.toLowerCase() === "#09090b" || imageBg.toLowerCase() === "#dc2626";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 5.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.hovered
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        transition: tilt.hovered
          ? "transform 160ms ease-out, box-shadow 220ms ease, border-color 220ms ease"
          : "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease, border-color 220ms ease",
      }}
      className="group flex h-full flex-col justify-between rounded-[18px] border border-zinc-200/90 bg-white p-3.5 shadow-[0_2px_10px_rgba(9,9,11,0.03)] hover:border-[#6D28D9]/45 hover:shadow-[0_18px_38px_-14px_rgba(9,9,11,0.14)]"
    >
      {/* Top 60%: Product Image Area */}
      <div>
        <div
          className="relative h-56 w-full overflow-hidden rounded-[13px] sm:h-60"
          style={{ backgroundColor: imageBg }}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className={`h-full w-full transition-all duration-300 ease-out ${
              product.imageFit === "cover" ? "object-cover" : "object-contain p-4"
            } ${
              hasAlternateImage
                ? "group-hover:opacity-0"
                : "group-hover:scale-[1.05]"
            }`}
          />

          {product.hoverImage ? (
            <img
              src={product.hoverImage}
              alt={product.hoverImageAlt ?? product.imageAlt}
              loading="lazy"
              className={`absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 ${
                product.imageFit === "cover" ? "object-cover" : "object-contain p-4"
              }`}
            />
          ) : null}

          {/* Conditional NEW badge (only rendered when explicitly true) */}
          {product.isNew === true ? (
            <span className="absolute top-3 left-3 rounded-full bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white uppercase">
              NEW
            </span>
          ) : null}

          {/* Independent Wishlist Heart */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={
              saved
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
              isDarkImageSurface
                ? "border-white/25 bg-black/35 text-white hover:bg-black/60"
                : "border-zinc-200/90 bg-white/90 text-zinc-700 hover:border-[#6D28D9] hover:text-[#6D28D9]"
            }`}
          >
            <Heart
              size={15}
              aria-hidden="true"
              className={saved ? "fill-[#6D28D9] text-[#6D28D9]" : ""}
            />
          </button>
        </div>

        {/* Brand + Rating Row */}
        <div className="mt-4 flex items-center justify-between gap-2 px-0.5">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-zinc-500 uppercase">
            {product.brand}
          </span>

          {product.rating != null ? (
            <div className="inline-flex items-center gap-1 font-mono text-xs text-zinc-800 tabular-nums">
              <Star
                size={13}
                aria-hidden="true"
                className="fill-[#F59E0B] text-[#F59E0B]"
              />
              <span className="font-medium">{product.rating.toFixed(1)}</span>
              {product.reviewCount != null ? (
                <span className="text-zinc-500">({product.reviewCount})</span>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Bold Product Name */}
        <h2 className="mt-1.5 min-h-[2.75rem] px-0.5 font-sans text-[15px] font-bold leading-snug tracking-tight text-[#09090B] line-clamp-2">
          {product.name}
        </h2>
      </div>

      {/* Bottom: Price & Expanding + ADD Pill */}
      <div className="mt-3 flex items-end justify-between gap-3 border-t border-zinc-100 px-0.5 pt-3">
        <div className="min-h-[2.25rem] flex flex-col justify-center">
          {product.price != null ? (
            <>
              <span className="font-sans text-base font-bold tracking-tight text-[#09090B] tabular-nums">
                {formatINR(product.price)}
              </span>
              {product.originalPrice != null ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-sans text-xs text-zinc-500 line-through tabular-nums">
                    {formatINR(product.originalPrice)}
                  </span>
                  {product.offerLabel ? (
                    <span className="rounded bg-[#5B21B6]/10 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wide text-[#5B21B6]">
                      {product.offerLabel}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          aria-label={`Add ${product.name} to cart`}
          className="group/add inline-flex h-9 items-center justify-center overflow-hidden rounded-full bg-[#09090B] px-2.5 text-white transition-all duration-200 ease-out hover:bg-[#6D28D9] hover:px-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
        >
          <Plus size={15} aria-hidden="true" className="shrink-0" />
          <span className="max-w-0 overflow-hidden font-mono text-[11px] font-semibold tracking-wider whitespace-nowrap opacity-0 transition-all duration-200 ease-out group-hover/add:ml-1.5 group-hover/add:max-w-[36px] group-hover/add:opacity-100 group-focus-visible/add:ml-1.5 group-focus-visible/add:max-w-[36px] group-focus-visible/add:opacity-100">
            ADD
          </span>
        </button>
      </div>
    </article>
  );
}
