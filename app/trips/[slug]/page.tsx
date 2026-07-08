import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatCurrency } from "@/lib/currency";
import Container from "@/components/shared/Container";
import Badge from "@/components/shared/Badge";
import TripGallery from "@/components/trips/TripGallery";
import TripSummaryCard from "@/components/trips/TripSummaryCard";
import InclusionsList from "@/components/trips/InclusionsList";
import ItineraryTimeline from "@/components/trips/ItineraryTimeline";
import StayOptions from "@/components/trips/StayOptions";

export const revalidate = 0;

interface TripDetailPageProps {
  params: { slug: string };
}

export default async function TripDetailPage({ params }: TripDetailPageProps) {
  const trip = await db.trip.findUnique({
    where: { slug: params.slug },
    include: {
      destination: true,
      images: { orderBy: { sortOrder: "asc" } },
      itineraries: { orderBy: { dayNumber: "asc" } },
      inclusions: true,
      dates: {
        orderBy: { startDate: "asc" },
      },
      stayOptions: {
        include: {
          partnerStay: {
            include: { images: { orderBy: { sortOrder: "asc" } } },
          },
        },
      },
    },
  });

  if (!trip) notFound();

  const upcomingDates = trip.dates.filter(
    (d) => new Date(d.startDate) >= new Date()
  );

  return (
    <div className="bg-brand-sand-light/10 min-h-screen pb-20">
      <Container className="py-10 mt-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-8">
          <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <span>/</span>
          <Link href="/trips" className="hover:text-brand-orange transition-colors">Trips</Link>
          <span>/</span>
          {trip.destination && (
            <>
              <Link href={`/destinations/${trip.destination.slug}`} className="hover:text-brand-orange transition-colors">
                {trip.destination.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-gray-600 font-medium">{trip.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left column: Gallery + Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Header */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="primary">{trip.tripType}</Badge>
                <Badge variant="secondary">{trip.difficulty}</Badge>
                {trip.isFeatured && <Badge variant="warning">⭐ Featured</Badge>}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-brand-teal-dark tracking-tight leading-tight mb-3">
                {trip.title}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {trip.summary}
              </p>
            </div>

            {/* Gallery */}
            <TripGallery images={trip.images} />

            {/* Summary quick-facts */}
            <TripSummaryCard trip={trip} />

            {/* Full description */}
            <div className="bg-white border border-gray-150/45 rounded-2xl p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold text-brand-teal-dark mb-4">
                About This Trip
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {trip.description}
              </p>
            </div>

            {/* Itinerary */}
            <div>
              <h2 className="font-display text-xl font-bold text-brand-teal-dark mb-6 flex items-center gap-2">
                <svg className="h-5 w-5 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Day-by-Day Itinerary
              </h2>
              <ItineraryTimeline itineraries={trip.itineraries} />
            </div>

            {/* Inclusions & Exclusions */}
            <InclusionsList inclusions={trip.inclusions} />

            {/* Partner Stay Options */}
            <StayOptions stayOptions={trip.stayOptions} currency={trip.currency} />
          </div>

          {/* Right Sidebar: Booking Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              {/* Price Card */}
              <div className="bg-white rounded-2xl border border-gray-150/45 p-6 shadow-sm">
                <div className="mb-5">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold block">
                    Starting from
                  </span>
                  <span className="text-3xl font-bold text-brand-teal-dark">
                    {formatCurrency(trip.basePrice, trip.currency)}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">/ person</span>
                </div>

                {/* Upcoming Dates */}
                {upcomingDates.length > 0 && (
                  <div className="mb-5">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                      Upcoming Departures
                    </h4>
                    <div className="space-y-2.5">
                      {upcomingDates.slice(0, 3).map((date) => (
                        <div
                          key={date.id}
                          className="flex items-center justify-between p-3 bg-brand-sand/20 border border-brand-sand-dark/10 rounded-xl"
                        >
                          <div>
                            <span className="text-xs font-semibold text-brand-teal-dark block">
                              {new Date(date.startDate).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })}{" "}
                              –{" "}
                              {new Date(date.endDate).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                            {date.priceOverride && (
                              <span className="text-[10px] text-brand-orange font-medium">
                                Special: {formatCurrency(date.priceOverride, trip.currency)}
                              </span>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            date.spotsLeft <= 3
                              ? "bg-rose-100 text-rose-600"
                              : "bg-emerald-50 text-emerald-600"
                          }`}>
                            {date.spotsLeft} spots
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Link
                  href={`/booking?tripId=${trip.id}`}
                  className="block w-full text-center bg-brand-orange hover:bg-brand-orange-dark text-white py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider shadow-sm hover:shadow transition-all duration-300"
                >
                  Book This Trip
                </Link>

                <Link
                  href="/contact"
                  className="block w-full text-center mt-3 border border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                >
                  Request Custom Quote
                </Link>
              </div>

              {/* Help Card */}
              <div className="bg-brand-teal-dark rounded-2xl p-6 text-white">
                <h4 className="font-display text-base font-bold mb-2">Need Help Planning?</h4>
                <p className="text-brand-sand-dark text-xs leading-relaxed mb-4">
                  Our travel experts are happy to customize this trip for your group, budget, or special dates.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span>📞</span>
                    <span className="font-medium">0708915683 / 0710243762</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>💬</span>
                    <span className="font-medium">WhatsApp: +254 708 915 683</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
