import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  formatConsentDate,
  hasGlobalPrivacyControl,
  readConsent,
} from "@/lib/consent"

export function ConsentBanner({
  open,
  focusPrimary,
  onAccept,
  onReject,
  onOpenPrivacyNotice,
}: {
  open: boolean
  focusPrimary: boolean
  onAccept: () => void
  onReject: () => void
  onOpenPrivacyNotice: () => void
}) {
  const acceptRef = React.useRef<HTMLButtonElement | null>(null)

  React.useEffect(() => {
    if (open && focusPrimary) {
      acceptRef.current?.focus()
    }
  }, [open, focusPrimary])

  if (!open) return null

  const existing = readConsent()
  const gpc = hasGlobalPrivacyControl()
  const statusLine = existing
    ? `Your decision: ${existing.analytics ? "Accept" : "Reject"} (${formatConsentDate(existing.at)})`
    : gpc
      ? 'Your browser sends a Global Privacy Control signal. We apply it as "Reject".'
      : ""

  return (
    <section
      id="cc"
      role="region"
      aria-labelledby="cc-h"
      className="fixed inset-x-(--gut) bottom-(--gut) z-30 mx-auto max-w-[30rem] max-[600px]:inset-x-0 max-[600px]:bottom-0 max-[600px]:max-w-none"
    >
      <Card className="gap-4 border border-input bg-card p-5 text-center shadow-lg ring-0 max-[600px]:rounded-b-none max-[600px]:border-x-0 max-[600px]:border-b-0">
        <CardHeader className="p-0">
          <CardTitle
            id="cc-h"
            className="font-display text-lg font-semibold tracking-[-0.01em]"
          >
            Analytics
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-2.5 p-0">
          {statusLine && (
            <p
              id="cc-state"
              className="m-0 text-xs leading-[1.4] font-medium text-primary"
            >
              {statusLine}
            </p>
          )}
          <p className="m-0 max-w-[40ch] text-[0.9375rem] leading-[1.5] text-ink-2">
            If you agree, we use privacy-respecting analytics when configured.
            They show us the countries and organizations that visit this
            website.
          </p>
          <p className="m-0 text-[0.8125rem] text-ink-3">
            You can change your decision at any time. Use &ldquo;Privacy
            settings&rdquo; at the bottom of the page.
          </p>
        </CardContent>
        <CardFooter className="grid grid-cols-2 gap-3 border-0 bg-transparent p-0">
          <Button
            variant="outline"
            type="button"
            data-cc="reject"
            onClick={onReject}
            className="w-full"
          >
            Reject
          </Button>
          <Button
            ref={acceptRef}
            variant="outline"
            type="button"
            data-cc="accept"
            onClick={onAccept}
            className="w-full"
          >
            Accept
          </Button>
          <Button
            variant="link"
            type="button"
            data-privacy="notice"
            onClick={onOpenPrivacyNotice}
            className="col-span-2 justify-self-center"
          >
            Privacy notice
          </Button>
        </CardFooter>
      </Card>
    </section>
  )
}
