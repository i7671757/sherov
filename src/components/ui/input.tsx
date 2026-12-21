import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

/** Shared look of text fields, the select and the textarea. */
export const fieldClassName =
  "w-full min-w-0 rounded-md border border-input bg-surface px-3.5 text-base text-foreground transition-[border-color,box-shadow] duration-150 outline-none placeholder:text-muted-foreground hover:border-navy-700 focus-visible:border-cyan-ink focus-visible:ring-3 focus-visible:ring-cyan-ink/25 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/15"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(fieldClassName, "h-12", className)}
      {...props}
    />
  )
}

export { Input }
