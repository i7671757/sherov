import * as React from "react"
import { cn } from "cn"

import { fieldClassName } from "@/components/ui/input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldClassName,
        "field-sizing-content min-h-28 py-3 leading-normal",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
