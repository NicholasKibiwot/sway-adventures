import React from "react";
import Container from "../shared/Container";
import SectionHeading from "../shared/SectionHeading";
import Badge from "../shared/Badge";

interface PartnerStayData {
  id: string;
  name: string;
  slug: string;
  type: string;
  starRating: number;
  description: string;
  amenities: string[];
  destination?: { name: string };
  images?: { id: string; url: string; alt: string }[];
}

interface PartnerStayPreviewProps {
  stays: PartnerStayData[];
}

export default function PartnerStayPreview({ stays }: PartnerStayPreviewProps) {
  if (!stays || stays.length === 0) return null;

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <Container>
        <SectionHeading
          title="Where You Could Stay"
          subtitle="Partner Lodges & Hotels"
          description="Our trusted accommodation partners offer premium stays across Kenya, carefully vetted for quality, comfort, and local hospitality."
          className="mb-14"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stays.map((stay) => {
            const heroImg = stay.images?.[0]?.url || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=500";
            return (
              <div
                key={stay.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-150/45 hover:shadow-md transition-all duration-300"
              >
                <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                  <img
                    src={heroImg}
                    alt={stay.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="outline">{stay.type}</Badge>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="font-display text-base font-bold text-brand-teal-dark">
                      {stay.name}
                    </h3>
                    <div className="flex gap-0.5">
                      {Array.from({ length: stay.starRating }).map((_, i) => (
                        <svg key={i} className="h-3 w-3 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  {stay.destination && (
                    <span className="text-[10px] text-brand-orange font-semibold uppercase tracking-wider block mb-2">
                      📍 {stay.destination.name}
                    </span>
                  )}
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3">
                    {stay.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stay.amenities.slice(0, 3).map((a) => (
                      <span
                        key={a}
                        className="text-[10px] bg-brand-sand/40 border border-brand-sand-dark/15 text-brand-teal-dark px-2 py-0.5 rounded-full font-medium"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
