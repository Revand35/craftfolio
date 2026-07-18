import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-grass text-ink",
  ghost: "bg-surface text-ink hover:bg-surface-hover",
  danger: "bg-red-800 text-ink",
};

const Button = forwardRef(
  (
    { as: Tag = "button", variant = "primary", className, children, ...props },
    ref
  ) => {
    return (
      <Tag
        ref={ref}
        className={cn(
          "mc-btn inline-flex items-center justify-center gap-2 rounded-pixel px-6 py-3",
          "font-display text-xs outline-none transition-[filter] duration-150 hover:brightness-110",
          "focus-visible:ring-2 focus-visible:ring-sun ring-offset-2 ring-offset-bg",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);
Button.displayName = "Button";

export default Button;
