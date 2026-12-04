interface NexoraLogoProps {
  variant?: "on-dark" | "on-light";
  size?: "sm" | "md";
  showWordmark?: boolean;
}

/** Black rounded-square (squircle) mark with a compact, narrower white uppercase `N`. */
export function NexoraLogo({
  variant = "on-light",
  size = "md",
  showWordmark = false,
}: NexoraLogoProps) {
  const boxSize = size === "sm" ? "h-9 w-9 rounded-[10px]" : "h-11 w-11 rounded-[12px]";
  const iconSize = size === "sm" ? 16 : 20;
  const wordmarkColor = variant === "on-dark" ? "text-white" : "text-[#09090B]";
  const borderClass =
    variant === "on-dark"
      ? "ring-1 ring-white/15 shadow-[0_2px_14px_rgba(0,0,0,0.45)]"
      : "shadow-[0_2px_8px_rgba(0,0,0,0.12)]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center bg-[#09090B] text-white ${boxSize} ${borderClass}`}
      >
        {/* Narrow, slightly compact uppercase N centered inside the squircle */}
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7.75 17.5V6.5H9.65L14.35 14.35V6.5H16.25V17.5H14.35L9.65 9.65V17.5H7.75Z"
            fill="currentColor"
          />
        </svg>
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
