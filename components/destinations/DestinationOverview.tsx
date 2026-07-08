import React from "react";
import Container from "../shared/Container";
import Badge from "../shared/Badge";

interface DestinationOverviewProps {
  summary: string;
  region: string;
  bestMonths: string[];
  tripTypes: string[];
}

export default function DestinationOverview({
  summary,
  region,
  bestMonths,
  tripTypes,
}: DestinationOverviewProps) {
  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <span className="text-brand-orange font-semibold tracking-widest text-xs uppercase block mb-2">
              Discover the Area
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-brand-teal-dark mb-4">
              Overview & Experience
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              {summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {tripTypes.map((type) => (
                <Badge key={type} variant="secondary">
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div className="bg-brand-sand-light rounded-2xl p-6 border border-brand-sand-dark/30">
            <h3 className="font-display text-lg text-brand-teal-dark font-semibold mb-4 pb-2 border-b border-brand-sand-dark/20">
              Quick Facts
            </h3>
            <ul className="space-y-4">
              <li className="flex justify-between items-center text-xs sm:text-sm">
                <span className="text-gray-500 font-medium">Country</span>
                <span className="text-gray-800 font-semibold">Kenya 🇰🇪</span>
              </li>
              <li className="flex justify-between items-center text-xs sm:text-sm">
                <span className="text-gray-500 font-medium">Region</span>
                <span className="text-gray-800 font-semibold">{region}</span>
              </li>
              <li className="flex justify-between items-start text-xs sm:text-sm">
                <span className="text-gray-500 font-medium pt-1">Ideal Months</span>
                <span className="text-gray-800 font-semibold text-right max-w-[150px]">
                  {bestMonths.slice(0, 3).join(", ")}...
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
