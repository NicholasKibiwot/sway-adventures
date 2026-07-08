import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignment = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <div className={`max-w-3xl ${alignment[align]} ${className}`}>
      {subtitle && (
        <span className="text-brand-orange font-semibold tracking-widest text-xs uppercase block mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold text-brand-teal-dark tracking-tight leading-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
