import * as React from "react"
import { ListIcon } from "@phosphor-icons/react/List"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BrandMark, BrandWordmark } from "@/components/BrandMark"
import { NAV_ITEMS, type RequestType } from "@/data/site-config"
import { cn } from "cn"

function scrollToSection(href: string) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const behavior: ScrollBehavior = reduced ? "auto" : "smooth"
  const id = href.replace(/^#/, "")
  if (!id || id === "top") {
    window.scrollTo({ top: 0, behavior })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior, block: "start" })
  el.focus({ preventScroll: true })
}

export function Navbar({
  onOpenInquiry,
}: {
  onOpenInquiry: (type: RequestType) => void
}) {
  const [activeId, setActiveId] = React.useState<string>("")
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    if (window.location.hash) {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      )
    }

    const ids = ["top", "hardware", "modular", "architecture", "pilot", "principles", "contact"]
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  const handleLinkClick = (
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
    scrollToSection(href)
    setMenuOpen(false)
  }

  return (
    <header id="nav-mount" className="nav-header">
      <div className="nav-in">
        <a
          className="inline-flex min-h-11 items-center gap-3"
          href="#top"
          aria-label="Beylon Technologies, back to top"
          onClick={(e) => handleLinkClick(e, "#top")}
        >
          <BrandMark className="size-9 shrink-0 rounded-[10px]" />
          <BrandWordmark />
        </a>

        <div className="flex items-center gap-3">
          <nav aria-label="Primary" className="nav-links-desktop">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const id = item.href.slice(1)
                const isCurrent = activeId === id
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isCurrent ? "true" : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <Button
            size="sm"
            type="button"
            onClick={() => onOpenInquiry("consult")}
          >
            <span>
              Contact<span className="max-[520px]:sr-only"> an engineer</span>
            </span>
          </Button>

          <div className="min-[881px]:hidden">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                aria-label="Menu"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-sm" })
                )}
              >
                <ListIcon aria-hidden="true" />
              </SheetTrigger>
              <SheetContent
                side="top"
                className="border-b border-border bg-background"
              >
                <SheetHeader className="border-b border-border">
                  <SheetTitle>Navigation</SheetTitle>
                  <SheetDescription className="sr-only">
                    Jump to page sections or contact an engineer.
                  </SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col px-4 pb-6">
                  {NAV_ITEMS.map((item) => {
                    const id = item.href.slice(1)
                    const isCurrent = activeId === id
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        aria-current={isCurrent ? "true" : undefined}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="flex h-13 items-center border-b border-border text-[1.0625rem] text-ink-2 transition-colors hover:text-foreground aria-[current=true]:text-primary"
                      >
                        {item.label}
                      </a>
                    )
                  })}
                  <div className="pt-4">
                    <SheetClose
                      render={
                        <Button
                          className="w-full"
                          onClick={() => onOpenInquiry("consult")}
                        />
                      }
                    >
                      Contact an engineer
                    </SheetClose>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
