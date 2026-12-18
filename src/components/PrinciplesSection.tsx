import { PRINCIPLES } from "@/data/site-config"

export function PrinciplesSection() {
  return (
    <section
      className="sec alt"
      id="principles"
      aria-labelledby="pr-h"
      tabIndex={-1}
    >
      <div className="wrap grid grid-cols-1 gap-y-10 min-[901px]:grid-cols-12 min-[901px]:gap-x-12">
        <div className="sec-intro mb-0 min-[901px]:col-span-4">
          <p className="sec-eyebrow">About Beylon</p>
          <h2 id="pr-h">How we approach the work.</h2>
          <p>
            Beylon Technologies is a Bengaluru company building hardware-enabled
            environmental intelligence.
          </p>
        </div>

        <dl className="m-0 grid grid-cols-2 gap-x-10 gap-y-9 max-[600px]:grid-cols-1 min-[901px]:col-span-8">
          {PRINCIPLES.map((item) => (
            <div key={item.title} className="border-t border-input pt-4">
              <dt className="font-display text-xl font-medium">{item.title}</dt>
              <dd className="m-0 mt-2 text-[0.9375rem] leading-relaxed text-ink-2">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
