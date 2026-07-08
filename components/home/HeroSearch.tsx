"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("all");
  const [travelMonth, setTravelMonth] = useState("all");
  const [tripType, setTripType] = useState("all");
  const [budget, setBudget] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination !== "all") params.set("destination", destination);
    if (travelMonth !== "all") params.set("travelMonth", travelMonth);
    if (tripType !== "all") params.set("tripType", tripType);
    if (budget !== "all") params.set("budget", budget);
    router.push(`/trips?${params.toString()}`);
  };

  const destinations = ["Maasai Mara", "Diani Beach", "Naivasha", "Mount Kenya", "Amboseli", "Watamu", "Nanyuki"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const types = ["Coast", "Mountains", "Wildlife", "City Escapes", "Wellness Retreats", "Group Adventures"];

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-xl border border-white/30 w-full max-w-4xl mx-auto"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
            Destination
          </label>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-teal"
          >
            <option value="all">Anywhere in Kenya</option>
            {destinations.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
            Travel Month
          </label>
          <select
            value={travelMonth}
            onChange={(e) => setTravelMonth(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-teal"
          >
            <option value="all">Any Month</option>
            {months.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
            Experience
          </label>
          <select
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-teal"
          >
            <option value="all">All Experiences</option>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
            Budget (KES)
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-teal"
          >
            <option value="all">Any Budget</option>
            <option value="30000">Under Ksh 30,000</option>
            <option value="50000">Under Ksh 50,000</option>
            <option value="75000">Under Ksh 75,000</option>
            <option value="100000">Under Ksh 100,000</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 w-full sm:w-auto sm:float-right bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-8 py-3 rounded-full text-xs uppercase tracking-widest shadow-sm hover:shadow transition-all duration-300"
      >
        Search Adventures
      </button>
      <div className="clear-both" />
    </form>
  );
}
