import { MARQUEE_ITEMS } from "../../data/nexoraData";

function FourPointStar() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 text-[#7C3AED]"
    >
      <path
        d="M8 0.75L9.35 6.65L15.25 8L9.35 9.35L8 15.25L6.65 9.35L0.75 8L6.65 6.65L8 0.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface MarqueeRowProps {
  direction: "left" | "right";
  subdued?: boolean;
}

function MarqueeRow({ direction, subdued = false }: MarqueeRowProps) {
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";
  const textTone = subdued ? "text-[#09090B]/48" : "text-[#09090B]";
  const starTone = subdued ? "opacity-65" : "opacity-100";

  const renderSequence = (keyPrefix: string, isDuplicate = false) => (
    <div
      aria-hidden={isDuplicate || undefined}
      className="flex shrink-0 items-center"
    >
      {MARQUEE_ITEMS.map((item, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="inline-flex shrink-0 items-center"
        >
          <span
            className={`px-6 font-sans text-lg font-bold tracking-[-0.015em] whitespace-nowrap sm:px-8 sm:text-xl lg:text-[1.45rem] ${textTone}`}
          >
            {item}
          </span>
          <span className={`inline-flex items-center ${starTone}`}>
            <FourPointStar />
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden={subdued || undefined} className="marquee-row w-full overflow-hidden py-2">
      <div className={`${animClass} items-center will-change-transform`}>
        {renderSequence("primary", false)}
        {renderSequence("duplicate", true)}
      </div>
    </div>
  );
}

export function DualIndependentMarquee() {
  return (
    <section
      aria-label="Storefront guarantees"
      className="w-full overflow-hidden bg-white pt-10 text-[#09090B] sm:pt-12"
    >
      <div className="space-y-1.5 sm:space-y-2">
        <MarqueeRow direction="left" />
        <MarqueeRow direction="right" subdued />
      </div>

      {/* Thin neutral grey low-opacity bottom divider */}
      <div className="mx-auto mt-10 max-w-[1440px] px-6 sm:mt-12 sm:px-10 lg:px-14">
        <div className="h-px w-full bg-[#09090B]/10" />
      </div>
    </section>
  );
}
