"use client";

import React, { useState } from "react";
import { Itinerary } from "@/types";

interface ItineraryTimelineProps {
  itineraries: Itinerary[];
}

export default function ItineraryTimeline({ itineraries }: ItineraryTimelineProps) {
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const toggleDay = (dayNum: number) => {
    setExpandedDay(expandedDay === dayNum ? null : dayNum);
  };

  const sortedItineraries = [...(itineraries || [])].sort((a, b) => a.dayNumber - b.dayNumber);

  return (
    <div className="space-y-4">
      {sortedItineraries.map((item) => {
        const isOpen = expandedDay === item.dayNumber;
        return (
          <div
            key={item.id}
            className="bg-white border border-gray-150/45 rounded-2xl overflow-hidden shadow-sm transition-all duration-200"
          >
            <button
              onClick={() => toggleDay(item.dayNumber)}
              className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-teal text-white text-xs font-bold font-display">
                  D{item.dayNumber}
                </span>
                <h4 className="font-display text-base font-semibold text-brand-teal-dark">
                  {item.title}
                </h4>
              </div>
              <svg
                className={`h-5 w-5 text-brand-teal transition-transform duration-200 ${
                  isOpen ? "transform rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-0 border-t border-gray-50 text-xs sm:text-sm text-gray-600 leading-relaxed animate-in slide-in-from-top-2 duration-200">
                {item.details}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
