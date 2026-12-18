import * as React from "react"
import { Button as ButtonPrimitive } from "@ui-sdk/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[var(--radius)] border border-transparent bg-clip-padding font-sans text-[0.9375rem] leading-none font-medium tracking-[-0.005em] whitespace-nowrap transition-[background-color,border-color,color] duration-150 outline-none select-none focus-visible:outline-[0.125rem] focus-visible:outline-offset-[0.125rem] focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60 aria-busy:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-[var(--emerald-hover)]",
        outline:
          "border-input bg-card text-foreground shadow-xs hover:border-ink-3 hover:bg-secondary",
        secondary:
          "border-border bg-secondary text-secondary-foreground hover:border-input",
        ghost: "text-muted-foreground hover:text-foreground",
        destructive:
          "bg-destructive/15 text-destructive border-destructive/40 hover:bg-destructive/25",
        link: "text-muted-foreground underline decoration-input underline-offset-4 hover:text-foreground hover:decoration-primary",
      },
      size: {
        default: "min-h-11 gap-2.5 px-5",
        sm: "min-h-10 gap-2 px-4 text-sm",
        lg: "min-h-12 gap-2.5 px-6 text-base",
        icon: "size-11",
        "icon-sm": "size-9",
        "icon-xs": "size-7",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
