import React from "react";
import { TripInclusion } from "@/types";

interface InclusionsListProps {
  inclusions: TripInclusion[];
}

export default function InclusionsList({ inclusions }: InclusionsListProps) {
  const includedItems = inclusions?.filter((i) => i.included) || [];
  const excludedItems = inclusions?.filter((i) => !i.included) || [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border border-gray-150/45 rounded-2xl p-6 shadow-sm">
      {/* Included */}
      <div>
        <h3 className="font-display text-lg font-bold text-brand-teal-dark mb-4 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-xs">
            ✓
          </span>
          What's Included
        </h3>
        {includedItems.length === 0 ? (
          <p className="text-gray-400 text-xs sm:text-sm">Standard safari details.</p>
        ) : (
          <ul className="space-y-3">
            {includedItems.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-650">
                <svg
                  className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Excluded */}
      <div>
        <h3 className="font-display text-lg font-bold text-brand-teal-dark mb-4 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-rose-600 text-xs">
            ✕
          </span>
          What's Excluded
        </h3>
        {excludedItems.length === 0 ? (
          <p className="text-gray-400 text-xs sm:text-sm">Personal spending, international flight tips.</p>
        ) : (
          <ul className="space-y-3">
            {excludedItems.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-650">
                <svg
                  className="h-4 w-4 text-rose-450 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
