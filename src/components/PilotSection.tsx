import { CheckIcon } from "@phosphor-icons/react/Check"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { PILOT_PHASES } from "@/data/site-config"

export function PilotSection() {
  return (
    <section className="sec" id="pilot" aria-labelledby="pilot-h" tabIndex={-1}>
      <div className="wrap">
        <div className="sec-intro">
          <p className="sec-eyebrow">Pilot and roadmap</p>
          <h2 id="pilot-h">Starting with a field pilot in January 2027.</h2>
          <p>
            The first phase proves the full chain on real hardware. What comes
            next builds on the data it produces.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 max-[820px]:grid-cols-1">
          {PILOT_PHASES.map((phase, idx) => (
            <Card
              key={phase.label}
              className={`gap-4 p-7 shadow-xs ${idx === 0 ? "ring-primary/40" : ""}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-ink-2">
                  {phase.label} · {phase.when}
                </span>
                <Badge variant={idx === 0 ? "default" : "secondary"}>
                  {phase.status}
                </Badge>
              </div>
              <h3 className="m-0 font-display text-[1.625rem] leading-tight font-medium">
                {phase.title}
              </h3>
              <ul className="m-0 list-none p-0">
                {phase.points.map((point) => (
                  <li
                    key={point}
                    className="grid grid-cols-[1.5rem_1fr] gap-2 border-t border-border py-3 text-[0.9375rem] text-ink-2"
                  >
                    <CheckIcon
                      className={`mt-0.5 size-4 ${idx === 0 ? "text-primary" : "text-ink-3"}`}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
