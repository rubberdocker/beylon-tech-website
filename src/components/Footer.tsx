import { BrandMark, BrandWordmark } from "@/components/BrandMark"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { NAV_ITEMS, SITE_CONFIG, type RequestType } from "@/data/site-config"

export function Footer({
  onOpenInquiry,
  onOpenPrivacyNotice,
  onOpenPrivacySettings,
}: {
  onOpenInquiry: (type: RequestType) => void
  onOpenPrivacyNotice: () => void
  onOpenPrivacySettings: () => void
}) {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return
    }
    e.preventDefault()
    const id = href.replace(/^#/, "")
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      })
      el.focus({ preventScroll: true })
    }
  }

  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="grid justify-items-start gap-3">
          <div className="flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger
                aria-label="Beylon emblem — rooted in Bilwan, Sarva Mangala"
                className="rounded-lg p-1 transition-colors hover:bg-secondary/70"
              >
                <BrandMark width={44} />
              </TooltipTrigger>
              <TooltipContent side="right">
                Rooted in Bilwan · Sarva Mangala
              </TooltipContent>
            </Tooltip>
            <BrandWordmark />
          </div>

          <address className="mt-1 grid gap-1.5 text-[0.9375rem] leading-[1.5] not-italic">
            <a
              href={`mailto:${SITE_CONFIG.contact.sales}`}
              data-copyable=""
              className="text-ink-2 underline decoration-input underline-offset-3 hover:text-foreground hover:decoration-primary"
            >
              {SITE_CONFIG.contact.sales}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.support}`}
              data-copyable=""
              className="text-ink-2 underline decoration-input underline-offset-3 hover:text-foreground hover:decoration-primary"
            >
              {SITE_CONFIG.contact.support}
            </a>
          </address>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="inline-flex min-h-11 items-center text-[0.9375rem] text-ink-2 transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            data-inquiry="consult"
            onClick={() => onOpenInquiry("consult")}
            className="inline-flex min-h-11 items-center text-[0.9375rem] text-ink-2 transition-colors hover:text-foreground"
          >
            Contact an engineer
          </button>
          <button
            type="button"
            data-privacy="notice"
            onClick={onOpenPrivacyNotice}
            className="inline-flex min-h-11 items-center text-[0.9375rem] text-ink-2 transition-colors hover:text-foreground"
          >
            Privacy notice
          </button>
          <button
            type="button"
            data-privacy="settings"
            onClick={onOpenPrivacySettings}
            className="inline-flex min-h-11 items-center text-[0.9375rem] text-ink-2 transition-colors hover:text-foreground"
          >
            Privacy settings
          </button>
        </nav>

        <div className="col-span-full flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-border pt-6 text-[0.8125rem] text-ink-3">
          <span>
            © 2026 {SITE_CONFIG.brand.name}. {SITE_CONFIG.brand.location}.
          </span>
          <span>
            Product data is preliminary and illustrations are conceptual. This
            website is not an offer to sell.
          </span>
          <span>{SITE_CONFIG.brand.domain}</span>
        </div>
      </div>
    </footer>
  )
}
