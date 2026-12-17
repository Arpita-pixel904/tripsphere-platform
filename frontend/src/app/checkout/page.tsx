"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { INITIAL_PROPERTIES, calculateNights } from "@/data/mockProperties";
import { BookingRecord } from "@/types/travel";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const propertyId = searchParams.get("propertyId") || "";
  const roomId = searchParams.get("roomId") || "";
  const checkIn = searchParams.get("checkIn") || "2026-12-20";
  const checkOut = searchParams.get("checkOut") || "2026-12-23";
  const guests = Number(searchParams.get("guests") || 2);

  const property = INITIAL_PROPERTIES.find((p) => p.id === propertyId);
  const room = property?.rooms.find((r) => r.id === roomId);
  const nights = calculateNights(checkIn, checkOut);

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [error, setError] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  if (!property || !room) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <p className="text-base font-semibold text-slate-800">
          Invalid booking selection. Please choose a property and room first.
        </p>
      </div>
    );
  }

  const baseTotal = room.basePricePerNight * Math.max(1, nights);
  const taxes = Math.round(baseTotal * 0.12);
  const grandTotal = baseTotal + taxes;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (nights <= 0) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    if (!guestName.trim() || !guestEmail.includes("@")) {
      setError("Please enter a valid primary guest name and email address.");
      return;
    }

    setError("");
    const record: BookingRecord = {
      id: `bk-${Date.now()}`,
      bookingReference: `TRP-${Math.floor(100000 + Math.random() * 900000)}`,
      propertyId: property.id,
      propertyName: property.name,
      roomId: room.id,
      roomName: room.name,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      checkIn,
      checkOut,
      guests,
      nights,
      totalAmount: grandTotal,
      status: "CONFIRMED",
      createdAt: new Date().toISOString(),
    };

    const existingRaw = localStorage.getItem("tripsphere_bookings");
    const existing: BookingRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    localStorage.setItem("tripsphere_bookings", JSON.stringify([record, ...existing]));
    setConfirmedBooking(record);
  };

  if (confirmedBooking) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          Reservation Confirmed
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">
          Booking Reference: {confirmedBooking.bookingReference}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you, <span className="font-semibold">{confirmedBooking.guestName}</span>. Your stay at{" "}
          <span className="font-semibold">{confirmedBooking.propertyName}</span> is locked in.
        </p>

        <div className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Room Type</span>
            <span className="font-medium">{confirmedBooking.roomName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Dates</span>
            <span className="font-medium">
              {confirmedBooking.checkIn} to {confirmedBooking.checkOut} ({confirmedBooking.nights} nights)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Total Paid (Sandbox)</span>
            <span className="font-bold text-slate-900">
              ₹{confirmedBooking.totalAmount.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/account")}
          className="mt-6 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          View in My Trips
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <form
        onSubmit={handleConfirmBooking}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2"
      >
        <h1 className="text-2xl font-bold text-slate-900">Guest Details & Checkout</h1>
        <p className="text-sm text-slate-600">
          Complete your reservation details. Sandbox payment authorizes automatically upon submission.
        </p>

        {error && (
          <p role="alert" className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="guest-name" className="block text-xs font-semibold uppercase text-slate-600">
            Primary Guest Full Name
          </label>
          <input
            id="guest-name"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Arpita Gupta"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="guest-email" className="block text-xs font-semibold uppercase text-slate-600">
            Confirmation Email
          </label>
          <input
            id="guest-email"
            type="email"
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
            placeholder="arpita@example.com"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Confirm & Pay ₹{grandTotal.toLocaleString("en-IN")}
        </button>
      </form>

      <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Booking Summary</h2>
        <p className="mt-1 text-sm font-semibold text-indigo-700">{property.name}</p>
        <p className="text-xs text-slate-500">{room.name}</p>

        <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Check-in</span>
            <span className="font-medium">{checkIn}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Check-out</span>
            <span className="font-medium">{checkOut}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Guests</span>
            <span className="font-medium">{guests}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Room Subtotal ({nights} nights)</span>
            <span>₹{baseTotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">GST & Service Fee (12%)</span>
            <span>₹{taxes.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
            <span>Total</span>
            <span>₹{grandTotal.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-600 shadow-sm">
          Loading checkout details...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}