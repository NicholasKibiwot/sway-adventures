import React from "react";
import Link from "next/link";
import Container from "../shared/Container";
import TripCard from "../trips/TripCard";
import { Trip } from "@/types";
import { formatCurrency } from "@/lib/currency";
import { getImageUrl, BUCKETS } from "@/lib/storage";

interface FeaturedTripsProps {
  trips: Trip[];
}

// 🖼️ REPLACE: Swap these URLs with your own images
const DEFAULT_TOURS = [
  {
    id: "default-1",
    title: "Maasai Mara Safari",
    summary:
      "Witness the Great Migration and the Big Five in Kenya's most iconic wildlife reserve. Luxury tented camps included.",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=600", // 🖼️ REPLACE: Mara safari tour image
    duration: "4 Days",
    rating: 4.9,
    price: "KES 45,000",
    slug: "maasai-mara-safari",
    type: "Wildlife",
    featured: true,
  },
  {
    id: "default-2",
    title: "Diani Beach Escape",
    summary:
      "Relax on pristine white sands, snorkel coral reefs, and enjoy beachfront luxury on Kenya's stunning south coast.",
    image:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&q=80&w=600", // 🖼️ REPLACE: Diani beach tour image
    duration: "3 Days",
    rating: 4.8,
    price: "KES 35,000",
    slug: "diani-beach-escape",
    type: "Coast",
    featured: false,
  },
  {
    id: "default-3",
    title: "Mount Kenya Trek",
    summary:
      "Summit Africa's second-highest peak through alpine meadows and glacial valleys. An unforgettable highland adventure.",
    image:
      "https://images.unsplash.com/photo-1611348586804-61bf6c080437?auto=format&fit=crop&q=80&w=600", // 🖼️ REPLACE: Mt Kenya trek tour image
    duration: "5 Days",
    rating: 4.7,
    price: "KES 55,000",
    slug: "mount-kenya-trek",
    type: "Mountains",
    featured: false,
  },
  {
    id: "default-4",
    title: "Lamu Cultural Tour",
    summary:
      "Explore a UNESCO World Heritage Site — ancient Swahili architecture, dhow sailing, and island charm on Kenya's north coast.",
    image:
      "https://images.unsplash.com/photo-1596005554384-d293674c91d7?auto=format&fit=crop&q=80&w=600", // 🖼️ REPLACE: Lamu cultural tour image
    duration: "3 Days",
    rating: 4.6,
    price: "KES 32,000",
    slug: "lamu-cultural-tour",
    type: "Cultural",
    featured: false,
  },
  {
    id: "default-5",
    title: "Amboseli Elephant Safari",
    summary:
      "Iconic views of Mount Kilimanjaro and herds of majestic elephants. Perfect for photography and unforgettable game drives.",
    image:
      "https://images.unsplash.com/photo-1535941339077-2dd1c7963fc8?auto=format&fit=crop&q=80&w=600", // 🖼️ REPLACE: Amboseli safari tour image
    duration: "3 Days",
    rating: 4.8,
    price: "KES 38,000",
    slug: "amboseli-elephant-safari",
    type: "Wildlife",
    featured: true,
  },
  {
    id: "default-6",
    title: "Lake Nakuru Flamingo Tour",
    summary:
      "See millions of flamingos paint the lake pink, alongside rhinos and leopards in this stunning Rift Valley national park.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=600", // 🖼️ REPLACE: Lake Nakuru tour image
    duration: "2 Days",
    rating: 4.5,
    price: "KES 25,000",
    slug: "lake-nakuru-flamingo-tour",
    type: "Wildlife",
    featured: false,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= Math.round(rating) ? "text-brand-gold" : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 font-medium ml-1">{rating}</span>
    </div>
  );
}

function DefaultTourCard({
  tour,
  isFeatured,
}: {
  tour: (typeof DEFAULT_TOURS)[0];
  isFeatured: boolean;
}) {
  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1 ${
        isFeatured
          ? "border-2 border-brand-teal ring-1 ring-brand-teal/10"
          : "border border-gray-100"
      }`}
    >
      {/* Image */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-gray-100">
        <img
          src={tour.image}
          alt={tour.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-brand-teal-dark text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            {tour.type}
          </span>
        </div>
        {isFeatured && (
          <div className="absolute top-3 right-3">
            <span className="bg-brand-orange text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Popular
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        <h3 className="font-display text-base sm:text-lg font-bold text-brand-teal-dark mb-2 leading-snug group-hover:text-brand-orange transition-colors">
          <Link href={`/trips/${tour.slug}`}>{tour.title}</Link>
        </h3>
        <p className="text-gray-500 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4 flex-grow">
          {tour.summary}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {tour.duration}
          </span>
          <StarRating rating={tour.rating} />
        </div>

        {/* Price */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-medium">
              Starting from
            </span>
            <span className="text-base font-bold text-brand-teal-dark">
              {tour.price}
            </span>
          </div>
          <Link
            href={`/trips/${tour.slug}`}
            className="text-xs font-semibold text-brand-orange hover:text-brand-orange-dark uppercase tracking-wider flex items-center gap-1 group/btn"
          >
            Explore
            <svg
              className="h-3.5 w-3.5 transform transition-transform group-hover/btn:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedTrips({ trips }: FeaturedTripsProps) {
  const hasRealTrips = trips && trips.length > 0;

  return (
    <section className="py-20 sm:py-28 bg-brand-sand-light/40 relative">
      {/* Subtle decorative background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%231A4340' fill-opacity='1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40zm0-40h2l-2 2V0zm0 4l4-4h2l-6 6V4zm0 4l8-8h2L40 10V8zm0 4L52 0h2L40 14v-2zm0 4L56 0h2L40 18v-2zm0 4L60 0h2L40 22v-2zm0 4L64 0h2L40 26v-2zm0 4L68 0h2L40 30v-2zm0 4L72 0h2L40 34v-2zm0 4L76 0h2L40 38v-2zm0 4L80 0v2L42 40h-2z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-14 sm:mb-20">
          <span className="font-cursive text-brand-orange text-xl sm:text-2xl block mb-2">
            Wonderful place for You
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-teal-dark tracking-tight mb-4">
            Most Popular Tours
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Our most loved Kenyan adventures — handpicked itineraries with
            everything arranged for a stress-free experience.
          </p>
        </div>

        {/* Tours Grid */}
        {hasRealTrips ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEFAULT_TOURS.map((tour) => (
              <DefaultTourCard
                key={tour.id}
                tour={tour}
                isFeatured={tour.featured}
              />
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-12 sm:mt-16">
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-light text-white px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider shadow-sm hover:shadow-md transition-all duration-300 group"
          >
            View All Trips
            <svg
              className="h-4 w-4 transform transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}
