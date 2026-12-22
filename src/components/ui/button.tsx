import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * One button family for the whole site. `buttonVariants` is also applied to
 * plain links, since most actions here are anchors to the inquiry form.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent font-heading text-[1.0625rem] leading-none font-semibold tracking-[0.01em] whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-55 [&_svg]:pointer-events-none [&_svg]:size-[1.125em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Navy on light grounds. */
        default:
          "bg-primary text-primary-foreground hover:bg-navy-800",
        /** The primary action: the logo red, on navy and on light grounds. */
        brand: "bg-brand-red text-white hover:bg-brand-red-strong",
        ice: "bg-ice text-navy-950 hover:bg-ice-strong",
        outline:
          "border-navy-900/25 bg-transparent text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-on-navy",
        "outline-on-navy":
          "border-on-navy/35 bg-transparent text-on-navy hover:border-on-navy hover:bg-on-navy hover:text-navy-950",
        ghost: "text-navy-900 hover:bg-secondary",
        "ghost-on-navy": "text-on-navy hover:bg-on-navy/10",
        link: "h-auto rounded-none px-0 text-cyan-ink underline decoration-1 hover:text-navy-900",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-11 px-4 text-base",
        lg: "h-14 px-7 text-lg",
        icon: "size-11",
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
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
