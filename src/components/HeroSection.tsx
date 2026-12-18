import * as React from "react"
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight"
import { FileTextIcon } from "@phosphor-icons/react/FileText"
import { HeroLandscape, HeroSky } from "@/components/HeroScene"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  AIR_LOOP_MS,
  AIR_SCENES,
  FACTS,
  HERO_COPY,
  type AirState,
  type RequestType,
} from "@/data/site-config"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/** Eases a displayed number toward its target whenever the target changes. */
function useTween(target: number, ms = 1400) {
  const [value, setValue] = React.useState(target)
  const current = React.useRef(target)

  React.useEffect(() => {
    if (current.current === target) return
    const from = current.current
    const duration = prefersReducedMotion() ? 0 : ms
    const schedule: (cb: (t: number) => void) => number =
      typeof requestAnimationFrame === "function"
        ? requestAnimationFrame
        : (cb) => window.setTimeout(() => cb(performance.now()), 16)
    const cancel: (id: number) => void =
      typeof cancelAnimationFrame === "function"
        ? cancelAnimationFrame
        : window.clearTimeout
    const start = performance.now()
    let id = 0
    const tick = (now: number) => {
      const p = duration === 0 ? 1 : Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const next = p >= 1 ? target : from + (target - from) * eased
      current.current = next
      setValue(next)
      if (p < 1) id = schedule(tick)
    }
    id = schedule(tick)
    return () => cancel(id)
  }, [target, ms])

  return value
}

function Num({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const v = useTween(value)
  return <>{v.toFixed(decimals)}</>
}

export function HeroSection({
  onOpenInquiry,
}: {
  onOpenInquiry: (type: RequestType) => void
}) {
  const [state, setState] = React.useState<AirState>("polluted")
  const [auto, setAuto] = React.useState(() => !prefersReducedMotion())

  React.useEffect(() => {
    if (!auto) return
    const id = window.setInterval(
      () => setState((s) => (s === "polluted" ? "clean" : "polluted")),
      AIR_LOOP_MS
    )
    return () => window.clearInterval(id)
  }, [auto])

  const scene = AIR_SCENES[state]
  const clean = state === "clean"
  const tone = scene.bad ? "text-destructive" : "text-primary"

  const choose = (next: AirState) => {
    setAuto(false)
    setState(next)
  }

  return (
    <section id="top" aria-label="Introduction">
      <div className="hero">
        <HeroSky clean={clean} />
        <div className="hero-inner relative z-10">
          <div>
            <Badge
              variant="outline"
              className="h-auto gap-2 bg-card px-3 py-1.5 text-[0.8125rem] font-medium text-ink-2"
            >
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{HERO_COPY.eyebrow}</span>
            </Badge>

            <h1>
              <span>{HERO_COPY.headingLead} </span>
              <span className="text-primary">{HERO_COPY.headingAccent}</span>
            </h1>

            <p className="hero-lede">{HERO_COPY.tagline}</p>

            <div className="cta-row">
              <Button
                size="lg"
                type="button"
                data-inquiry="pilot"
                onClick={() => onOpenInquiry("pilot")}
              >
                Join the pilot
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                type="button"
                data-inquiry="datasheet"
                onClick={() => onOpenInquiry("datasheet")}
              >
                <FileTextIcon data-icon="inline-start" aria-hidden="true" />
                Ask for a datasheet
              </Button>
            </div>
          </div>

          <Card
            className="gap-0 bg-card/95 py-0 shadow-md backdrop-blur-sm"
            aria-label="Sample readings"
          >
            <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border py-4">
              <div>
                <CardTitle className="font-display text-base font-semibold">
                  Live readings
                </CardTitle>
                <CardDescription className="mt-0.5 text-[0.8125rem] text-ink-3">
                  {scene.tag}
                </CardDescription>
              </div>
              <Badge variant="secondary" className="text-ink-2">
                Sample data
              </Badge>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex items-end justify-between gap-4 px-(--card-spacing) py-4">
                <div>
                  <p className="m-0 text-sm text-ink-3">Air quality index</p>
                  <p
                    className={`m-0 font-display text-6xl leading-none font-medium tabular-nums transition-colors duration-700 ${tone}`}
                  >
                    <Num value={scene.aqi} />
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`transition-colors duration-700 ${
                    scene.bad
                      ? "border-destructive/30 bg-destructive/10 text-destructive"
                      : "border-primary/30 bg-primary/10 text-primary"
                  }`}
                >
                  {scene.status}
                </Badge>
              </div>
              <Separator />
              <dl className="m-0">
                {scene.readings.map((r, i) => (
                  <div key={r.label}>
                    {i > 0 && <Separator />}
                    <div className="flex items-baseline justify-between gap-4 px-(--card-spacing) py-2.5">
                      <dt className="text-[0.9375rem] text-ink-2">{r.label}</dt>
                      <dd className="m-0 flex items-baseline gap-1.5">
                        <span
                          className={`font-display text-xl leading-none font-medium tabular-nums transition-colors duration-700 ${
                            scene.bad && i < 4 ? "text-destructive" : ""
                          }`}
                        >
                          <Num value={r.value} decimals={r.decimals} />
                        </span>
                        <span className="min-w-12 text-sm text-ink-3">
                          {r.unit}
                        </span>
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </CardContent>

            <CardFooter
              className="flex flex-wrap items-center gap-2 border-t border-border bg-transparent py-3"
              role="group"
              aria-label="Choose an air condition to display"
            >
              {(["polluted", "clean"] as const).map((key) => (
                <Button
                  key={key}
                  size="sm"
                  type="button"
                  variant={state === key ? "default" : "outline"}
                  aria-pressed={state === key}
                  onClick={() => choose(key)}
                >
                  {AIR_SCENES[key].label}
                </Button>
              ))}
              {!auto && (
                <Button
                  size="sm"
                  variant="link"
                  type="button"
                  onClick={() => setAuto(true)}
                >
                  Resume loop
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>

        <HeroLandscape clean={clean} />
      </div>

      <div className="bg-brand-dark text-white">
        <dl className="wrap m-0 grid grid-cols-4 py-9 max-[900px]:grid-cols-2 max-[900px]:gap-y-8 max-[480px]:grid-cols-1">
          {FACTS.map((f) => (
            <div
              key={f.k}
              className="flex flex-col items-center justify-center gap-1.5 px-4 text-center min-[901px]:border-l min-[901px]:border-white/15 min-[901px]:first:border-l-0"
            >
              <dt className="text-[0.8125rem] font-medium text-white/60">
                {f.k}
              </dt>
              <dd className="m-0 font-display text-[1.25rem] leading-snug font-medium">
                {f.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
