import { CheckIcon } from "@phosphor-icons/react/Check"
import { PlusIcon } from "@phosphor-icons/react/Plus"
import { Badge } from "@/components/ui/badge"
import { MODULAR_COPY, MODULES } from "@/data/site-config"

export function ModularSection() {
  return (
    <section
      className="sec alt"
      id="modular"
      aria-labelledby="mod-h"
      tabIndex={-1}
    >
      <div className="wrap grid grid-cols-1 items-center gap-y-10 min-[961px]:grid-cols-12 min-[961px]:gap-x-14">
        <div className="min-[961px]:col-span-5">
          <div className="sec-intro mb-6">
            <p className="sec-eyebrow">Modular design</p>
            <h2 id="mod-h">{MODULAR_COPY.heading}</h2>
            <p>{MODULAR_COPY.body}</p>
          </div>
          <ul className="m-0 list-none p-0">
            {MODULAR_COPY.points.map((point) => (
              <li
                key={point}
                className="grid grid-cols-[1.5rem_1fr] gap-2 border-t border-input py-3 text-[0.9375rem] text-ink-2 last:border-b"
              >
                <CheckIcon
                  className="mt-0.5 size-4 text-primary"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-[961px]:col-span-7">
          <div className="rounded-3xl bg-brand-dark p-5 shadow-lg sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-3 text-white">
              <span className="font-display text-lg font-medium">
                Beylon Edge Node
              </span>
              <span className="text-[0.8125rem] text-white/60">
                Same casing, every version
              </span>
            </div>
            <ul className="m-0 grid list-none gap-3 p-0">
              {MODULES.map((m) => (
                <li
                  key={m.name}
                  className={
                    m.active
                      ? "flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 text-white"
                      : "flex items-center gap-4 rounded-2xl border border-dashed border-white/25 p-4 text-white/70"
                  }
                >
                  <span
                    className={
                      m.active
                        ? "inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary font-display text-sm font-semibold text-white"
                        : "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-dashed border-white/30 font-display text-sm text-white/70"
                    }
                  >
                    {m.active ? m.version : <PlusIcon aria-hidden="true" />}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[0.9375rem] font-medium text-white">
                      {m.name}
                    </span>
                    <span className="block text-[0.8125rem] text-white/60">
                      {m.detail}
                    </span>
                  </span>
                  <Badge
                    variant="outline"
                    className={
                      m.active
                        ? "border-white/30 text-white"
                        : "border-white/20 text-white/70"
                    }
                  >
                    {m.version} · {m.status}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
