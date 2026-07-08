import React from "react";
import Container from "../shared/Container";
import SectionHeading from "../shared/SectionHeading";

interface TestimonialData {
  id: string;
  name: string;
  location?: string | null;
  rating: number;
  message: string;
  tripName?: string | null;
  avatar?: string | null;
}

interface TestimonialGridProps {
  testimonials: TestimonialData[];
}

export default function TestimonialGrid({ testimonials }: TestimonialGridProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-20 bg-brand-sand-light/30">
      <Container>
        <SectionHeading
          title="What Travelers Say"
          subtitle="Reviews & Stories"
          description="Real feedback from real travelers who explored Kenya with SWAY Adventures."
          className="mb-14"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-150/45 hover:shadow-md transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="h-4 w-4 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Message */}
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed italic mb-6 min-h-[60px]">
                &ldquo;{t.message}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {t.avatar ? (
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-10 w-10 rounded-full object-cover border-2 border-brand-sand"
                  />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal text-sm font-bold">
                    {t.name.charAt(0)}
                  </div>
                )}
                <div>
                  <span className="text-xs font-semibold text-brand-teal-dark block">
                    {t.name}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    {t.location || "Kenya"}{t.tripName ? ` · ${t.tripName}` : ""}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
