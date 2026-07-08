import React from "react";
import { Trip } from "@/types";

interface TripSummaryCardProps {
  trip: Trip;
}

export default function TripSummaryCard({ trip }: TripSummaryCardProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white border border-gray-150/45 rounded-2xl p-6 shadow-sm">
      {/* Duration */}
      <div className="flex items-center gap-3 border-r border-gray-100 last:border-r-0 pr-4">
        <div className="p-2.5 bg-brand-orange/10 text-brand-orange rounded-xl">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold block">Duration</span>
          <span className="text-sm font-bold text-brand-teal-dark">{trip.durationDays} Days</span>
        </div>
      </div>

      {/* Difficulty */}
      <div className="flex items-center gap-3 border-r border-gray-100 last:border-r-0 pr-4">
        <div className="p-2.5 bg-brand-teal/10 text-brand-teal rounded-xl">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold block">Difficulty</span>
          <span className="text-sm font-bold text-brand-teal-dark">{trip.difficulty}</span>
        </div>
      </div>

      {/* Group size */}
      <div className="flex items-center gap-3 border-r border-gray-100 last:border-r-0 pr-4">
        <div className="p-2.5 bg-brand-gold/10 text-brand-gold rounded-xl">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold block">Group Size</span>
          <span className="text-sm font-bold text-brand-teal-dark">
            {trip.groupSizeMin}-{trip.groupSizeMax} pax
          </span>
        </div>
      </div>

      {/* Destination Location */}
      <div className="flex items-center gap-3 pr-4">
        <div className="p-2.5 bg-brand-earth/10 text-brand-earth rounded-xl">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold block">Location</span>
          <span className="text-sm font-bold text-brand-teal-dark truncate max-w-[100px] block">
            {trip.destination?.name || "Kenya"}
          </span>
        </div>
      </div>
    </div>
  );
}
