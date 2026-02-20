import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost" | "outline";
  size?: "default" | "sm";
};

export function Button({
  className = "",
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none ";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    ghost: "hover:bg-gray-100",
    outline: "border border-gray-300 hover:bg-gray-50",
  } as const;
  const sizes = {
    default: "px-4 py-2",
    sm: "px-3 py-1.5 text-xs",
  } as const;

  return (
    <button
      className={`${base}${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
