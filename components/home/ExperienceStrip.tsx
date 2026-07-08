import React from "react";
import Link from "next/link";
import Container from "../shared/Container";
import SectionHeading from "../shared/SectionHeading";

const experiences = [
  {
    name: "Coast",
    icon: "🏖️",
    description: "Sun-kissed beaches and coral reefs",
    color: "from-cyan-400/20 to-blue-500/10",
    border: "border-cyan-200",
  },
  {
    name: "Mountains",
    icon: "🏔️",
    description: "Epic summit climbs and highland treks",
    color: "from-emerald-400/20 to-green-500/10",
    border: "border-emerald-200",
  },
  {
    name: "Wildlife",
    icon: "🦁",
    description: "Big Five safaris and the Great Migration",
    color: "from-amber-400/20 to-yellow-500/10",
    border: "border-amber-200",
  },
  {
    name: "City Escapes",
    icon: "🌆",
    description: "Nairobi culture, food, and nightlife",
    color: "from-violet-400/20 to-purple-500/10",
    border: "border-violet-200",
  },
  {
    name: "Wellness Retreats",
    icon: "🧘",
    description: "Spa resorts, hot springs, and healing",
    color: "from-rose-400/20 to-pink-500/10",
    border: "border-rose-200",
  },
  {
    name: "Group Adventures",
    icon: "🎒",
    description: "Shared trips, team bonding, and fun",
    color: "from-orange-400/20 to-red-500/10",
    border: "border-orange-200",
  },
];

export default function ExperienceStrip() {
  return (
    <section className="py-20 bg-brand-sand-light/30">
      <Container>
        <SectionHeading
          title="Discover by Experience"
          subtitle="What Moves You"
          description="Whether you seek adventure, serenity, or shared memories — Kenya has a trip made for you."
          className="mb-14"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {experiences.map((exp) => (
            <Link
              key={exp.name}
              href={`/trips?tripType=${encodeURIComponent(exp.name)}`}
              className={`group bg-gradient-to-br ${exp.color} rounded-2xl p-5 text-center border ${exp.border} hover:shadow-md transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className="text-3xl mb-3">{exp.icon}</div>
              <h3 className="font-display text-sm font-bold text-brand-teal-dark mb-1">
                {exp.name}
              </h3>
              <p className="text-[10px] text-gray-500 leading-relaxed hidden sm:block">
                {exp.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
