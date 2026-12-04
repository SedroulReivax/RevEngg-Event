interface NexoraLogoProps {
  variant?: "on-dark" | "on-light";
  size?: "sm" | "md";
}

/** Black squircle mark with an angular, thin-stroked wide lowercase `n`, paired with lowercase `nexora`. */
export function NexoraLogo({ variant = "on-dark", size = "md" }: NexoraLogoProps) {
  const iconPx = size === "sm" ? 28 : 34;
  const wordmarkColor = variant === "on-dark" ? "text-white" : "text-[#09090B]";
  const squircleStroke =
    variant === "on-dark" ? "rgba(196, 181, 253, 0.35)" : "rgba(9, 9, 11, 0.14)";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconPx}
        height={iconPx}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Black squircle base */}
        <path
          d="M18 1.5C29.4 1.5 34.5 6.6 34.5 18C34.5 29.4 29.4 34.5 18 34.5C6.6 34.5 1.5 29.4 1.5 18C1.5 6.6 6.6 1.5 18 1.5Z"
          fill="#09090B"
          stroke={squircleStroke}
          strokeWidth="1.2"
        />
        {/* Angular, thin-stroked, wide lowercase n */}
        <path
          d="M8.5 24.5V12L12.5 11.2H23.2L27.5 14.8V24.5"
          stroke="#FAFAFC"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M8.5 15.2L12.5 11.2"
          stroke="#C4B5FD"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
      </svg>
      <span
        className={`font-sans text-[1.15rem] font-semibold tracking-[-0.04em] lowercase ${wordmarkColor}`}
      >
        nexora
      </span>
    </span>
  );
}
