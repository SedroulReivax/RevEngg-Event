import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { DEPARTMENTS, PRODUCTS } from "../../data/nexoraData";
import { HardwareVisual } from "../HardwareVisual";
import { ProductCard } from "../ProductCard";

export function DepartmentsAndEdit() {
  const editProducts = PRODUCTS.filter((p) => p.isEditPick);

  return (
    <section className="bg-[#FAFAFC] pb-20 text-[#09090B] sm:pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* THE DEPARTMENTS — 6-element Bento Grid */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow-code">THE DEPARTMENTS</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Six labs of <span className="serif-accent font-normal">dedicated</span> hardware
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#5B21B6] hover:underline"
            >
              Full catalog <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[212px]">
            {DEPARTMENTS.map((dept) => (
              <Link
                key={dept.id}
                to={`/explore?department=${encodeURIComponent(dept.filterKey)}`}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-zinc-200 bg-white p-5 transition-colors hover:border-[#5B21B6]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] ${
                  dept.featured ? "sm:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#5B21B6]">
                      {dept.countLabel}
                    </span>
                    <h3
                      className={`mt-1 font-semibold tracking-tight text-zinc-950 ${
                        dept.featured ? "text-2xl sm:text-3xl" : "text-lg"
                      }`}
                    >
                      {dept.name}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600">{dept.tagline}</p>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition-colors group-hover:border-[#5B21B6] group-hover:bg-[#5B21B6] group-hover:text-white">
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>

                <div
                  className={`mt-4 w-full overflow-hidden rounded-xl bg-[#F4F3FA] ${
                    dept.featured ? "h-48 lg:flex-1 lg:min-h-0" : "h-24 lg:flex-1 lg:min-h-0"
                  }`}
                >
                  <HardwareVisual
                    kind={dept.visual}
                    theme="light"
                    className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* THE EDIT */}
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow-code">THE EDIT</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Curated picks from{" "}
                <span className="serif-accent font-normal">this week&rsquo;s</span> bench
              </h2>
            </div>
            <Link
              to="/explore"
              className="rounded-full border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-[#5B21B6] hover:bg-[#5B21B6] hover:text-white"
            >
              Explore all products
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {editProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="light" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
