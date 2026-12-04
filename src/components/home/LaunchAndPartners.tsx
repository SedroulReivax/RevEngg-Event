import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles, Star } from "lucide-react";
import {
  AUTHORISED_PARTNERS,
  CUSTOMER_REVIEWS,
  FOUR_PILLAR_CARDS,
} from "../../data/nexoraData";

export function LaunchAndPartners() {
  const repeatedPartners = [...AUTHORISED_PARTNERS, ...AUTHORISED_PARTNERS];

  return (
    <section className="bg-[#FAFAFC] py-16 text-[#09090B] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Horizontal gradient black-to-purple NEXORA LAUNCH SPECIAL container */}
        <div
          className="relative overflow-hidden rounded-[22px] p-8 text-white sm:p-12"
          style={{
            background:
              "linear-gradient(112deg, #07070A 0%, #160E29 52%, #5B21B6 100%)",
          }}
        >
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C4B5FD]/35 bg-white/8 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#DDD6FE]">
                <Sparkles size={12} aria-hidden="true" />
                NEXORA LAUNCH SPECIAL
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Two curated{" "}
                <span className="serif-accent-light font-normal">launch bundles</span>{" "}
                with bench certification included.
              </h2>
              <p className="mt-2.5 text-sm text-zinc-300">
                Direct partner allocation on Studio Node X1 and Lumen 6K OLED — valid while batch 01 remains in stock.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/offers"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#DDD6FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                View 2 launch deals
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/pc-builder"
                className="inline-flex items-center gap-2 rounded-full border border-[#C4B5FD]/40 bg-white/8 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/16"
              >
                Open PC Builder
              </Link>
            </div>
          </div>
        </div>

        {/* 4-Section Card Grid with thin shared boundaries */}
        <div className="mt-14 overflow-hidden rounded-[18px] border border-zinc-900/15 bg-zinc-900/15">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PILLAR_CARDS.map((card) => (
              <div key={card.id} className="flex flex-col justify-between bg-white p-6 sm:p-7">
                <div>
                  <p className="eyebrow-code">{card.code}</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-950">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {card.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AUTHORISED PARTNERS Marquee: hollowed-out low-opacity brand names */}
      <div className="mt-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <p className="eyebrow-code">AUTHORISED PARTNERS · CLICK TO FILTER</p>
        </div>

        <div className="marquee-pause-hover mt-5 overflow-hidden border-y border-zinc-200/80 py-7">
          <div className="animate-marquee-left items-center gap-12 pr-12">
            {repeatedPartners.map((brand, idx) => {
              const isDuplicate = idx >= AUTHORISED_PARTNERS.length;
              return (
                <Link
                  key={`${brand}-${idx}`}
                  to={`/explore?brand=${encodeURIComponent(brand)}`}
                  aria-hidden={isDuplicate || undefined}
                  tabIndex={isDuplicate ? -1 : undefined}
                  className="partner-outline-btn shrink-0 focus-visible:outline-none"
                  title={`Filter Explore by ${brand}`}
                >
                  <span className="partner-outline-text font-sans text-4xl font-bold tracking-tight sm:text-5xl">
                    {brand}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* CUSTOMERS — 3 names and their reviews */}
      <div className="mx-auto mt-20 max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <p className="eyebrow-code">CUSTOMERS</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Trusted by <span className="serif-accent font-normal">working studios</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-[18px] border border-zinc-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-[#5B21B6]" aria-label="5 out of 5 rating">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={14} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-zinc-700">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-zinc-100 pt-4">
                <p className="text-sm font-semibold text-zinc-950">{review.name}</p>
                <p className="text-xs text-zinc-500">
                  {review.role} · {review.purchasedItem}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
