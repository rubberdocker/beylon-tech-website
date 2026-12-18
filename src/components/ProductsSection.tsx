import { CheckIcon } from "@phosphor-icons/react/Check"
import { LockIcon } from "@phosphor-icons/react/Lock"
import { WifiHighIcon } from "@phosphor-icons/react/WifiHigh"
import { BroadcastIcon } from "@phosphor-icons/react/Broadcast"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  CAPABILITIES,
  NODE,
  PRELIMINARY_NOTICE,
  SPEC_ROWS,
  type RequestType,
  type SystemKey,
} from "@/data/site-config"

const CAPABILITY_ICONS = [BroadcastIcon, LockIcon, WifiHighIcon]

export function ProductsSection({
  onOpenInquiry,
}: {
  onOpenInquiry: (type: RequestType, system: SystemKey) => void
}) {
  return (
    <section
      className="sec"
      id="hardware"
      aria-labelledby="hw-h"
      tabIndex={-1}
    >
      <div className="wrap">
        <div className="sec-intro">
          <p className="sec-eyebrow">Platform</p>
          <h2 id="hw-h">One node, from measurement to cloud.</h2>
          <p>{NODE.body}</p>
        </div>

        <div className="grid grid-cols-12 items-stretch gap-6 max-[960px]:grid-cols-1">
          <Card className="col-span-6 gap-5 p-7 shadow-xs max-[960px]:col-span-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-ink-2">{NODE.kind}</span>
              <Badge
                variant="outline"
                className="gap-1.5 border-tesu/40 bg-tesu/10 text-tesu"
              >
                <span
                  className="size-1.5 rounded-full bg-tesu"
                  aria-hidden="true"
                />
                {NODE.state}
              </Badge>
            </div>
            <h3 className="m-0 font-display text-[1.875rem] leading-tight font-medium tracking-[-0.01em]">
              {NODE.name}
            </h3>
            <ul className="m-0 list-none p-0">
              {NODE.points.map((point) => (
                <li
                  key={point}
                  className="grid grid-cols-[1.5rem_1fr] gap-2 border-t border-border py-3 text-[0.9375rem] text-ink-2"
                >
                  <CheckIcon
                    className="mt-0.5 size-4 text-primary"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <Button
                type="button"
                data-inquiry="datasheet"
                data-system="node"
                onClick={() => onOpenInquiry("datasheet", "node")}
              >
                Ask for the datasheet
              </Button>
            </div>
          </Card>

          <Card className="col-span-6 gap-4 p-7 shadow-xs max-[960px]:col-span-1">
            <h3 className="m-0 font-display text-[1.375rem] font-medium">
              At a glance
            </h3>
            <dl className="m-0 divide-y divide-border border-y border-border">
              {SPEC_ROWS.map((row) => (
                <div
                  key={row.k}
                  className="flex items-baseline justify-between gap-6 py-3.5"
                >
                  <dt className="text-sm text-ink-3">{row.k}</dt>
                  <dd className="m-0 text-right text-[0.9375rem] font-medium">
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="m-0 mt-auto text-[0.8125rem] text-ink-3">
              {PRELIMINARY_NOTICE}
            </p>
          </Card>
        </div>

        <ul className="m-0 mt-14 grid list-none grid-cols-3 gap-x-10 gap-y-8 p-0 max-[820px]:grid-cols-1">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = CAPABILITY_ICONS[idx]
            return (
              <li key={cap.label}>
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 mb-1.5 font-display text-lg font-medium">
                  {cap.label}
                </h3>
                <p className="m-0 text-[0.9375rem] leading-relaxed text-ink-2">
                  {cap.detail}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
