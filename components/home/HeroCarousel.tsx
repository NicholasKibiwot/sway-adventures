"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getImageUrl, BUCKETS } from "@/lib/storage";

// ─────────────────────────────────────────────
// Types for slides (matches HeroSlide Prisma model)
// ─────────────────────────────────────────────
interface SlideData {
  id: string;
  title: string;
  subtitle?: string | null;
  location: string;
  region?: string | null;
  description?: string | null;
  imagePath: string;
  cardImage?: string | null;
  ctaLabel: string;
  ctaLink: string;
}

// ─────────────────────────────────────────────
// Fallback slides — shown when no DB slides exist yet
// 🖼️ REPLACE: These use Unsplash placeholders until you
//    seed HeroSlide rows with real Supabase Storage paths
// ─────────────────────────────────────────────
const FALLBACK_SLIDES: SlideData[] = [
  {
    id: "fallback-1",
    title: "DIANI",
    location: "Diani Beach",
    region: "South Coast",
    description:
      "Crystal-clear turquoise waters, white sandy beaches, and swaying palm trees. Diani Beach is Kenya's premier coastal paradise, offering world-class snorkeling, kite surfing, and beachside luxury.",
    imagePath:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&q=80&w=1920",
    cardImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
    ctaLabel: "Explore",
    ctaLink: "/destinations/diani-beach",
  },
  {
    id: "fallback-2",
    title: "MAASAI MARA",
    location: "Maasai Mara",
    region: "Rift Valley",
    description:
      "Home to the Big Five and the Great Migration. Witness millions of wildebeest crossing the Mara River, stay in luxury tented camps, and experience the raw beauty of the African savannah.",
    imagePath:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=1920",
    cardImage:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=400",
    ctaLabel: "Explore",
    ctaLink: "/destinations/maasai-mara",
  },
  {
    id: "fallback-3",
    title: "MOUNT KENYA",
    location: "Mount Kenya",
    region: "Central Highlands",
    description:
      "Africa's second-highest peak beckons trekkers with glacial valleys, alpine meadows, and breathtaking summit views. An unforgettable highland adventure for the bold and curious.",
    imagePath:
      "https://images.unsplash.com/photo-1611348586804-61bf6c080437?auto=format&fit=crop&q=80&w=1920",
    cardImage:
      "https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&q=80&w=400",
    ctaLabel: "Explore",
    ctaLink: "/destinations/mount-kenya",
  },
  {
    id: "fallback-4",
    title: "LAMU",
    location: "Lamu Island",
    region: "North Coast",
    description:
      "A UNESCO World Heritage Site where Swahili culture meets ancient architecture. Wander narrow lanes, sail on traditional dhows, and discover Kenya's most enchanting island town.",
    imagePath:
      "https://images.unsplash.com/photo-1596005554384-d293674c91d7?auto=format&fit=crop&q=80&w=1920",
    cardImage:
      "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&q=80&w=400",
    ctaLabel: "Explore",
    ctaLink: "/destinations/lamu",
  },
  {
    id: "fallback-5",
    title: "AMBOSELI",
    location: "Amboseli",
    region: "Southern Kenya",
    description:
      "Iconic views of Mount Kilimanjaro rising above vast plains dotted with elephants. Amboseli is one of Africa's most spectacular settings for wildlife photography and unforgettable safari drives.",
    imagePath:
      "https://images.unsplash.com/photo-1535941339077-2dd1c7963fc8?auto=format&fit=crop&q=80&w=1920",
    cardImage:
      "https://images.unsplash.com/photo-1612094438589-060d2fce0481?auto=format&fit=crop&q=80&w=400",
    ctaLabel: "Explore",
    ctaLink: "/destinations/amboseli",
  },
];

interface HeroCarouselProps {
  slides?: SlideData[];
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const SLIDES = slides && slides.length > 0 ? slides : FALLBACK_SLIDES;

  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning || index === current) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 800);
    },
    [isTransitioning, current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length);
  }, [current, goTo, SLIDES.length]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length);
  }, [current, goTo, SLIDES.length]);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [autoplay, next]);

  const slide = SLIDES[current];

  // Get next 2 slides for preview cards
  const previewCards = [
    SLIDES[(current + 1) % SLIDES.length],
    SLIDES[(current + 2) % SLIDES.length],
  ];

  // Resolve image URLs via the smart resolver
  const heroImageUrl = getImageUrl(slide.imagePath, BUCKETS.HERO_SLIDES);

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      {/* ── Background Images ── */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === current ? "opacity-100 z-[1]" : "opacity-0 z-0"
          }`}
        >
          <div
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${
              i === current ? "animate-kenburns" : ""
            }`}
            style={{
              backgroundImage: `url('${getImageUrl(s.imagePath, BUCKETS.HERO_SLIDES)}')`,
            }}
          />
        </div>
      ))}

      {/* ── Gradient Overlays ── */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-brand-teal-dark/80 via-brand-teal-dark/40 to-transparent" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-brand-teal-dark/70 via-transparent to-brand-teal-dark/30" />

      {/* ── Teal Border Frame ── */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-3 bg-brand-teal" />
        <div className="absolute bottom-0 left-0 right-0 h-3 bg-brand-teal" />
        <div className="absolute top-0 left-0 bottom-0 w-3 bg-brand-teal" />
        <div className="absolute top-0 right-0 bottom-0 w-3 bg-brand-teal" />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-[3] h-full flex flex-col justify-end lg:justify-center px-6 sm:px-10 lg:px-16 pb-28 sm:pb-32 lg:pb-0">
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-end lg:items-center justify-between gap-8">
          {/* Left: Text Content */}
          <div className="w-full lg:w-1/2 lg:pr-8">
            {/* Slide Counter */}
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/30 text-white text-xs font-medium">
                {current + 1}
              </span>
              <div className="h-px w-8 bg-white/30" />
            </div>

            {/* Destination Name */}
            <h1
              key={`name-${current}`}
              className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold text-white tracking-tight leading-none mb-5 animate-fade-in"
            >
              {slide.title}
            </h1>

            {/* Description */}
            <p
              key={`desc-${current}`}
              className="text-white/70 text-sm sm:text-base max-w-lg leading-relaxed mb-8 animate-fade-in delay-200"
              style={{ animationFillMode: "both" }}
            >
              {slide.description}
            </p>

            {/* CTA Button */}
            <Link
              href={slide.ctaLink}
              className="inline-flex items-center gap-3 bg-brand-teal hover:bg-brand-teal-light text-white px-8 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 group animate-fade-in delay-300"
              style={{ animationFillMode: "both" }}
            >
              {slide.ctaLabel}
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

          {/* Right: Preview Cards (Desktop) */}
          <div className="hidden lg:flex items-end gap-5 lg:w-1/2 justify-end">
            {previewCards.map((card, i) => (
              <button
                key={card.id}
                onClick={() => goTo(SLIDES.indexOf(card))}
                className={`relative group/card rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 flex-shrink-0 cursor-pointer border-2 border-white/20 hover:border-white/50 animate-slide-in-right ${
                  i === 0
                    ? "w-56 h-72"
                    : "w-48 h-64"
                }`}
                style={{
                  animationDelay: `${(i + 1) * 200}ms`,
                  animationFillMode: "both",
                }}
              >
                <img
                  src={getImageUrl(card.cardImage || card.imagePath, BUCKETS.HERO_SLIDES)}
                  alt={card.location}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Bookmark */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                </div>

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-brand-gold text-[10px] font-semibold uppercase tracking-widest block mb-0.5">
                    {card.region}
                  </span>
                  <h3 className="text-white font-display text-base font-bold leading-tight">
                    {card.location}
                  </h3>
                </div>

                {/* Dots indicator */}
                <div className="absolute top-3 left-0 right-0 flex justify-center gap-1">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className={`w-1.5 h-1.5 rounded-full ${
                        d === 0 ? "bg-white" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Navigation ── */}
      <div className="absolute bottom-6 left-0 right-0 z-[4] px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Slide Counter */}
          <div className="text-white/50 text-xs font-medium tracking-wider">
            <span className="text-white text-sm font-bold">
              {String(current + 1).padStart(2, "0")}
            </span>
            <span className="mx-1.5">/</span>
            <span>{String(SLIDES.length).padStart(2, "0")}</span>
          </div>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 h-2.5 bg-brand-orange"
                    : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
              aria-label="Previous slide"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
              aria-label="Next slide"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Preview Cards (horizontal scroll) ── */}
      <div className="absolute bottom-24 left-0 right-0 z-[4] lg:hidden">
        <div className="flex gap-3 px-6 overflow-x-auto scrollbar-hide">
          {SLIDES.filter((_, i) => i !== current).map((card) => (
            <button
              key={card.id}
              onClick={() => goTo(SLIDES.indexOf(card))}
              className="relative flex-shrink-0 w-32 h-40 rounded-xl overflow-hidden border border-white/20 shadow-lg"
            >
              <img
                src={getImageUrl(card.cardImage || card.imagePath, BUCKETS.HERO_SLIDES)}
                alt={card.location}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-white text-[10px] font-semibold block leading-tight">
                  {card.location}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
