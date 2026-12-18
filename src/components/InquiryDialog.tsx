import * as React from "react"
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio"
import { CalendarBlankIcon } from "@phosphor-icons/react/CalendarBlank"
import { RocketLaunchIcon } from "@phosphor-icons/react/RocketLaunch"
import { FileTextIcon } from "@phosphor-icons/react/FileText"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import {
  INQUIRY_OPTIONS,
  SITE_CONFIG,
  type ApplicationKey,
  type RequestType,
  type SystemKey,
} from "@/data/site-config"

const REQUEST_ICONS: Record<
  RequestType,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  datasheet: FileTextIcon,
  pilot: RocketLaunchIcon,
  consult: CalendarBlankIcon,
}

const TIMELINE_ITEMS = INQUIRY_OPTIONS.timelines.map((t) => ({
  value: t.value,
  label: t.label,
}))

interface FormErrors {
  application?: string
  name?: string
  email?: string
  organization?: string
}

function InquiryBody({
  initialType,
  initialSystem,
}: {
  initialType: RequestType
  initialSystem: SystemKey
}) {
  const id = React.useId()
  const [requestType, setRequestType] = React.useState<RequestType>(initialType)
  const [system, setSystem] = React.useState<SystemKey>(initialSystem)
  const [application, setApplication] = React.useState<ApplicationKey | null>(
    null
  )
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [organization, setOrganization] = React.useState("")
  const [timeline, setTimeline] = React.useState<string>("not-decided")
  const [message, setMessage] = React.useState("")
  const [botcheck, setBotcheck] = React.useState(false)

  const [errors, setErrors] = React.useState<FormErrors>({})
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [submitting, setSubmitting] = React.useState(false)
  const [done, setDone] = React.useState<{ ref: string; demo: boolean } | null>(
    null
  )

  const nameRef = React.useRef<HTMLInputElement | null>(null)
  const emailRef = React.useRef<HTMLInputElement | null>(null)
  const orgRef = React.useRef<HTMLInputElement | null>(null)
  const appGroupRef = React.useRef<HTMLDivElement | null>(null)
  const doneCloseRef = React.useRef<HTMLButtonElement | null>(null)

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}
    if (!application) {
      nextErrors.application = "Select an application."
    }
    if (name.trim().length <= 1) {
      nextErrors.name = "Enter your name."
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = "Enter a valid work email address."
    }
    if (organization.trim().length <= 1) {
      nextErrors.organization = "Enter your organization."
    }

    setErrors(nextErrors)

    if (nextErrors.application) {
      const firstRadio = appGroupRef.current?.querySelector<HTMLElement>(
        '[role="radio"]'
      )
      firstRadio?.focus()
    } else if (nextErrors.name) {
      nameRef.current?.focus()
    } else if (nextErrors.email) {
      emailRef.current?.focus()
    } else if (nextErrors.organization) {
      orgRef.current?.focus()
    }

    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError(null)
    if (!validate()) return
    if (botcheck) return

    const reqLabel =
      INQUIRY_OPTIONS.types.find((t) => t.v === requestType)?.title ??
      requestType
    const sysLabel =
      INQUIRY_OPTIONS.systems.find((s) => s.v === system)?.title ?? system
    const appLabel =
      INQUIRY_OPTIONS.applications.find((a) => a.v === application)?.title ?? ""
    const timelineLabel =
      INQUIRY_OPTIONS.timelines.find((t) => t.value === timeline)?.label ??
      timeline

    const now = new Date()
    const ref = `BY-${now.toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`

    const demo =
      !SITE_CONFIG.web3formsKey ||
      SITE_CONFIG.web3formsKey.startsWith("YOUR_")

    const payload = {
      access_key: SITE_CONFIG.web3formsKey,
      subject: `Beylon inquiry: ${reqLabel}, ${sysLabel} (${organization.trim()})`,
      from_name: `${SITE_CONFIG.brand.domain} inquiry form`,
      reference: ref,
      request_type: reqLabel,
      system: sysLabel,
      target_application: appLabel,
      name: name.trim(),
      email: email.trim(),
      organization: organization.trim(),
      timeline: timelineLabel,
      message: message.trim(),
      botcheck: false,
    }

    setSubmitting(true)
    try {
      if (demo) {
        await new Promise((r) => setTimeout(r, 350))
      } else {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        })
        const data = (await res.json().catch(() => ({}))) as {
          success?: boolean
          message?: string
        }
        if (!res.ok || data.success === false) {
          throw new Error(data.message || `HTTP ${res.status}`)
        }
      }

      setDone({ ref, demo })
      toast.success("Request recorded", {
        description: `Reference ${ref}`,
      })
      queueMicrotask(() => doneCloseRef.current?.focus())
    } catch {
      setSubmitError("The form did not send your request. Try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div
        id="inq-done"
        className="grid justify-items-start gap-3.5 px-4 py-8 sm:px-6"
      >
        <Badge
          id="inq-ref"
          variant="outline"
          className="border-primary/40 px-2.5 py-2 font-mono text-[0.8125rem] text-primary"
        >
          Reference {done.ref}
        </Badge>
        <h3 className="m-0 font-sans text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em]">
          We received your request
        </h3>
        <p className="m-0 max-w-[52ch] text-base text-ink-2">
          We examine each request. If we can help, we will contact you by email.
        </p>
        {done.demo && (
          <p id="inq-demo" className="m-0 text-[0.8125rem] text-tesu">
            Preview mode. The form did not send this request. Add a Web3Forms
            access key in src/data/site-config.ts.
          </p>
        )}
        <DialogClose
          render={
            <Button
              ref={doneCloseRef}
              variant="outline"
              type="button"
              data-close=""
            />
          }
        >
          Close
        </DialogClose>
      </div>
    )
  }

  return (
    <form
      id="inq-form"
      noValidate
      onSubmit={handleSubmit}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-6 sm:px-6">
        <FieldGroup className="gap-5">
          <FieldSet className="pt-3">
            <FieldLegend id={`${id}-req-legend`}>Type of request</FieldLegend>
            <RadioGroup
              aria-labelledby={`${id}-req-legend`}
              value={requestType}
              onValueChange={(v) => v && setRequestType(v as RequestType)}
              className="grid grid-cols-3 gap-2 max-[640px]:grid-cols-1"
            >
              {INQUIRY_OPTIONS.types.map((opt) => {
                const Icon = REQUEST_ICONS[opt.v]
                return (
                  <label
                    key={opt.v}
                    className="group/card choice-card max-[640px]:grid-cols-[1.375rem_1fr] max-[640px]:items-center max-[640px]:gap-x-3 max-[640px]:gap-y-0.5"
                  >
                    <Radio value={opt.v} className="sr-only">
                      <RadioIndicator />
                    </Radio>
                    <Icon
                      aria-hidden={true}
                      className="size-5.5 text-ink-3 transition-colors group-has-data-checked/card:text-primary max-[640px]:row-span-2"
                    />
                    <b className="font-sans text-[0.9375rem] leading-[1.3] font-medium">
                      {opt.title}
                    </b>
                  </label>
                )
              })}
            </RadioGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend id={`${id}-sys-legend`}>Product</FieldLegend>
            <RadioGroup
              aria-labelledby={`${id}-sys-legend`}
              value={system}
              onValueChange={(v) => v && setSystem(v as SystemKey)}
              className="grid grid-cols-3 gap-2 max-[640px]:grid-cols-2"
            >
              {INQUIRY_OPTIONS.systems.map((opt) => (
                <label key={opt.v} className="choice-card content-center p-3">
                  <Radio value={opt.v} className="sr-only">
                    <RadioIndicator />
                  </Radio>
                  <b className="font-sans text-[0.9375rem] leading-[1.3] font-medium">
                    {opt.title}
                  </b>
                </label>
              ))}
            </RadioGroup>
          </FieldSet>

          <FieldSet data-invalid={errors.application ? "" : undefined}>
            <FieldLegend id={`${id}-app-legend`}>
              Application <i className="text-primary not-italic">*</i>
            </FieldLegend>
            <RadioGroup
              ref={appGroupRef}
              aria-labelledby={`${id}-app-legend`}
              value={application}
              onValueChange={(v) => {
                setApplication(v as ApplicationKey)
                setErrors((prev) => ({ ...prev, application: undefined }))
              }}
              className="grid grid-cols-4 gap-2 max-[640px]:grid-cols-2"
            >
              {INQUIRY_OPTIONS.applications.map((opt) => (
                <label key={opt.v} className="choice-card content-center p-3">
                  <Radio value={opt.v} className="sr-only">
                    <RadioIndicator />
                  </Radio>
                  <b className="font-sans text-[0.9375rem] leading-[1.3] font-medium">
                    {opt.title}
                  </b>
                </label>
              ))}
            </RadioGroup>
            {errors.application && (
              <FieldError id="err-application">
                {errors.application}
              </FieldError>
            )}
          </FieldSet>

          <FieldSet>
            <FieldLegend>Contact information</FieldLegend>
            <div className="grid grid-cols-2 gap-3.5 max-[640px]:grid-cols-1">
              <Field data-invalid={errors.name ? "" : undefined}>
                <FieldLabel htmlFor="f-name" className="text-sm text-ink-2">
                  Name <i className="text-primary not-italic">*</i>
                </FieldLabel>
                <Input
                  ref={nameRef}
                  id="f-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Ananya Rao…"
                  required
                  aria-invalid={errors.name ? true : undefined}
                  value={name}
                  onValueChange={(v) => {
                    setName(v)
                    if (errors.name && v.trim().length > 1) {
                      setErrors((prev) => ({ ...prev, name: undefined }))
                    }
                  }}
                />
                {errors.name && (
                  <FieldError id="err-name">{errors.name}</FieldError>
                )}
              </Field>

              <Field data-invalid={errors.email ? "" : undefined}>
                <FieldLabel htmlFor="f-email" className="text-sm text-ink-2">
                  Work email <i className="text-primary not-italic">*</i>
                </FieldLabel>
                <Input
                  ref={emailRef}
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="ananya@organization.in…"
                  required
                  aria-invalid={errors.email ? true : undefined}
                  value={email}
                  onValueChange={(v) => {
                    setEmail(v)
                    if (
                      errors.email &&
                      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
                    ) {
                      setErrors((prev) => ({ ...prev, email: undefined }))
                    }
                  }}
                />
                {errors.email && (
                  <FieldError id="err-email">{errors.email}</FieldError>
                )}
              </Field>

              <Field data-invalid={errors.organization ? "" : undefined}>
                <FieldLabel htmlFor="f-org" className="text-sm text-ink-2">
                  Organization <i className="text-primary not-italic">*</i>
                </FieldLabel>
                <Input
                  ref={orgRef}
                  id="f-org"
                  name="organization"
                  autoComplete="organization"
                  placeholder="City Environmental Lab…"
                  required
                  aria-invalid={errors.organization ? true : undefined}
                  value={organization}
                  onValueChange={(v) => {
                    setOrganization(v)
                    if (errors.organization && v.trim().length > 1) {
                      setErrors((prev) => ({
                        ...prev,
                        organization: undefined,
                      }))
                    }
                  }}
                />
                {errors.organization && (
                  <FieldError id="err-org">{errors.organization}</FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel
                  id={`${id}-time-label`}
                  className="text-sm text-ink-2"
                >
                  Project timeline
                </FieldLabel>
                <Select
                  items={TIMELINE_ITEMS}
                  value={timeline}
                  onValueChange={(v) => v && setTimeline(v)}
                >
                  <SelectTrigger
                    id="f-time"
                    aria-labelledby={`${id}-time-label`}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {TIMELINE_ITEMS.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field className="col-span-full">
                <FieldLabel htmlFor="f-notes" className="text-sm text-ink-2">
                  Message
                </FieldLabel>
                <Textarea
                  id="f-notes"
                  name="message"
                  placeholder="Deployment locations, pollutants of interest, or link constraints…"
                  value={message}
                  onValueChange={setMessage}
                />
              </Field>
            </div>

            <div className="sr-only" aria-hidden="true">
              <label>
                Leave empty
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />
              </label>
            </div>
          </FieldSet>

          {submitError && (
            <Alert id="inq-alert" variant="destructive">
              <AlertDescription>{submitError}</AlertDescription>
            </Alert>
          )}
        </FieldGroup>
      </div>

      <DialogFooter>
        <p className="m-0 max-w-[40ch] text-[0.8125rem] text-ink-3">
          We use this information only for this request.
        </p>
        <Button
          type="submit"
          id="inq-send"
          disabled={submitting}
          aria-busy={submitting || undefined}
          data-agent-confirm="Submit this information request to Beylon Technologies"
          className="max-[640px]:w-full"
        >
          {submitting && <Spinner data-icon="inline-start" />}
          {submitting ? "Sending…" : "Send"}
        </Button>
      </DialogFooter>
    </form>
  )
}

export function InquiryDialog({
  open,
  onOpenChange,
  initialType,
  initialSystem,
  session = 0,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialType: RequestType
  initialSystem: SystemKey
  session?: number
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent id="inq" keepMounted showCloseButton className="p-0">
        <DialogHeader>
          <DialogTitle>Request for information</DialogTitle>
          <DialogDescription>
            You must complete the fields with an asterisk (*).
          </DialogDescription>
        </DialogHeader>
        <InquiryBody
          key={session}
          initialType={initialType}
          initialSystem={initialSystem}
        />
      </DialogContent>
    </Dialog>
  )
}
