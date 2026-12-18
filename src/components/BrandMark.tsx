import * as React from "react"
import { SITE_CONFIG } from "@/data/site-config"

/**
 * Beylon emblem — reads as an aerodynamic louvred air-quality sensor head while weaving
 * subtle sacred motifs of Maa Belon Devi (Sarva Mangala / Bilwan, Uttar Pradesh):
 *  - Ghanta acoustic dome (sensor radiation hood)
 *  - Bilva / Bilwan trifoliate bael leaves (three directional air-intake vanes)
 *  - Swayambhu grounded pillar + concealed Trishul tines (probe extending past baseline)
 *  - Jyoti / Tesu amber spark (sacred flame & fine-particulate optical focal point)
 *  - Ganga atmospheric/water flow waves along the base
 */
export function BrandMark({
  className,
  width,
  interactive = false,
}: {
  className?: string
  width?: number
  interactive?: boolean
}) {
  const id = React.useId().replace(/:/g, "")
  const gradId = `beylon-leaf-${id}`

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden={interactive ? undefined : true}
      role={interactive ? "img" : undefined}
      aria-label={
        interactive
          ? "Beylon emblem with Bilwan trifoliate, grounded Trishul mast, and Jyoti spark"
          : undefined
      }
      style={width ? { width: `${width}px` } : undefined}
    >
      <title>Beylon Technologies — Rooted in Bilwan</title>
      <rect width="64" height="64" rx="14" fill="#0B1412" />
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2DD4BF" stopOpacity="0.32" />
          <stop offset="1" stopColor="#2DD4BF" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Ashtadala 8-tick calibration halo */}
      <circle
        cx="32"
        cy="30"
        r="23"
        stroke="#2A3F49"
        strokeWidth="1"
        strokeDasharray="2 5"
      />

      {/* Ghanta bell dome / sensor radiation shield */}
      <path
        d="M13 38 C13 21 21 13 32 10 C43 13 51 21 51 38"
        stroke="#EFF5F4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Bilva (Bilwan) trifoliate bael-leaf intake vanes */}
      <path
        d="M32 13 C27 19 27 25 32 29 C37 25 37 19 32 13 Z"
        fill={`url(#${gradId})`}
        stroke="#2DD4BF"
        strokeWidth="1.35"
      />
      <path
        d="M29 31 C22 28 18 32 17 37 C22 38 26 36 29 31 Z"
        fill={`url(#${gradId})`}
        stroke="#2DD4BF"
        strokeWidth="1.25"
      />
      <path
        d="M35 31 C42 28 46 32 47 37 C42 38 38 36 35 31 Z"
        fill={`url(#${gradId})`}
        stroke="#2DD4BF"
        strokeWidth="1.25"
      />

      {/* Swayambhu vertical mast rooted into earth + hidden Trishul tines */}
      <path
        d="M32 29 L32 58"
        stroke="#EFF5F4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M23 23 C23 30 27 33 32 33 C37 33 41 30 41 23"
        stroke="#EFF5F4"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Sacred Jyoti / Tesu-amber focal spark */}
      <path
        d="M32 21.5 Q33.2 24.4 35.5 25 Q33.2 25.6 32 28.5 Q30.8 25.6 28.5 25 Q30.8 24.4 32 21.5 Z"
        fill="#F5A623"
      />

      {/* Ganga airflow & water wave base */}
      <path
        d="M13 45 Q22.5 41.5 32 45 T51 45"
        stroke="#2DD4BF"
        strokeOpacity="0.72"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M18 51 Q25 48.5 32 51 T46 51"
        stroke="#7D969E"
        strokeOpacity="0.55"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span
      className={
        className
          ? `inline-flex flex-col leading-none ${className}`
          : "inline-flex flex-col leading-none"
      }
      translate="no"
    >
      <span className="font-display text-[1.125rem] font-semibold tracking-[0.2em] text-foreground">
        {SITE_CONFIG.brand.wordmark}
      </span>
      <span className="mt-1 text-[0.6875rem] tracking-[0.02em] text-ink-3">
        Environmental intelligence
      </span>
    </span>
  )
}
