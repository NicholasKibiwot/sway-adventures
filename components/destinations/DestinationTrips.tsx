import React from "react";
import Container from "../shared/Container";
import SectionHeading from "../shared/SectionHeading";
import TripCard from "../trips/TripCard";
import { Trip } from "@/types";

interface DestinationTripsProps {
  trips: Trip[];
  destinationName: string;
}

export default function DestinationTrips({
  trips,
  destinationName,
}: DestinationTripsProps) {
  if (!trips || trips.length === 0) return null;

  return (
    <section className="py-16 bg-brand-sand-light/35">
      <Container>
        <SectionHeading
          title={`Featured Adventures in ${destinationName}`}
          subtitle="Curated Itineraries"
          description="Handpicked experiences crafted to offer absolute comfort, expert guidance, and deep local immersion."
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </Container>
    </section>
  );
}
