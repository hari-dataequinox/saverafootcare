"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "default" | "outline" | "ghost" | "light" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[11px] gap-1.5",
  md: "h-11 px-5 text-[13px] gap-2",
  lg: "h-12 px-6 text-[13px] gap-2.5",
};

export function Button({
  className,
  variant = "default",
  size = "md",
  type = "button",
  loading,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-bold transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "btn-primary",
        variant === "outline" &&
          "border border-[#cfd1cf] bg-transparent text-foreground hover:bg-card",
        variant === "ghost" &&
          "border border-foreground/10 bg-white/65 text-foreground hover:bg-white",
        variant === "light" && "bg-white text-foreground hover:bg-white/90",
        variant === "danger" && "bg-destructive text-white hover:brightness-110",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
      ) : null}
      {children}
    </button>
  );
}
