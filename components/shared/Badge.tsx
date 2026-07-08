import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "success" | "warning";
  className?: string;
}

export default function Badge({
  children,
  variant = "primary",
  className = "",
}: BadgeProps) {
  const baseStyle = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-colors duration-200";
  
  const variants = {
    primary: "bg-brand-orange-light/10 text-brand-orange-dark border border-brand-orange-light/20",
    secondary: "bg-brand-teal-light/10 text-brand-teal border border-brand-teal-light/20",
    outline: "border border-gray-300 text-gray-700 bg-white",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning: "bg-brand-gold-light/15 text-brand-gold-dark border border-brand-gold-light/35",
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
