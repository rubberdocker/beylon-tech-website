import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SITE_CONFIG } from "@/data/site-config"

export function PrivacyNoticeDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const L = SITE_CONFIG.legal
  const isDraft = /^\[/.test(L.name) || /^\[/.test(L.email)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent id="privacy" keepMounted showCloseButton className="p-0">
        <DialogHeader>
          <DialogTitle id="pn-h">Privacy notice</DialogTitle>
          <DialogDescription>Last change: {L.updated}</DialogDescription>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-7 sm:px-6">
          {isDraft && (
            <Alert className="mt-3 border-tesu/45 bg-tesu/10 text-tesu">
              <AlertDescription className="text-sm text-tesu">
                Draft. Complete the company details in src/data/site-config.ts
                before finalizing public legal disclosures.
              </AlertDescription>
            </Alert>
          )}

          <div className="mt-4 flex flex-col gap-3 text-[0.9375rem] leading-[1.6] text-ink-2">
            <section className="flex flex-col gap-1.5">
              <h3 className="mt-2 font-sans text-base font-semibold text-foreground">
                Who we are
              </h3>
              <p className="m-0">
                {L.name}, {L.address}. This organization is responsible for your
                personal data on this website. Email:{" "}
                <a
                  href={`mailto:${L.email}`}
                  data-copyable=""
                  className="text-ink-2 underline decoration-input underline-offset-3 hover:text-foreground hover:decoration-primary"
                >
                  {L.email}
                </a>
                .
              </p>
            </section>

            <section className="flex flex-col gap-1.5">
              <h3 className="mt-2 font-sans text-base font-semibold text-foreground">
                Information requests
              </h3>
              <p className="m-0">
                When you send the request form, we receive your name, work
                email, organization, your selections, and your message. We use
                this information only to answer your request. The legal basis is
                steps prior to a possible contract and our legitimate interest in
                answering business inquiries (GDPR Article 6(1)(b) and (f)).
                Web3Forms delivers submitted forms to our email when enabled.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="mt-2 font-sans text-base font-semibold text-foreground">
                Analytics (only with your consent)
              </h3>
              <p className="m-0">
                If you click &ldquo;Accept&rdquo;, configured analytics load. If
                you click &ldquo;Reject&rdquo;, or if you do not decide, nothing
                loads. The legal basis is your consent (GDPR Article 6(1)(a)).
              </p>

              <Table className="border border-border">
                <TableHeader>
                  <TableRow className="border-border bg-panel hover:bg-panel">
                    <TableHead className="border-r border-border text-foreground">
                      Service
                    </TableHead>
                    <TableHead className="border-r border-border text-foreground">
                      What it shows us
                    </TableHead>
                    <TableHead className="text-foreground">Cookies</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-border">
                    <TableCell className="border-r border-border whitespace-normal">
                      Umami (EU data region, when enabled)
                    </TableCell>
                    <TableCell className="border-r border-border whitespace-normal">
                      Pages, referrer, device/browser type, and coarse region from
                      IP address
                    </TableCell>
                    <TableCell className="whitespace-normal">None</TableCell>
                  </TableRow>
                  <TableRow className="border-border">
                    <TableCell className="border-r border-border whitespace-normal">
                      Leadfeeder (Dealfront Group GmbH, Germany, when enabled)
                    </TableCell>
                    <TableCell className="border-r border-border whitespace-normal">
                      Organization owning the visitor IP and pages viewed
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <code className="font-mono text-xs text-primary">_lfa</code>{" "}
                      (1 year)
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <p className="m-0">
                We do not use this data for advertising, we do not sell it, and
                we do not try to identify you personally.
              </p>
            </section>

            <section className="flex flex-col gap-1.5">
              <h3 className="mt-2 font-sans text-base font-semibold text-foreground">
                Other technical data
              </h3>
              <ul className="m-0 list-disc pl-5">
                <li>
                  Your browser stores your consent choice in local storage under{" "}
                  <code className="font-mono text-xs text-primary">
                    beylon.consent
                  </code>
                  .
                </li>
                <li>
                  Our host, GitHub Pages (GitHub, Inc., USA), records IP
                  addresses in server logs for security.
                </li>
                <li>
                  Typefaces are self-hosted with the website bundle; no requests
                  are sent to external font CDNs.
                </li>
              </ul>
            </section>

            <section className="flex flex-col gap-1.5">
              <h3 className="mt-2 font-sans text-base font-semibold text-foreground">
                How long we keep data
              </h3>
              <ul className="m-0 list-disc pl-5">
                <li>Requests: {L.retention}.</li>
                <li>Umami (when enabled): 6 months.</li>
                <li>Leadfeeder (when enabled): per plan retention period.</li>
              </ul>
            </section>

            <section className="flex flex-col gap-1.5">
              <h3 className="mt-2 font-sans text-base font-semibold text-foreground">
                Your rights
              </h3>
              <p className="m-0">
                You may request access, correction, deletion, restriction, or a
                portable copy of your data, and withdraw consent at any time via
                &ldquo;Privacy settings&rdquo;. Visitors in India also hold the
                rights under the Digital Personal Data Protection Act, 2023.
                Send requests to{" "}
                <a
                  href={`mailto:${L.email}`}
                  data-copyable=""
                  className="text-ink-2 underline decoration-input underline-offset-3 hover:text-foreground hover:decoration-primary"
                >
                  {L.email}
                </a>
                .
              </p>
              <p className="m-0">
                We automatically honor a Global Privacy Control signal from your
                browser as &ldquo;Reject&rdquo;.
              </p>
            </section>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
