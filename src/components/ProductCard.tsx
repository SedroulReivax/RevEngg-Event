import { Heart, Plus } from "lucide-react";
import type { Product } from "../data/nexoraData";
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
