import React from "react";
import Link from "next/link";
import { Trip } from "@/types";
import { formatCurrency } from "@/lib/currency";
import Badge from "../shared/Badge";

interface TripCardProps {
  trip: Trip;
}

export default function TripCard({ trip }: TripCardProps) {
  const heroImage =
    trip.images && trip.images.length > 0
      ? trip.images[0].url
      : "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=600";

  const nextDate =
    trip.dates && trip.dates.length > 0
      ? new Date(trip.dates[0].startDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : null;

  const hasIncludedStay = trip.stayOptions?.some((opt) => opt.isIncluded);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-150/45 hover:shadow-md transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      {/* Cover Image */}
      <div className="relative h-56 w-full overflow-hidden bg-gray-100">
        <img
          src={heroImage}
          alt={trip.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
          <Badge variant="primary">{trip.tripType}</Badge>
          {hasIncludedStay && (
            <Badge variant="success">Stay Included</Badge>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-[11px] font-semibold text-brand-orange uppercase tracking-wider block mb-1">
          {trip.destination?.name || "Kenya"} · {trip.durationDays} Days
        </span>
        <h3 className="font-display text-lg font-semibold text-brand-teal-dark mb-2 leading-snug line-clamp-1 group-hover:text-brand-orange transition-colors">
          <Link href={`/trips/${trip.slug}`}>{trip.title}</Link>
        </h3>
        <p className="text-gray-500 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed flex-grow">
          {trip.summary}
        </p>

        {nextDate && (
          <div className="mb-4 text-xs font-medium text-gray-400 bg-brand-sand/30 border border-brand-sand-dark/15 px-3 py-1.5 rounded-lg flex items-center justify-between">
            <span>Next departure:</span>
            <span className="text-brand-teal font-semibold">{nextDate}</span>
          </div>
        )}

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-medium">
              Starting from
            </span>
            <span className="text-base font-bold text-brand-teal-dark">
              {formatCurrency(trip.basePrice, trip.currency)}
            </span>
          </div>
          <Link
            href={`/trips/${trip.slug}`}
            className="text-xs font-semibold text-brand-orange hover:text-brand-orange-dark uppercase tracking-wider flex items-center gap-1 group/btn"
          >
            Explore
            <svg
              className="h-3.5 w-3.5 transform transition-transform group-hover/btn:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
