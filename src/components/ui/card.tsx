import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevated = false, interactive = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-card bg-[#18131C] border border-[#342A38] p-6 text-[#F4EFE6] transition-all duration-300",
          elevated && "bg-[#211A27] shadow-xl",
          interactive &&
            "hover:border-[#D4B57A]/50 hover:translate-y-[-2px] hover:shadow-champagne-glow cursor-pointer",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";
