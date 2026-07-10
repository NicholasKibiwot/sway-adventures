"use client";

import React, { useState } from "react";
import { TripImage } from "@/types";
import { getImageUrl, BUCKETS } from "@/lib/storage";

interface TripGalleryProps {
  images: TripImage[];
}

export default function TripGallery({ images }: TripGalleryProps) {
  const activeImages = images && images.length > 0 ? images : [{ id: "def", url: "", alt: "Sway adventure default", sortOrder: 0 }];
  const [activeUrl, setActiveUrl] = useState(getImageUrl(activeImages[0].url, BUCKETS.TRIPS));

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative h-[450px] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
        <img
          src={activeUrl}
          alt="Adventure detail view"
          className="h-full w-full object-cover transition-all duration-300"
        />
      </div>

      {/* Thumbnails */}
      {activeImages.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
          {activeImages.map((img) => (
            <button
              key={img.id}
              onClick={() => setActiveUrl(getImageUrl(img.url, BUCKETS.TRIPS))}
              className={`relative h-20 w-28 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                activeUrl === img.url ? "border-brand-orange scale-95" : "border-transparent"
              }`}
            >
              <img
                src={getImageUrl(img.url, BUCKETS.TRIPS)}
                alt={img.alt || "Thumbnail"}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
