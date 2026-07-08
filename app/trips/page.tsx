import React from "react";
import { db } from "@/lib/db";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import TripCard from "@/components/trips/TripCard";
import TripFilters from "@/components/trips/TripFilters";
import EmptyState from "@/components/shared/EmptyState";

export const revalidate = 0;

interface TripsPageProps {
  searchParams: {
    destination?: string;
    tripType?: string;
    duration?: string;
    budget?: string;
    travelMonth?: string;
    groupSize?: string;
    includesStay?: string;
    query?: string;
  };
}

export default async function TripsPage({ searchParams }: TripsPageProps) {
  const destinations = await db.destination.findMany({
    select: { id: true, name: true, slug: true },
    orderBy: { name: "asc" },
  });

  // Apply filters identically to the API route
  const whereClause: any = { isActive: true };

  const {
    destination,
    tripType,
    duration,
    budget,
    travelMonth,
    groupSize,
    includesStay,
    query,
  } = searchParams;

  if (destination && destination !== "all") {
    whereClause.destination = {
      OR: [
        { slug: destination },
        { id: destination },
        { name: { contains: destination, mode: "insensitive" } },
      ],
    };
  }

  if (tripType && tripType !== "all") {
    whereClause.tripType = tripType;
  }

  if (duration && duration !== "all") {
    if (duration === "1-3") {
      whereClause.durationDays = { gte: 1, lte: 3 };
    } else if (duration === "4-7") {
      whereClause.durationDays = { gte: 4, lte: 7 };
    } else if (duration === "8+") {
      whereClause.durationDays = { gte: 8 };
    }
  }

  if (budget && budget !== "all") {
    const maxBudget = parseInt(budget);
    if (!isNaN(maxBudget)) {
      whereClause.basePrice = { lte: maxBudget };
    }
  }

  if (groupSize && groupSize !== "all") {
    const size = parseInt(groupSize);
    if (!isNaN(size)) {
      whereClause.groupSizeMin = { lte: size };
      whereClause.groupSizeMax = { gte: size };
    }
  }

  if (includesStay && includesStay !== "all") {
    if (includesStay === "true") {
      whereClause.stayOptions = {
        some: { isIncluded: true },
      };
    } else if (includesStay === "optional") {
      whereClause.stayOptions = {
        some: { isOptional: true },
      };
    } else if (includesStay === "false") {
      whereClause.stayOptions = {
        none: { isIncluded: true },
      };
    }
  }

  if (query) {
    whereClause.OR = [
      { title: { contains: query, mode: "insensitive" } },
      { summary: { contains: query, mode: "insensitive" } },
      { description: { contains: query, mode: "insensitive" } },
      { destination: { name: { contains: query, mode: "insensitive" } } },
    ];
  }

  if (travelMonth && travelMonth !== "all") {
    const monthsMap: Record<string, number> = {
      january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
      july: 6, august: 7, september: 8, october: 9, november: 10, december: 11
    };
    
    const targetMonthIndex = monthsMap[travelMonth.toLowerCase()];
    if (targetMonthIndex !== undefined) {
      whereClause.OR = [
        { destination: { bestMonths: { has: travelMonth } } },
        {
          dates: {
            some: {
              startDate: {
                gte: new Date(new Date().getFullYear(), targetMonthIndex, 1),
                lt: new Date(new Date().getFullYear(), targetMonthIndex + 1, 1),
              },
            },
          },
        },
      ];
    }
  }

  const trips = await db.trip.findMany({
    where: whereClause,
    include: {
      destination: true,
      images: true,
      dates: {
        orderBy: { startDate: "asc" },
      },
      stayOptions: {
        include: { partnerStay: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-brand-sand-light/20 min-h-screen py-16">
      <Container>
        <SectionHeading
          title="Curated Kenyan Adventures"
          subtitle="Explore Experiences"
          description="Browse and filter handpicked itineraries ranging from coastal sunset boat tours to mountain trekking challenges."
          className="mb-16 mt-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <TripFilters destinations={destinations} />
          </div>

          {/* Trips Grid */}
          <div className="lg:col-span-3">
            {trips.length === 0 ? (
              <EmptyState
                title="No Trips Found"
                description="We couldn't find any trips matching your current selection. Try resetting filters or choosing a different region."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-300">
                {trips.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
