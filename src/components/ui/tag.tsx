import * as React from "react";
import { cn } from "@/lib/utils";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "active" | "accent" | "status";
}

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    const variants = {
      default: "bg-[#0E0B10] text-[#B4A9B3] border-[#342A38]",
      active: "bg-[#211A27] text-[#F4EFE6] border-[#D4B57A]/50",
      accent: "bg-[#7A2E4D]/30 text-[#F4EFE6] border-[#7A2E4D]",
      status: "bg-[#D4B57A]/15 text-[#D4B57A] border-[#D4B57A]/40",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border backdrop-blur-sm transition-colors",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Tag.displayName = "Tag";
