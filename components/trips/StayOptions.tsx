import React from "react";
import Badge from "../shared/Badge";

interface StayOption {
  id: string;
  isIncluded: boolean;
  isOptional: boolean;
  extraCost: number;
  partnerStay?: {
    id: string;
    name: string;
    type: string;
    starRating: number;
    description: string;
    amenities: string[];
    images?: { id: string; url: string; alt: string }[];
  };
}

interface StayOptionsProps {
  stayOptions: StayOption[];
  currency?: string;
}

export default function StayOptions({ stayOptions, currency = "KES" }: StayOptionsProps) {
  if (!stayOptions || stayOptions.length === 0) return null;

  const formatPrice = (amount: number) => {
    if (currency === "USD") return `$${amount.toLocaleString()}`;
    return `Ksh ${amount.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <h3 className="font-display text-xl font-bold text-brand-teal-dark flex items-center gap-2">
        <svg className="h-5 w-5 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        Where You Could Stay
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stayOptions.map((option) => {
          const stay = option.partnerStay;
          if (!stay) return null;

          const heroImg = stay.images?.[0]?.url || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400";

          return (
            <div
              key={option.id}
              className="bg-white rounded-2xl border border-gray-150/45 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                <img
                  src={heroImg}
                  alt={stay.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {option.isIncluded && <Badge variant="success">Included</Badge>}
                  {option.isOptional && !option.isIncluded && <Badge variant="warning">Optional</Badge>}
                </div>
                <div className="absolute top-3 right-3">
                  <Badge variant="outline">{stay.type}</Badge>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-display text-base font-semibold text-brand-teal-dark">
                    {stay.name}
                  </h4>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: stay.starRating }).map((_, i) => (
                      <svg key={i} className="h-3.5 w-3.5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3">
                  {stay.description}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {stay.amenities.slice(0, 3).map((amenity) => (
                    <span
                      key={amenity}
                      className="text-[10px] bg-brand-sand/40 border border-brand-sand-dark/15 text-brand-teal-dark px-2 py-0.5 rounded-full font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                  {stay.amenities.length > 3 && (
                    <span className="text-[10px] text-gray-400 px-1 py-0.5 font-medium">
                      +{stay.amenities.length - 3} more
                    </span>
                  )}
                </div>

                {/* Price indicator */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  {option.isIncluded ? (
                    <span className="text-xs font-semibold text-emerald-600">
                      ✓ Included in trip price
                    </span>
                  ) : (
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-medium">Extra cost</span>
                      <span className="text-sm font-bold text-brand-orange">{formatPrice(option.extraCost)}</span>
                      <span className="text-[10px] text-gray-400 ml-1">per person</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
