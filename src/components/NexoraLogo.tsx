interface NexoraLogoProps {
  variant?: "on-dark" | "on-light";
  size?: "sm" | "md";
  showWordmark?: boolean;
}

/** White circular mark with a normal, proportionate black uppercase `N`. */
export function NexoraLogo({
  variant = "on-dark",
  size = "md",
  showWordmark = false,
}: NexoraLogoProps) {
  const circleSize = size === "sm" ? "h-9 w-9 text-[1.05rem]" : "h-11 w-11 text-[1.25rem]";
  const wordmarkColor = variant === "on-dark" ? "text-white" : "text-[#09090B]";
  const borderClass =
    variant === "on-light" ? "ring-1 ring-black/10 shadow-sm" : "shadow-[0_2px_14px_rgba(0,0,0,0.45)]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white font-sans font-semibold leading-none tracking-normal text-[#07070A] ${circleSize} ${borderClass}`}
      >
        N
      </span>
      {showWordmark && (
        <span
          className={`font-sans text-[1.15rem] font-semibold tracking-[-0.04em] lowercase ${wordmarkColor}`}
        >
          nexora
        </span>
      )}
    </span>
  );
}
