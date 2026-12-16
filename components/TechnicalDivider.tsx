"use client";

/**
 * TechnicalDivider — clean architectural section separator with engineering marks.
 */
export default function TechnicalDivider({
  refCode = "TC-DIV",
  dim = "1360 mm",
  variant = "light",
}: {
  refCode?: string;
  dim?: string;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";

  return (
    <div
      aria-hidden
      className="relative w-full h-7 overflow-hidden shrink-0"
      style={{
        background: isDark ? "var(--bg-deep)" : "var(--bg-primary)",
      }}
    >
      <svg
        viewBox="0 0 1360 28"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="0"
          y1="14"
          x2="1360"
          y2="14"
          stroke={isDark ? "rgba(255,255,255,0.12)" : "#E2E8E5"}
          strokeWidth="1"
        />

        <line x1="0" y1="8" x2="0" y2="20" stroke="#009944" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="0" y1="14" x2="8" y2="10" stroke="#009944" strokeOpacity="0.45" strokeWidth="0.9" />
        <line x1="0" y1="14" x2="8" y2="18" stroke="#009944" strokeOpacity="0.45" strokeWidth="0.9" />

        <line x1="1360" y1="8" x2="1360" y2="20" stroke="#009944" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="1360" y1="14" x2="1352" y2="10" stroke="#009944" strokeOpacity="0.45" strokeWidth="0.9" />
        <line x1="1360" y1="14" x2="1352" y2="18" stroke="#009944" strokeOpacity="0.45" strokeWidth="0.9" />

        {[170, 340, 510, 680, 850, 1020, 1190].map((x) => (
          <line
            key={x}
            x1={x}
            y1="11"
            x2={x}
            y2="17"
            stroke={isDark ? "rgba(255,255,255,0.16)" : "#CCD6D1"}
            strokeWidth="1"
          />
        ))}

        <rect
          x="610"
          y="5"
          width="140"
          height="18"
          rx="9"
          fill={isDark ? "var(--bg-deep)" : "var(--bg-primary)"}
        />
        <text
          x="680"
          y="16.5"
          textAnchor="middle"
          fontSize="7"
          fontFamily="'Space Mono', monospace"
          letterSpacing="0.18em"
          fill={isDark ? "#6EE7A0" : "#0A873E"}
          fillOpacity="0.85"
        >
          {dim}
        </text>

        <text
          x="20"
          y="10"
          fontSize="6"
          fontFamily="'Space Mono', monospace"
          letterSpacing="0.12em"
          fill={isDark ? "rgba(255,255,255,0.35)" : "#75807A"}
        >
          {refCode}
        </text>

        <text
          x="1340"
          y="10"
          textAnchor="end"
          fontSize="6"
          fontFamily="'Space Mono', monospace"
          letterSpacing="0.08em"
          fill={isDark ? "rgba(255,255,255,0.35)" : "#75807A"}
        >
          ±0.03 mm
        </text>
      </svg>
    </div>
  );
}
