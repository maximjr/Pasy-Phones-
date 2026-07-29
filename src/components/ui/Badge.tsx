import React from "react";
import { cn } from "../../lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success";
  className?: string;
  children?: React.ReactNode;
}

function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "bg-primary text-white hover:bg-primary/80": variant === "default",
          "bg-gray-100 text-gray-900 hover:bg-gray-200": variant === "secondary",
          "bg-red-100 text-red-700 hover:bg-red-200": variant === "destructive",
          "bg-green-100 text-green-700 hover:bg-green-200": variant === "success",
          "border border-border text-gray-700": variant === "outline",
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Badge };
