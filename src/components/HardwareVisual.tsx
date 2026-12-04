import type { HardwareVisualKind } from "../data/nexoraData";

interface HardwareVisualProps {
  kind: HardwareVisualKind;
  theme?: "dark" | "light";
  className?: string;
}

/** Crisp studio-lit vector hardware scenes so every card & carousel slide renders reliably without external image failures. */
export function HardwareVisual({
  kind,
  theme = "dark",
  className = "",
}: HardwareVisualProps) {
  const isDark = theme === "dark";
  const plateFill = isDark ? "#12111A" : "#F3F2FA";
  const strokeMain = isDark ? "#C4B5FD" : "#5B21B6";
  const strokeSoft = isDark ? "rgba(196,181,253,0.28)" : "rgba(91,33,182,0.2)";
  const bodyFill = isDark ? "#0A0A0F" : "#FFFFFF";
  const chassisFill = isDark ? "#171622" : "#E9E7F7";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(circle at 50% 42%, rgba(124,58,237,0.26), rgba(7,7,10,0) 70%)"
            : "radial-gradient(circle at 50% 42%, rgba(124,58,237,0.14), rgba(250,250,252,0) 72%)",
        }}
      />

      <svg
        viewBox="0 0 320 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full max-w-[300px]"
      >
        {/* Subtle studio grid horizon */}
        <path
          d="M24 186H296"
          stroke={strokeSoft}
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {kind === "workstation" && (
          <g>
            <rect
              x="92"
              y="32"
              width="136"
              height="154"
              rx="14"
              fill={bodyFill}
              stroke={strokeMain}
              strokeWidth="1.5"
            />
            <rect
              x="104"
              y="44"
              width="112"
              height="96"
              rx="8"
              fill={chassisFill}
              stroke={strokeSoft}
            />
            <circle cx="160" cy="92" r="28" stroke={strokeMain} strokeWidth="1.4" />
            <circle cx="160" cy="92" r="14" stroke={strokeSoft} strokeWidth="1.2" />
            <path d="M104 156H216" stroke={strokeSoft} />
            <rect x="112" y="164" width="44" height="8" rx="4" fill={strokeMain} fillOpacity="0.45" />
            <circle cx="204" cy="168" r="3" fill={strokeMain} />
          </g>
        )}

        {kind === "gpu" && (
          <g>
            <rect
              x="42"
              y="66"
              width="236"
              height="88"
              rx="14"
              fill={bodyFill}
              stroke={strokeMain}
              strokeWidth="1.5"
            />
            <rect x="56" y="78" width="208" height="64" rx="8" fill={chassisFill} />
            <circle cx="102" cy="110" r="24" stroke={strokeMain} strokeWidth="1.4" />
            <circle cx="160" cy="110" r="24" stroke={strokeSoft} strokeWidth="1.4" />
            <circle cx="218" cy="110" r="24" stroke={strokeMain} strokeWidth="1.4" />
            <circle cx="102" cy="110" r="7" fill={strokeMain} fillOpacity="0.6" />
            <circle cx="218" cy="110" r="7" fill={strokeMain} fillOpacity="0.6" />
            <path d="M84 154H168" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {kind === "monitor" && (
          <g>
            <rect
              x="48"
              y="34"
              width="224"
              height="124"
              rx="10"
              fill={bodyFill}
              stroke={strokeMain}
              strokeWidth="1.5"
            />
            <rect
              x="58"
              y="44"
              width="204"
              height="104"
              rx="5"
              fill={plateFill}
              stroke={strokeSoft}
            />
            <path
              d="M78 128L128 84L168 112L218 68L244 90"
              stroke={strokeMain}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M160 158V180" stroke={strokeMain} strokeWidth="3" />
            <path d="M122 184H198" stroke={strokeMain} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {kind === "keyboard" && (
          <g>
            <rect
              x="40"
              y="72"
              width="240"
              height="78"
              rx="12"
              fill={bodyFill}
              stroke={strokeMain}
              strokeWidth="1.5"
            />
            <rect x="52" y="84" width="216" height="54" rx="6" fill={chassisFill} />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((col) => (
              <rect
                key={`r1-${col}`}
                x={60 + col * 22}
                y={92}
                width="16"
                height="12"
                rx="2.5"
                fill={col === 8 ? strokeMain : bodyFill}
                stroke={strokeSoft}
              />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((col) => (
              <rect
                key={`r2-${col}`}
                x={60 + col * 22}
                y={109}
                width="16"
                height="12"
                rx="2.5"
                fill={bodyFill}
                stroke={strokeSoft}
              />
            ))}
            <rect
              x="96"
              y="125"
              width="124"
              height="9"
              rx="3"
              fill={strokeMain}
              fillOpacity="0.45"
            />
          </g>
        )}

        {kind === "audio" && (
          <g>
            <path
              d="M96 112C96 68 122 44 160 44C198 44 224 68 224 112"
              stroke={strokeMain}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="78"
              y="102"
              width="34"
              height="60"
              rx="14"
              fill={bodyFill}
              stroke={strokeMain}
              strokeWidth="1.6"
            />
            <rect
              x="208"
              y="102"
              width="34"
              height="60"
              rx="14"
              fill={bodyFill}
              stroke={strokeMain}
              strokeWidth="1.6"
            />
            <circle cx="95" cy="132" r="9" stroke={strokeSoft} strokeWidth="1.5" />
            <circle cx="225" cy="132" r="9" stroke={strokeSoft} strokeWidth="1.5" />
          </g>
        )}

        {kind === "laptop" && (
          <g>
            <rect
              x="68"
              y="46"
              width="184"
              height="108"
              rx="10"
              fill={bodyFill}
              stroke={strokeMain}
              strokeWidth="1.5"
            />
            <rect x="78" y="56" width="164" height="88" rx="4" fill={plateFill} stroke={strokeSoft} />
            <circle cx="160" cy="100" r="20" stroke={strokeMain} strokeWidth="1.4" strokeDasharray="4 4" />
            <path
              d="M46 156H274L262 174H58L46 156Z"
              fill={chassisFill}
              stroke={strokeMain}
              strokeWidth="1.4"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
