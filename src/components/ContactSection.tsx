import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight"
import { Button } from "@/components/ui/button"
import {
  CONTACT_COPY,
  SITE_CONFIG,
  type RequestType,
} from "@/data/site-config"

export function ContactSection({
  onOpenInquiry,
}: {
  onOpenInquiry: (type: RequestType) => void
}) {
  return (
    <section
      className="bg-brand-dark py-[clamp(4rem,8vw,6rem)] text-white"
      id="contact"
      aria-labelledby="ct-h"
      tabIndex={-1}
    >
      <div className="wrap grid grid-cols-1 items-end gap-y-8 min-[881px]:grid-cols-12 min-[881px]:gap-x-12">
        <div className="min-[881px]:col-span-7">
          <h2
            id="ct-h"
            className="m-0 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance"
          >
            {CONTACT_COPY.heading}
          </h2>
          <p className="mt-5 mb-0 max-w-[52ch] text-[1.0625rem] leading-relaxed text-white/70">
            {CONTACT_COPY.body}
          </p>
        </div>

        <div className="min-[881px]:col-span-5">
          <div className="cta-row">
            <Button
              size="lg"
              type="button"
              data-inquiry="pilot"
              onClick={() => onOpenInquiry("pilot")}
              className="bg-white text-brand-dark hover:bg-white/90"
            >
              Join the pilot
              <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              type="button"
              data-inquiry="consult"
              onClick={() => onOpenInquiry("consult")}
              className="border-white/25 bg-transparent text-white shadow-none hover:border-white/50 hover:bg-white/10"
            >
              Contact an engineer
            </Button>
          </div>
          <p className="mt-5 mb-0 text-sm text-white/60">
            Or write to{" "}
            <a
              href={`mailto:${SITE_CONFIG.contact.sales}`}
              data-copyable=""
              className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              {SITE_CONFIG.contact.sales}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
