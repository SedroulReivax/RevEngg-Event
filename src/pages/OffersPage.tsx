import { Tag } from "lucide-react";
import { ACTIVE_OFFERS, PRODUCTS } from "../data/nexoraData";
import { useStore } from "../context/StoreContext";
import { HardwareVisual } from "../components/HardwareVisual";

export function OffersPage() {
  const { addToCart } = useStore();

  return (
    <main className="min-h-screen bg-[#FAFAFC] pt-24 pb-20 text-[#09090B]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="border-b border-zinc-200 pb-6">
          <p className="eyebrow-code">ACTIVE OFFERS · 02 DEALS</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            nexora <span className="serif-accent font-normal">Launch Deals</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-600">
            Currently featuring 2 verified partner allocations with direct bench markdowns.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {ACTIVE_OFFERS.map((offer) => {
            const product = PRODUCTS.find((p) => p.id === offer.productId) ?? PRODUCTS[0];
            return (
              <article
                key={offer.id}
                className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-zinc-200 bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B21B6] px-3 py-1 font-mono text-[11px] font-medium text-white">
                      <Tag size={12} aria-hidden="true" />
                      {offer.discountBadge}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {offer.validNote}
                    </span>
                  </div>

                  <div className="mt-5 h-52 w-full overflow-hidden rounded-2xl bg-[#F4F3FA]">
                    <HardwareVisual kind={product.visual} theme="light" className="h-full w-full" />
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950">
                    {offer.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-600">{offer.subtitle}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-2xl font-semibold text-zinc-950 tabular-nums">
                        ${offer.price.toLocaleString()}
                      </span>
                      <span className="font-mono text-sm text-zinc-400 line-through tabular-nums">
                        ${offer.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#5B21B6]">
                      CODE: {offer.code}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="rounded-full bg-[#09090B] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5B21B6]"
                  >
                    Claim Deal
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
