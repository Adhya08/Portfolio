import * as React from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  hasArrow?: boolean;
  arrowType?: "up-right" | "right";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      hasArrow = false,
      arrowType = "right",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B57A]/60 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

    const variants = {
      primary:
        "bg-[#D4B57A] text-[#0E0B10] hover:bg-[#DFC593] shadow-sm hover:shadow-champagne-glow font-semibold",
      secondary:
        "bg-[#18131C] text-[#F4EFE6] hover:bg-[#211A27] border border-[#342A38] hover:border-[#D4B57A]/40",
      outline:
        "bg-transparent text-[#F4EFE6] border border-[#342A38] hover:border-[#D4B57A]/60 hover:bg-[#18131C]/80",
      ghost:
        "bg-transparent text-[#F4EFE6] hover:text-[#D4B57A] hover:bg-[#18131C]/60",
    };

    const sizes = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5",
      md: "text-sm px-5 py-2.5 gap-2",
      lg: "text-base px-6 py-3.5 gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span>{children}</span>
        {hasArrow && (
          <span className="flex items-center justify-center rounded-full bg-current/10 w-5 h-5 -mr-1">
            {arrowType === "up-right" ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" />
            )}
          </span>
        )}
      </button>
    );
  }
);
Button.displayName = "Button";
