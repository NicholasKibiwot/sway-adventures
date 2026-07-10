import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import Container from "@/components/shared/Container";
import HeroCarousel from "@/components/home/HeroCarousel";
import DestinationCard from "@/components/home/DestinationCard";
import TourCategories from "@/components/home/TourCategories";
import FeaturedTrips from "@/components/home/FeaturedTrips";
import PartnerStayPreview from "@/components/home/PartnerStayPreview";
import TestimonialGrid from "@/components/home/TestimonialGrid";
import SectionHeading from "@/components/shared/SectionHeading";

export const revalidate = 0;

export default async function HomePage() {
  const [destinations, featuredTrips, partnerStays, testimonials, heroSlides] = await Promise.all([
    db.destination.findMany({
      include: { _count: { select: { trips: true } } },
      orderBy: { name: "asc" },
    }),
    db.trip.findMany({
      where: { isActive: true, isFeatured: true },
      include: {
        destination: true,
        images: true,
        dates: { orderBy: { startDate: "asc" } },
        stayOptions: { include: { partnerStay: true } },
      },
      take: 6,
    }),
    db.partnerStay.findMany({
      where: { isActive: true, isPartner: true },
      include: {
        destination: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
      take: 6,
    }),
    db.testimonial.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    db.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  return (
    <div className="min-h-screen">
      {/* ────────────────────── HERO CAROUSEL ────────────────────── */}
      <HeroCarousel slides={heroSlides} />

      {/* ────────────────── DESTINATION SCROLLER ────────────────── */}
      {destinations.length > 0 && (
        <section className="py-16 bg-white">
          <Container>
            <SectionHeading
              title="Popular in Kenya"
              subtitle="Destinations"
              description="Start your journey by picking a destination — from the legendary savannahs to the turquoise Indian Ocean coast."
              className="mb-10"
            />
          </Container>
          <div className="overflow-x-auto scrollbar-hide pl-4 sm:pl-8 lg:pl-[calc((100vw-1280px)/2+2rem)]">
            <div className="flex gap-6 pb-4 pr-8">
              {destinations.map((dest) => (
                <DestinationCard
                  key={dest.id}
                  name={dest.name}
                  slug={dest.slug}
                  heroImage={dest.heroImage}
                  region={dest.region}
                  tripCount={dest._count.trips}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ────────────────── TOUR CATEGORIES ────────────────── */}
      <TourCategories />

      {/* ────────────────── MOST POPULAR TOURS ────────────────── */}
      <FeaturedTrips trips={featuredTrips} />

      {/* ────────────────── WHY SWAY ────────────────── */}
      <section className="py-20 bg-brand-teal-dark text-white">
        <Container>
          <SectionHeading
            title="Why Travel with SWAY"
            subtitle="The SWAY Difference"
            description="We don't just book trips — we design unforgettable Kenyan experiences."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🗺️",
                title: "Expert Local Guides",
                desc: "Born and raised in Kenya. Our guides share stories, hidden gems, and deep cultural knowledge.",
              },
              {
                icon: "✅",
                title: "All-Inclusive Packages",
                desc: "Transport, meals, park fees, and accommodation — everything is arranged before you arrive.",
              },
              {
                icon: "💬",
                title: "Stress-Free Planning",
                desc: "WhatsApp us your dates and budget. We handle the rest. No spreadsheets, no guesswork.",
              },
              {
                icon: "⭐",
                title: "Trusted by 1000+",
                desc: "5-star reviews from happy travelers across Kenya, the UK, USA, and beyond.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-display text-base font-bold text-brand-gold mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ────────────────── PARTNER STAYS ────────────────── */}
      <PartnerStayPreview stays={partnerStays} />

      {/* ────────────────── TESTIMONIALS ────────────────── */}
      <TestimonialGrid testimonials={testimonials} />

      {/* ────────────────── CTA FOOTER ────────────────── */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=1400')",
          }}
        />
        <div className="absolute inset-0 bg-brand-teal-dark/80" />
        <Container className="relative z-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight mb-4">
            Ready to Explore Kenya?
          </h2>
          <p className="text-brand-sand-dark text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-8">
            Tell us your dream trip — we'll plan the perfect Kenyan adventure for your group, budget, and schedule.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300"
            >
              Plan My Trip
            </Link>
            <Link
              href="/contact"
              className="border border-white/30 text-white hover:bg-white/10 font-medium px-8 py-3.5 rounded-full text-sm uppercase tracking-wider transition-all duration-300"
            >
              Talk to Us
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
