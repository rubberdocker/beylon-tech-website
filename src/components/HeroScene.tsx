/**
 * Hero background: two full scenes that cross-fade in a loop.
 *  - polluted: hazy city, chimney smoke, drifting dust
 *  - clean: green hills, sun, clouds
 * Purely decorative (aria-hidden).
 */

const PARTICLES = Array.from({ length: 48 }, (_, i) => ({
  cx: (i * 97 + 13) % 1440,
  cy: 10 + ((i * 41) % 140),
  r: 1.5 + (i % 4) * 0.9,
  o: 0.28 + (i % 3) * 0.14,
  delay: -((i % 7) * 1.7),
  dur: 9 + (i % 5) * 2,
}))

const SPARKLES = Array.from({ length: 16 }, (_, i) => ({
  cx: (i * 91 + 40) % 1440,
  cy: 12 + ((i * 53) % 130),
  delay: -((i % 5) * 2.3),
  dur: 11 + (i % 4) * 3,
}))

const FAR_CITY = Array.from({ length: 28 }, (_, i) => ({
  x: i * 52,
  y: 56 + ((i * 37) % 60),
  w: 46,
}))

const NEAR_CITY = Array.from({ length: 20 }, (_, i) => ({
  x: 20 + i * 72,
  y: 96 + ((i * 53) % 44),
  w: 60,
}))

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="0" width="6" height="22" fill="#6b4f3a" />
      <circle cx="0" cy="-6" r="20" fill="#2f7d63" />
      <circle cx="-11" cy="4" r="13" fill="#3a8f6c" />
      <circle cx="11" cy="4" r="13" fill="#3a8f6c" />
    </g>
  )
}

const FADE = "transition-opacity duration-[1600ms] ease-in-out"

/** Sky colour that sits behind the whole hero. */
export function HeroSky({ clean }: { clean: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className={`absolute inset-0 ${FADE} ${clean ? "opacity-0" : "opacity-100"}`}
        style={{
          background: "linear-gradient(180deg, #e6dac2 0%, #d8c8a8 100%)",
        }}
      />
      <div
        className={`absolute inset-0 ${FADE} ${clean ? "opacity-100" : "opacity-0"}`}
        style={{
          background: "linear-gradient(180deg, #d2ece5 0%, #eef8f3 100%)",
        }}
      />
    </div>
  )
}

/** Landscape strip that sits below the hero text. */
export function HeroLandscape({ clean }: { clean: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-0 h-[14rem] w-full"
    >
      <div
        className={`absolute inset-0 ${FADE} ${clean ? "opacity-0" : "opacity-100"}`}
      >
        <svg
          viewBox="0 0 1440 224"
          preserveAspectRatio="xMidYMax slice"
          className="size-full"
        >
          <defs>
            <linearGradient id="hl-haze" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#b09a74" stopOpacity="0" />
              <stop offset="1" stopColor="#b09a74" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <circle cx="1180" cy="40" r="52" fill="#e7c98f" opacity="0.2" />
          <circle cx="1180" cy="40" r="26" fill="#e7c98f" opacity="0.5" />
          <g fill="#a39784" opacity="0.6">
            {FAR_CITY.map((b) => (
              <rect key={b.x} x={b.x} y={b.y} width={b.w} height={152 - b.y} />
            ))}
          </g>
          <g fill="#7a6e60">
            {NEAR_CITY.map((b) => (
              <rect key={b.x} x={b.x} y={b.y} width={b.w} height={154 - b.y} />
            ))}
          </g>
          <rect x="70" y="10" width="22" height="144" fill="#5a5046" />
          <rect x="124" y="36" width="18" height="118" fill="#5a5046" />
          <rect x="1130" y="24" width="20" height="130" fill="#5a5046" />
          <g className="air-drift" fill="#6b6157">
            <ellipse cx="88" cy="6" rx="26" ry="12" opacity="0.5" />
            <ellipse cx="133" cy="28" rx="22" ry="10" opacity="0.42" />
            <ellipse cx="1142" cy="16" rx="26" ry="12" opacity="0.45" />
          </g>
          <rect y="152" width="1440" height="72" fill="#4b443d" />
          <path
            d="M0 190 H1440"
            stroke="#cbbf9f"
            strokeWidth="3"
            strokeDasharray="28 22"
            opacity="0.55"
          />
          <rect y="20" width="1440" height="140" fill="url(#hl-haze)" />
          {PARTICLES.map((p, i) => (
            <circle
              key={i}
              className="air-drift"
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill="#6b5a44"
              opacity={p.o}
              style={{
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.dur}s`,
              }}
            />
          ))}
        </svg>
      </div>

      <div
        className={`absolute inset-0 ${FADE} ${clean ? "opacity-100" : "opacity-0"}`}
      >
        <svg
          viewBox="0 0 1440 224"
          preserveAspectRatio="xMidYMax slice"
          className="size-full"
        >
          <circle cx="1240" cy="40" r="50" fill="#fff3c4" opacity="0.5" />
          <circle cx="1240" cy="40" r="26" fill="#ffe9a8" />
          <g className="air-cloud" fill="#fff" opacity="0.9">
            <ellipse cx="300" cy="36" rx="38" ry="11" />
            <ellipse cx="322" cy="28" rx="26" ry="11" />
            <ellipse cx="278" cy="30" rx="22" ry="9" />
          </g>
          <g
            className="air-cloud"
            fill="#fff"
            opacity="0.8"
            style={{ animationDelay: "-12s" }}
          >
            <ellipse cx="820" cy="26" rx="32" ry="10" />
            <ellipse cx="840" cy="19" rx="22" ry="10" />
          </g>
          <path
            d="M0 110 C160 70 320 85 480 105 C640 125 800 70 960 80 C1120 90 1280 70 1440 85 V224 H0Z"
            fill="#b7e0cd"
          />
          <path
            d="M0 140 C180 105 340 125 520 140 C700 155 860 110 1040 118 C1200 125 1320 112 1440 120 V224 H0Z"
            fill="#8ec9ac"
          />
          <Tree x={180} y={116} s={0.8} />
          <Tree x={232} y={110} s={0.65} />
          <Tree x={700} y={136} s={0.8} />
          <Tree x={1010} y={110} s={0.8} />
          <Tree x={1062} y={104} s={0.65} />
          <Tree x={1300} y={106} s={0.8} />
          <path
            d="M0 170 C200 150 380 165 560 178 C760 192 960 160 1180 164 C1300 166 1380 172 1440 170 V224 H0Z"
            fill="#4aa37f"
          />
          <Tree x={420} y={166} s={1} />
          <Tree x={900} y={170} s={0.85} />
          <Tree x={1360} y={160} s={1} />
          {SPARKLES.map((p, i) => (
            <circle
              key={i}
              className="air-drift"
              cx={p.cx}
              cy={p.cy}
              r="2.2"
              fill="#fff"
              opacity="0.85"
              style={{
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.dur}s`,
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  )
}
