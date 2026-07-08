import React from "react";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import DestinationHero from "@/components/destinations/DestinationHero";
import DestinationOverview from "@/components/destinations/DestinationOverview";
import DestinationTrips from "@/components/destinations/DestinationTrips";
import BestTimeSection from "@/components/destinations/BestTimeSection";

export const revalidate = 0;

interface DestinationDetailPageProps {
  params: {
    slug: string;
  };
}

export default async function DestinationDetailPage({
  params,
}: DestinationDetailPageProps) {
  const destination = await db.destination.findUnique({
    where: { slug: params.slug },
    include: {
      trips: {
        where: { isActive: true },
        include: {
          destination: true,
          images: { orderBy: { sortOrder: "asc" } },
          dates: { orderBy: { startDate: "asc" } },
          stayOptions: { include: { partnerStay: true } },
        },
      },
    },
  });

  if (!destination) {
    notFound();
  }

  return (
    <div className="bg-brand-sand-light/10 min-h-screen">
      {/* Editorial Destination Hero */}
      <DestinationHero
        name={destination.name}
        region={destination.region}
        heroImage={destination.heroImage}
        bestMonths={destination.bestMonths}
      />

      {/* Overview Fact sheet */}
      <DestinationOverview
        summary={destination.summary}
        region={destination.region}
        bestMonths={destination.bestMonths}
        tripTypes={destination.tripTypes}
      />

      {/* Best Time calendar grid */}
      <BestTimeSection
        bestMonths={destination.bestMonths}
        destinationName={destination.name}
      />

      {/* Curated list of trips in this destination */}
      <DestinationTrips
        trips={destination.trips}
        destinationName={destination.name}
      />
    </div>
  );
}
