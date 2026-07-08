import React from "react";
import Button from "./Button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-4 bg-brand-sand-light rounded-2xl border border-dashed border-brand-sand-dark/60 max-w-md mx-auto my-8">
      {icon ? (
        <div className="flex justify-center mb-4 text-brand-teal/60">{icon}</div>
      ) : (
        <div className="flex justify-center mb-4 text-brand-teal/40">
          <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      )}
      <h3 className="text-lg font-medium text-brand-teal-dark mb-1">{title}</h3>
      <p className="text-gray-500 text-xs sm:text-sm mb-6 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
