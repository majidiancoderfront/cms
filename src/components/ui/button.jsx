import * as React from "react"
import { cn } from "@/lib/utils"

const Button = React.forwardRef(({ className = "", variant = "default", size = "default", ...props }, ref) => {
  const variants = {
    default: "bg-[#BB86FC] text-white hover:bg-[#3700B3] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl hover:shadow-[#BB86FC]/30",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-all duration-300 hover:scale-105 active:scale-95",
    outline: "border border-[#444444] bg-transparent text-[#E0E0E0] hover:bg-[#1E1E1E] hover:text-[#03DAC6] hover:border-[#03DAC6] transition-all duration-300 hover:scale-105 active:scale-95",
    secondary: "bg-[#444444] text-[#E0E0E0] hover:bg-[#555555] transition-all duration-300 hover:scale-105 active:scale-95",
    ghost: "hover:bg-[#1E1E1E] hover:text-[#03DAC6] text-[#E0E0E0] transition-all duration-300",
    link: "text-[#03DAC6] underline-offset-4 hover:underline hover:text-[#03DAC6] hover:opacity-80 transition-all duration-300 link-hover",
  }

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  }

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BB86FC] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button }

