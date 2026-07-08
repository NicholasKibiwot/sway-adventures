"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface DestinationOption {
  id: string;
  name: string;
  slug: string;
}

interface TripFiltersProps {
  destinations: DestinationOption[];
}

export default function TripFilters({ destinations }: TripFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initial state from URL search parameters
  const [destination, setDestination] = useState(searchParams.get("destination") || "all");
  const [tripType, setTripType] = useState(searchParams.get("tripType") || "all");
  const [duration, setDuration] = useState(searchParams.get("duration") || "all");
  const [budget, setBudget] = useState(searchParams.get("budget") || "all");
  const [travelMonth, setTravelMonth] = useState(searchParams.get("travelMonth") || "all");
  const [groupSize, setGroupSize] = useState(searchParams.get("groupSize") || "all");
  const [includesStay, setIncludesStay] = useState(searchParams.get("includesStay") || "all");
  const [query, setQuery] = useState(searchParams.get("query") || "");

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (destination !== "all") params.set("destination", destination);
    if (tripType !== "all") params.set("tripType", tripType);
    if (duration !== "all") params.set("duration", duration);
    if (budget !== "all") params.set("budget", budget);
    if (travelMonth !== "all") params.set("travelMonth", travelMonth);
    if (groupSize !== "all") params.set("groupSize", groupSize);
    if (includesStay !== "all") params.set("includesStay", includesStay);
    if (query.trim()) params.set("query", query.trim());

    router.push(`/trips?${params.toString()}`);
  };

  const handleReset = () => {
    setDestination("all");
    setTripType("all");
    setDuration("all");
    setBudget("all");
    setTravelMonth("all");
    setGroupSize("all");
    setIncludesStay("all");
    setQuery("");
    router.push("/trips");
  };

  const tripTypes = [
    "Coast",
    "Mountains",
    "Wildlife",
    "City Escapes",
    "Wellness Retreats",
    "Group Adventures",
  ];

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <form
      onSubmit={handleApply}
      className="bg-white rounded-2xl p-6 border border-gray-150/45 shadow-sm space-y-6 animate-in fade-in duration-300"
    >
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <h3 className="font-display text-lg font-bold text-brand-teal-dark">
          Filter Adventures
        </h3>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs text-gray-400 hover:text-brand-orange transition-colors font-semibold uppercase tracking-wider"
        >
          Reset All
        </button>
      </div>

      {/* Keywords */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Search Keywords
        </label>
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search packages..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white"
          />
        </div>
      </div>

      {/* Destination select */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Destination
        </label>
        <select
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white text-gray-700 font-medium"
        >
          <option value="all">All Kenya Locations</option>
          {destinations.map((dest) => (
            <option key={dest.id} value={dest.slug}>
              {dest.name}
            </option>
          ))}
        </select>
      </div>

      {/* Trip Type select */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Trip Type
        </label>
        <select
          value={tripType}
          onChange={(e) => setTripType(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white text-gray-700 font-medium"
        >
          <option value="all">All Categories</option>
          {tripTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Duration filter */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Duration
        </label>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white text-gray-700 font-medium"
        >
          <option value="all">Any Duration</option>
          <option value="1-3">Short (1 - 3 Days)</option>
          <option value="4-7">Medium (4 - 7 Days)</option>
          <option value="8+">Long (8+ Days)</option>
        </select>
      </div>

      {/* Budget filter */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Max Budget (KES)
        </label>
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white text-gray-700 font-medium"
        >
          <option value="all">Any Budget</option>
          <option value="30000">Ksh 30,000 or less</option>
          <option value="50000">Ksh 50,000 or less</option>
          <option value="75000">Ksh 75,000 or less</option>
          <option value="100000">Ksh 100,000 or less</option>
        </select>
      </div>

      {/* Month of Travel */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Month of Travel
        </label>
        <select
          value={travelMonth}
          onChange={(e) => setTravelMonth(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white text-gray-700 font-medium"
        >
          <option value="all">Any Month</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Group Size */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Group Size
        </label>
        <select
          value={groupSize}
          onChange={(e) => setGroupSize(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white text-gray-700 font-medium"
        >
          <option value="all">Any Group Size</option>
          <option value="2">2 guests</option>
          <option value="5">5 guests</option>
          <option value="10">10 guests</option>
          <option value="15">15+ guests</option>
        </select>
      </div>

      {/* Includes Stay */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Lodging Included
        </label>
        <select
          value={includesStay}
          onChange={(e) => setIncludesStay(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white text-gray-700 font-medium"
        >
          <option value="all">Any Option</option>
          <option value="true">Lodging Fully Included</option>
          <option value="optional">Lodging Optional Add-on</option>
          <option value="false">No Lodging (Trip Only)</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white font-medium py-3 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm transition-all"
      >
        Apply Filters
      </button>
    </form>
  );
}
