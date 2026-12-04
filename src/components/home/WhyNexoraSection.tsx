import {
  WHY_NEXORA_HEADING,
  WHY_NEXORA_STATEMENT,
  WHY_NEXORA_STATS,
} from "../../data/nexoraData";

export function WhyNexoraSection() {
  return (
    <section
      id="why-nexora"
      aria-labelledby="why-nexora-heading"
      className="w-full bg-white py-20 text-[#09090B] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Right-shifted shared content container for heading, statement, and 4 stats */}
        <div className="max-w-[920px] lg:ml-[14%] xl:ml-[18%]">
          <h2
            id="why-nexora-heading"
            className="font-mono text-xs font-normal tracking-[0.09em] text-[#8B5CF6] uppercase sm:text-[13px]"
          >
            {WHY_NEXORA_HEADING}
          </h2>

          <p className="mt-7 font-sans text-2xl font-bold leading-[1.24] tracking-[-0.025em] text-[#09090B] text-pretty sm:mt-9 sm:text-3xl lg:text-[2.35rem]">
            {WHY_NEXORA_STATEMENT}
          </p>

          {/* 4 Key Statistics sharing exact container width with 3 thin vertical dividers */}
          <div className="mt-14 grid grid-cols-2 gap-y-10 sm:mt-16 lg:mt-20 lg:grid-cols-4 lg:gap-y-0">
            {WHY_NEXORA_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex flex-col justify-between ${
                  idx > 0
                    ? "lg:border-l lg:border-[#09090B]/12 lg:pl-7"
                    : ""
                } ${idx < WHY_NEXORA_STATS.length - 1 ? "pr-6 lg:pr-7" : ""} ${
                  idx % 2 === 1 ? "border-l border-[#09090B]/12 pl-6" : ""
                }`}
              >
                <span className="font-sans text-3xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-4xl lg:text-[2.5rem]">
                  {stat.value}
                </span>
                <span className="mt-2 font-sans text-xs font-normal leading-snug text-[#09090B] sm:text-[13px]">
                  {stat.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
