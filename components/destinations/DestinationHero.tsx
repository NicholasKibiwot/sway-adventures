import React from "react";
import Container from "../shared/Container";
import Badge from "../shared/Badge";

interface DestinationHeroProps {
  name: string;
  region: string;
  heroImage: string;
  bestMonths: string[];
}

export default function DestinationHero({
  name,
  region,
  heroImage,
  bestMonths,
}: DestinationHeroProps) {
  return (
    <div className="relative h-[65vh] sm:h-[80vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 hover:scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-dark via-brand-teal-dark/50 to-transparent" />

      {/* Content */}
      <Container className="relative z-10 text-center text-white mt-12">
        <Badge variant="warning" className="mb-4">
          📍 {region}, Kenya
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-semibold text-brand-sand-light tracking-tight leading-none mb-6">
          {name}
        </h1>
        <p className="text-brand-sand-dark max-w-xl mx-auto text-sm sm:text-base font-medium">
          Best time to visit:{" "}
          <span className="text-white font-semibold">
            {bestMonths.join(", ")}
          </span>
        </p>
      </Container>
    </div>
  );
}
