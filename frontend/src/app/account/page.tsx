"use client";

import { useEffect, useState } from "react";
import { BookingRecord } from "@/types/travel";

export default function TravelerAccountPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("tripsphere_bookings");
    if (raw) {
      setBookings(JSON.parse(raw));
    }
  }, []);

  const handleCancel = (bookingId: string) => {
    const updated = bookings.map((b) =>
      b.id === bookingId ? { ...b, status: "CANCELLED" as const } : b
    );
    setBookings(updated);
    localStorage.setItem("tripsphere_bookings", JSON.stringify(updated));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Traveler Account & Itineraries</h1>
        <p className="text-sm text-slate-600">
          View upcoming hotel reservations, booking references, and manage cancellations.
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-800">No reservations found yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Explore properties and complete a checkout to see your confirmed itinerary here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((bk) => (
            <div
              key={bk.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-600">{bk.bookingReference}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      bk.status === "CONFIRMED"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {bk.status}
                  </span>
                </div>
                <h2 className="mt-1 text-lg font-bold text-slate-900">{bk.propertyName}</h2>
                <p className="text-sm text-slate-600">
                  {bk.roomName} • {bk.checkIn} to {bk.checkOut} ({bk.nights} nights)
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Guest: {bk.guestName} ({bk.guestEmail})
                </p>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-lg font-bold text-slate-900">
                  ₹{bk.totalAmount.toLocaleString("en-IN")}
                </p>
                {bk.status === "CONFIRMED" && (
                  <button
                    type="button"
                    onClick={() => handleCancel(bk.id)}
                    className="rounded-xl border border-rose-200 px-3.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                  >
                    Cancel Stay
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}