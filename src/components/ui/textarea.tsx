import * as React from "react"
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea"
import { cn } from "cn"

function Textarea({
  className,
  ...props
}: React.ComponentProps<typeof TextareaPrimitive>) {
  return (
    <TextareaPrimitive
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-[var(--radius)] border border-input bg-background px-3.5 py-3 text-base text-foreground transition-colors outline-none placeholder:text-ink-3 hover:border-ink-3 focus-visible:border-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
