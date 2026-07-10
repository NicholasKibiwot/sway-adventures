import React from "react";
import Link from "next/link";
import { getImageUrl, BUCKETS } from "@/lib/storage";

interface DestinationCardProps {
  name: string;
  slug: string;
  heroImage: string;
  region: string;
  tripCount: number;
}

export default function DestinationCard({
  name,
  slug,
  heroImage,
  region,
  tripCount,
}: DestinationCardProps) {
  const imageUrl = getImageUrl(heroImage, BUCKETS.DESTINATIONS);

  return (
    <Link
      href={`/destinations/${slug}`}
      className="group relative flex-shrink-0 w-64 h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
    >
      <img
        src={imageUrl}
        alt={name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-dark/80 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <span className="text-[10px] text-brand-gold font-semibold uppercase tracking-widest block mb-1">
          {region}
        </span>
        <h3 className="text-lg font-display font-bold text-white mb-1">{name}</h3>
        <span className="text-xs text-brand-sand-dark font-medium">
          {tripCount} {tripCount === 1 ? "trip" : "trips"} available
        </span>
      </div>
    </Link>
  );
}
