import * as React from "react"
import { cn } from "@/lib/utils"

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-[#444444] bg-[#121212] px-3 py-2 text-sm text-[#E0E0E0] ring-offset-background placeholder:text-[#888888] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BB86FC] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 input-focus",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }

