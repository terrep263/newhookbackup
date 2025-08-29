import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
  block?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-[var(--brand)] text-white hover:bg-[var(--brand-600)] active:bg-[var(--brand-700)]",
  secondary: "bg-[var(--panel-2)] text-[var(--muted)] border border-[var(--border)] hover:shadow-[var(--shadow)]",
  ghost: "bg-transparent text-[var(--brand)] hover:bg-[var(--panel-2)]",
  danger: "bg-[var(--danger)] text-white hover:opacity-90",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-[28px] text-sm px-3",
  md: "h-[36px] text-sm px-4",
  lg: "h-[44px] text-base px-5",
};

export function Button({ variant = "primary", size = "md", icon, block, className = "", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`btn-base ${variantClasses[variant]} ${sizeClasses[size]} ${block ? "w-full" : ""} focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${className}`}
    >
      {icon ? <span className="mr-2 inline-flex" aria-hidden>{icon}</span> : null}
      {props.children}
    </button>
  );
}

export default Button;


