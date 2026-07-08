import React from "react";
import Container from "../shared/Container";

interface BestTimeSectionProps {
  bestMonths: string[];
  destinationName: string;
}

export default function BestTimeSection({
  bestMonths,
  destinationName,
}: BestTimeSectionProps) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <section className="py-16 bg-white border-t border-b border-gray-150/60">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-brand-orange font-semibold tracking-widest text-xs uppercase block mb-2">
            Weather & Seasons
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-brand-teal-dark mb-6">
            Best Time to Visit {destinationName}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-10">
            Kenya's weather varies from coastal warmth to cooler highlands. For {destinationName}, the ideal months to book your journey are highlighted below.
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {months.map((month) => {
              const isBest = bestMonths.some(
                (bm) => bm.toLowerCase() === month.toLowerCase()
              );
              return (
                <div
                  key={month}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    isBest
                      ? "bg-brand-orange/10 border-brand-orange text-brand-orange-dark font-semibold shadow-sm"
                      : "bg-gray-50 border-gray-100 text-gray-400"
                  }`}
                >
                  <div className="text-sm">{month.slice(0, 3)}</div>
                  {isBest && (
                    <div className="text-[10px] uppercase tracking-wider mt-1 text-brand-orange">
                      Peak
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
