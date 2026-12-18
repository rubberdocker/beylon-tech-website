import { PIPELINE_STAGES } from "@/data/site-config"

export function ArchitectureSection() {
  return (
    <section
      className="sec alt"
      id="architecture"
      aria-labelledby="arch-h"
      tabIndex={-1}
    >
      <div className="wrap">
        <div className="sec-intro">
          <p className="sec-eyebrow">How it works</p>
          <h2 id="arch-h">Every reading is checked before it travels.</h2>
          <p>
            Every reading passes through three stages on the node. Nothing is
            forwarded until it has been verified.
          </p>
        </div>

        <ol className="m-0 grid list-none grid-cols-3 gap-0 p-0 max-[820px]:grid-cols-1">
          {PIPELINE_STAGES.map((stage) => (
            <li
              key={stage.step}
              className="relative border-t-2 border-primary/25 pt-5 pr-8 pb-6 max-[900px]:pr-6"
            >
              <span
                className="absolute -top-[5px] left-0 size-2 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span className="font-mono text-[0.8125rem] text-primary tabular-nums">
                {stage.step}
              </span>
              <h3 className="mt-2 mb-2 font-display text-[1.375rem] font-medium">
                {stage.title}
              </h3>
              <p className="m-0 text-[0.9375rem] leading-relaxed text-ink-2">
                {stage.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
