import React from "react";
import Container from "../shared/Container";
import SectionHeading from "../shared/SectionHeading";
import TripCard from "../trips/TripCard";
import { Trip } from "@/types";

interface FeaturedTripsProps {
  trips: Trip[];
}

export default function FeaturedTrips({ trips }: FeaturedTripsProps) {
  if (!trips || trips.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <Container>
        <SectionHeading
          title="Featured Kenya Trips"
          subtitle="Handpicked Journeys"
          description="Our most popular curated itineraries, with everything arranged — transport, meals, park fees, and expert guides."
          className="mb-14"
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
