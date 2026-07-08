import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Badge from "@/components/shared/Badge";

export const revalidate = 0; // Disable caching to fetch live records

export default async function DestinationsPage() {
  const destinations = await db.destination.findMany({
    include: {
      trips: {
        where: { isActive: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="bg-brand-sand-light/20 min-h-screen py-16">
      <Container>
        <SectionHeading
          title="Explore Destinations in Kenya"
          subtitle="Where to Go"
          description="From the legendary savannahs of Maasai Mara to the white sands of Diani, explore Kenya's most beautiful destinations."
          className="mb-16 mt-8"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => {
            const tripCount = dest.trips.length;
            return (
              <div
                key={dest.id}
                className="group relative bg-white rounded-2xl shadow-sm border border-gray-150/45 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-[400px]"
              >
                {/* Background Image */}
                <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="warning">📍 {dest.region}</Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="primary">
                      {tripCount} {tripCount === 1 ? "Trip" : "Trips"}
                    </Badge>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display text-xl font-bold text-brand-teal-dark group-hover:text-brand-orange transition-colors mb-2">
                    <Link href={`/destinations/${dest.slug}`}>{dest.name}</Link>
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                    {dest.summary}
                  </p>
                  <div className="mt-auto">
                    <Link
                      href={`/destinations/${dest.slug}`}
                      className="text-xs font-semibold text-brand-teal hover:text-brand-teal-dark uppercase tracking-wider inline-flex items-center gap-1 group/btn"
                    >
                      View Destination
                      <svg
                        className="h-3 w-3 transform transition-transform group-hover/btn:translate-x-1"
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
          })}
        </div>
      </Container>
    </div>
  );
}
