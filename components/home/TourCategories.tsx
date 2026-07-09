"use client";

import React from "react";
import Link from "next/link";

// 🖼️ REPLACE: Swap these URLs with your own images for each category
const CATEGORIES = [
  {
    name: "Wildlife Safaris",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=400", // 🖼️ REPLACE: Wildlife safari image
    href: "/trips?tripType=Wildlife",
    rotation: "-rotate-3",
  },
  {
    name: "Cultural Tours",
    image:
      "https://images.unsplash.com/photo-1504432842672-1a79f78e4084?auto=format&fit=crop&q=80&w=400", // 🖼️ REPLACE: Cultural tours image
    href: "/trips?tripType=City+Escapes",
    rotation: "rotate-2",
  },
  {
    name: "Beach Getaways",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400", // 🖼️ REPLACE: Beach getaway image
    href: "/trips?tripType=Coast",
    rotation: "-rotate-1",
  },
  {
    name: "Mountain Adventures",
    image:
      "https://images.unsplash.com/photo-1611348586804-61bf6c080437?auto=format&fit=crop&q=80&w=400", // 🖼️ REPLACE: Mountain adventure image
    href: "/trips?tripType=Mountains",
    rotation: "rotate-3",
  },
  {
    name: "Wellness Retreats",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400", // 🖼️ REPLACE: Wellness retreat image
    href: "/trips?tripType=Wellness+Retreats",
    rotation: "-rotate-2",
  },
  {
    name: "Group Adventures",
    image:
      "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&q=80&w=400", // 🖼️ REPLACE: Group adventure image
    href: "/trips?tripType=Group+Adventures",
    rotation: "rotate-1",
  },
];

export default function TourCategories() {
  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231A4340' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating decorative icons */}
      <div className="absolute top-12 left-[15%] text-4xl animate-float opacity-60 hidden lg:block">
        📸
      </div>
      <div
        className="absolute top-8 right-[20%] text-3xl animate-float opacity-50 hidden lg:block"
        style={{ animationDelay: "1.5s" }}
      >
        🧭
      </div>
      <div
        className="absolute bottom-16 left-[10%] text-3xl animate-float opacity-40 hidden lg:block"
        style={{ animationDelay: "2.5s" }}
      >
        ✈️
      </div>
      <div
        className="absolute bottom-20 right-[12%] text-4xl animate-float opacity-50 hidden lg:block"
        style={{ animationDelay: "0.8s" }}
      >
        🎒
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-14 sm:mb-20">
          <span className="font-cursive text-brand-orange text-xl sm:text-2xl block mb-2">
            Wonderful place for You
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-teal-dark tracking-tight">
            Tour Categories
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex flex-col items-center gap-4"
            >
              {/* Image Card */}
              <div
                className={`relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 transform ${cat.rotation} hover:rotate-0 hover:-translate-y-2`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-teal-dark/0 group-hover:bg-brand-teal-dark/20 transition-colors duration-300" />

                {/* White tape effect at top */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-5 bg-white/70 rounded-b-sm shadow-sm" />
              </div>

              {/* Category Name */}
              <h3 className="text-xs sm:text-sm font-semibold text-gray-700 text-center group-hover:text-brand-orange transition-colors duration-300 tracking-wide">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
