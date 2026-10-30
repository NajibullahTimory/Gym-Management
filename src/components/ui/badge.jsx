import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-xl border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-slate-700 text-white shadow-[-2px_-2px_5px_rgba(255,255,255,0.03),2px_2px_5px_rgba(0,0,0,0.3)]",

        secondary:
          "border-white/5 bg-slate-800 text-slate-200 shadow-[-2px_-2px_5px_rgba(255,255,255,0.03),2px_2px_5px_rgba(0,0,0,0.3)]",

        destructive:
          "border-red-500/20 bg-red-500/10 text-red-400",

        outline:
          "border-white/10 bg-transparent text-slate-300",

        ghost:
          "border-transparent bg-transparent text-slate-300 hover:bg-slate-700/70 hover:text-white",

        link:
          "border-transparent bg-transparent text-blue-400 underline-offset-4 hover:underline",
      },
    },

    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}) {
  return useRender({
    defaultTagName: "span",

    props: mergeProps(
      {
        className: cn(
          badgeVariants({ variant }),
          className
        ),
      },
      props
    ),

    render,

    state: {
      slot: "badge",
      variant,
    },
  })
}

export {
  Badge,
  badgeVariants,
}