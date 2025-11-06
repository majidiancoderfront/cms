import * as React from "react"
import { cn } from "@/lib/utils"

const Badge = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "border-transparent bg-[#BB86FC] text-white hover:bg-[#3700B3] transition-all duration-200",
    secondary: "border-transparent bg-[#444444] text-[#E0E0E0] hover:bg-[#555555] transition-all duration-200",
    destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80 transition-all duration-200",
    outline: "border border-[#444444] bg-transparent text-[#E0E0E0] hover:bg-[#444444] transition-all duration-200 badge-hover",
  }

  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
})
Badge.displayName = "Badge"

export { Badge }

