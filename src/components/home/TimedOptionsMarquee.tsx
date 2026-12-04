import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { MARQUEE_ITEMS, TIMED_OPTIONS } from "../../data/nexoraData";

export function TimedOptionsMarquee() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TIMED_OPTIONS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const current = TIMED_OPTIONS[activeIdx];
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section className="bg-[#FAFAFC] pt-16 pb-12 text-[#09090B] sm:pt-20">
      {/* 6 Timeout-cycling options */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 rounded-[18px] border border-zinc-200 bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="eyebrow-code">06 CORE CAPABILITIES · AUTO-ROTATING</p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              {current.headline}
            </h2>
            <p className="mt-2 text-sm text-zinc-600">{current.subline}</p>
            <div className="mt-5 flex items-center gap-4">
              <span className="rounded-full bg-[#F3F0FF] px-3 py-1 font-mono text-xs font-medium text-[#5B21B6]">
                {current.metric}
              </span>
              <Link
                to={`/explore?department=${encodeURIComponent(current.departmentFilter)}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:text-[#5B21B6]"
              >
                View {current.departmentFilter}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-[460px]">
            {TIMED_OPTIONS.map((option, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative overflow-hidden rounded-xl border px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] ${
                    active
                      ? "border-[#5B21B6] bg-[#09090B] text-white"
                      : "border-zinc-200 bg-[#FAFAFC] text-zinc-700 hover:border-zinc-300"
                  }`}
                >
                  <span className="block font-mono text-[10px] opacity-60">0{idx + 1}</span>
                  <span className="mt-1 block truncate text-xs font-medium">
                    {option.label}
                  </span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#C4B5FD]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dual Marquees: Same content — Row 1 solid neutral sans, Row 2 lower opacity */}
      <div className="marquee-pause-hover mt-14 space-y-3 overflow-hidden border-y border-zinc-200/80 py-6">
        <div className="overflow-hidden">
          <div className="animate-marquee-left items-center gap-10 pr-10">
            {repeatedItems.map((item, i) => (
              <span
                key={`solid-${i}`}
                className="shrink-0 font-sans text-xl font-semibold tracking-tight text-[#09090B] sm:text-2xl"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right items-center gap-10 pr-10">
            {repeatedItems.map((item, i) => (
              <span
                key={`faded-${i}`}
                className="shrink-0 font-sans text-xl font-semibold tracking-tight text-[#09090B]/28 sm:text-2xl"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
