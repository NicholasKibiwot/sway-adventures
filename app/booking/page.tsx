"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Container from "@/components/shared/Container";
import Badge from "@/components/shared/Badge";
import { formatCurrency } from "@/lib/currency";

interface TripData {
  id: string;
  title: string;
  slug: string;
  durationDays: number;
  basePrice: number;
  currency: string;
  tripType: string;
  destination?: { name: string };
  dates?: {
    id: string;
    startDate: string;
    endDate: string;
    capacity: number;
    spotsLeft: number;
    priceOverride?: number | null;
  }[];
  stayOptions?: {
    id: string;
    isIncluded: boolean;
    isOptional: boolean;
    extraCost: number;
    partnerStay?: { id: string; name: string; type: string; starRating: number };
  }[];
}

export default function BookingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tripId = searchParams.get("tripId");

  const [trip, setTrip] = useState<TripData | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);

  // Form state
  const [selectedDateId, setSelectedDateId] = useState("");
  const [selectedStayId, setSelectedStayId] = useState<string | null>(null);
  const [guests, setGuests] = useState(1);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!tripId) {
      setLoading(false);
      return;
    }
    fetch(`/api/trips/${tripId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Trip not found");
        return res.json();
      })
      .then((data) => {
        setTrip(data.data);
        // Auto-select first upcoming date
        const upDates = (data.data.dates || []).filter(
          (d: any) => new Date(d.startDate) >= new Date()
        );
        if (upDates.length > 0) setSelectedDateId(upDates[0].id);
      })
      .catch(() => setTrip(null))
      .finally(() => setLoading(false));
  }, [tripId]);

  const selectedDate = trip?.dates?.find((d) => d.id === selectedDateId);
  const selectedStay = trip?.stayOptions?.find((so) => so.id === selectedStayId);

  const unitPrice = selectedDate?.priceOverride ?? trip?.basePrice ?? 0;
  const stayExtra = selectedStay ? selectedStay.extraCost : 0;
  const totalAmount = (unitPrice + stayExtra) * guests;
  const bookingType = selectedStayId ? "TRIP_AND_STAY" : "TRIP_ONLY";

  const handleSubmit = async () => {
    if (!trip || !selectedDateId || !fullName || !phone) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email: email || undefined,
          tripId: trip.id,
          tripDateId: selectedDateId,
          stayOptionId: selectedStayId,
          bookingType,
          guests,
          notes: notes || undefined,
          currency: trip.currency,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking failed");
      router.push(`/booking/checkout?bookingId=${data.data.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-brand-teal border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
        <h1 className="text-2xl font-display font-bold text-brand-teal-dark mb-4">
          Select a Trip First
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Browse our trips and click "Book This Trip" to start booking.
        </p>
        <a href="/trips" className="btn-primary text-sm">Browse Trips</a>
      </div>
    );
  }

  const upcomingDates = (trip.dates || []).filter(
    (d) => new Date(d.startDate) >= new Date()
  );
  const optionalStays = (trip.stayOptions || []).filter((so) => so.isOptional && !so.isIncluded);

  return (
    <div className="bg-brand-sand-light/20 min-h-screen py-16">
      <Container className="mt-8 max-w-4xl">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {["Select Date", "Accommodation", "Your Details"].map((label, i) => {
            const stepNum = i + 1;
            const isActive = step === stepNum;
            const isPast = step > stepNum;
            return (
              <div key={label} className="flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                  isActive ? "bg-brand-orange text-white" : isPast ? "bg-brand-teal text-white" : "bg-gray-200 text-gray-500"
                }`}>
                  {isPast ? "✓" : stepNum}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${isActive ? "text-brand-orange" : isPast ? "text-brand-teal" : "text-gray-400"}`}>
                  {label}
                </span>
                {i < 2 && <div className="w-8 h-px bg-gray-300 hidden sm:block" />}
              </div>
            );
          })}
        </div>

        {/* Trip title bar */}
        <div className="bg-white border border-gray-150/45 rounded-2xl p-5 mb-8 shadow-sm flex items-center justify-between">
          <div>
            <Badge variant="primary">{trip.tripType}</Badge>
            <h2 className="font-display text-lg font-bold text-brand-teal-dark mt-2">{trip.title}</h2>
            <span className="text-xs text-gray-400">{trip.destination?.name} · {trip.durationDays} Days</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest block">Total</span>
            <span className="text-xl font-bold text-brand-teal-dark">{formatCurrency(totalAmount, trip.currency)}</span>
            <span className="text-[10px] text-gray-400 block">{guests} guest{guests > 1 ? "s" : ""}</span>
          </div>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-6 text-rose-700 text-sm">
            {error}
          </div>
        )}

        {/* Step 1: Date Selection */}
        {step === 1 && (
          <div className="bg-white rounded-2xl border border-gray-150/45 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold text-brand-teal-dark mb-6">Pick Your Departure Date</h3>
            {upcomingDates.length === 0 ? (
              <p className="text-gray-400 text-sm">No upcoming dates available. Contact us for custom dates.</p>
            ) : (
              <div className="space-y-3">
                {upcomingDates.map((date) => (
                  <label
                    key={date.id}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedDateId === date.id
                        ? "border-brand-orange bg-brand-orange/5"
                        : "border-gray-150 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="tripDate"
                        checked={selectedDateId === date.id}
                        onChange={() => setSelectedDateId(date.id)}
                        className="accent-brand-orange"
                      />
                      <div>
                        <span className="text-sm font-semibold text-brand-teal-dark block">
                          {new Date(date.startDate).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                          {" – "}
                          {new Date(date.endDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                        </span>
                        {date.priceOverride && (
                          <span className="text-[10px] text-brand-orange font-medium">
                            Special price: {formatCurrency(date.priceOverride, trip.currency)}/person
                          </span>
                        )}
                      </div>
                    </div>
                    <Badge variant={date.spotsLeft <= 3 ? "primary" : "success"}>
                      {date.spotsLeft} spots left
                    </Badge>
                  </label>
                ))}
              </div>
            )}

            <div className="mt-6">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Number of Guests</label>
              <input
                type="number"
                min={1}
                max={selectedDate?.spotsLeft || 20}
                value={guests}
                onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
                className="input-field w-32"
              />
            </div>

            <div className="mt-8 flex justify-end">
              <button
                disabled={!selectedDateId}
                onClick={() => setStep(2)}
                className="btn-primary text-sm disabled:opacity-50"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Stay Selection */}
        {step === 2 && (
          <div className="bg-white rounded-2xl border border-gray-150/45 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold text-brand-teal-dark mb-6">Add Accommodation (Optional)</h3>
            {optionalStays.length === 0 ? (
              <p className="text-gray-500 text-sm mb-4">No optional stays available for this trip. Accommodation may already be included.</p>
            ) : (
              <div className="space-y-3 mb-4">
                <label
                  className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedStayId === null ? "border-brand-teal bg-brand-teal/5" : "border-gray-150 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="stay"
                      checked={selectedStayId === null}
                      onChange={() => setSelectedStayId(null)}
                      className="accent-brand-teal"
                    />
                    <span className="text-sm font-medium text-gray-700">Trip Only (No extra accommodation)</span>
                  </div>
                  <span className="text-sm font-bold text-brand-teal">{formatCurrency(0)}</span>
                </label>
                {optionalStays.map((so) => (
                  <label
                    key={so.id}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedStayId === so.id ? "border-brand-orange bg-brand-orange/5" : "border-gray-150 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="stay"
                        checked={selectedStayId === so.id}
                        onChange={() => setSelectedStayId(so.id)}
                        className="accent-brand-orange"
                      />
                      <div>
                        <span className="text-sm font-semibold text-brand-teal-dark block">
                          {so.partnerStay?.name}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {so.partnerStay?.type} · {so.partnerStay?.starRating}★
                        </span>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-brand-orange">
                      +{formatCurrency(so.extraCost, trip.currency)}/person
                    </span>
                  </label>
                ))}
              </div>
            )}

            <div className="mt-8 flex justify-between">
              <button onClick={() => setStep(1)} className="btn-outline text-sm">← Back</button>
              <button onClick={() => setStep(3)} className="btn-primary text-sm">Continue →</button>
            </div>
          </div>
        )}

        {/* Step 3: Traveler Details */}
        {step === 3 && (
          <div className="bg-white rounded-2xl border border-gray-150/45 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold text-brand-teal-dark mb-6">Your Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Full Name *</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="input-field" placeholder="e.g. John Kamau" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Phone Number *</label>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" placeholder="e.g. 0708915683" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Email (Optional)</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="you@email.com" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Special Requests</label>
                <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} className="input-field" placeholder="Dietary needs, celebrations, etc." />
              </div>
            </div>

            {/* Summary */}
            <div className="mt-8 bg-brand-sand/20 border border-brand-sand-dark/15 rounded-xl p-5">
              <h4 className="font-display text-sm font-bold text-brand-teal-dark mb-3">Booking Summary</h4>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between"><span>Trip:</span><span className="font-medium text-gray-800">{trip.title}</span></div>
                {selectedDate && (
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium text-gray-800">
                      {new Date(selectedDate.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} – {new Date(selectedDate.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between"><span>Guests:</span><span className="font-medium text-gray-800">{guests}</span></div>
                {selectedStay && (
                  <div className="flex justify-between"><span>Accommodation:</span><span className="font-medium text-gray-800">{selectedStay.partnerStay?.name}</span></div>
                )}
                <div className="flex justify-between pt-3 border-t border-brand-sand-dark/15 text-sm">
                  <span className="font-semibold">Total Amount:</span>
                  <span className="font-bold text-brand-teal-dark text-base">{formatCurrency(totalAmount, trip.currency)}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button onClick={() => setStep(2)} className="btn-outline text-sm">← Back</button>
              <button
                disabled={!fullName || !phone || submitting}
                onClick={handleSubmit}
                className="btn-primary text-sm disabled:opacity-50"
              >
                {submitting ? "Processing..." : "Confirm Booking"}
              </button>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
