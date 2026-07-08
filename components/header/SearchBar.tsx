"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/trips?query=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-brand-teal-dark/65 backdrop-blur-md flex items-start justify-center pt-24 px-4">
      {/* Backdrop Close Click */}
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold text-brand-teal-dark">
            Search adventures in Kenya...
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-grow">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="E.g., Maasai Mara, Diani, Wildlife, beach..."
              className="w-full bg-gray-50 border border-gray-200 rounded-full px-5 py-3.5 pl-12 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white transition-all text-sm"
              autoFocus
            />
            <svg
              className="absolute left-4 top-4 h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <button
            type="submit"
            className="bg-brand-teal hover:bg-brand-teal-dark text-white font-medium px-6 rounded-full transition-colors text-sm shadow-sm"
          >
            Search
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-gray-150/70">
          <span className="text-xs text-gray-400 block mb-2 font-medium tracking-wider uppercase">
            Popular Destinations
          </span>
          <div className="flex flex-wrap gap-2">
            {["Maasai Mara", "Diani Beach", "Naivasha", "Watamu", "Nanyuki"].map((dest) => (
              <button
                key={dest}
                type="button"
                onClick={() => {
                  router.push(`/trips?destination=${encodeURIComponent(dest)}`);
                  onClose();
                }}
                className="text-xs bg-brand-sand/40 hover:bg-brand-sand text-brand-teal-dark font-medium px-3.5 py-1.5 rounded-full border border-brand-sand-dark/15 transition-all"
              >
                {dest}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
