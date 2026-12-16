"use client";

import { useParams, useSearchParams, useRouter } from "next/navigation";
import { MapPin, Star, CheckCircle2, ShieldCheck } from "lucide-react";
import { INITIAL_PROPERTIES, calculateNights } from "@/data/mockProperties";

export default function PropertyDetailsPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const property = INITIAL_PROPERTIES.find((p) => p.id === params.id);
  const checkIn = searchParams.get("checkIn") || "2026-12-20";
  const checkOut = searchParams.get("checkOut") || "2026-12-23";
  const guests = Number(searchParams.get("guests") || 2);
  const nights = Math.max(1, calculateNights(checkIn, checkOut));

  if (!property) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Property not found</h1>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Search
        </button>
      </div>
    );
  }

  const handleSelectRoom = (roomId: string) => {
    const query = new URLSearchParams({
      propertyId: property.id,
      roomId,
      checkIn,
      checkOut,
      guests: String(guests),
    }).toString();
    router.push(`/checkout?${query}`);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
            {property.propertyType}
          </span>
          <span className="flex items-center gap-1 text-sm font-semibold text-amber-700">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {property.rating} ({property.reviewCount} verified reviews)
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {property.name}
        </h1>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">
          <MapPin className="h-4 w-4 text-slate-400" />
          {property.address}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          {property.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {property.highlights.map((item) => (
            <span
              key={item}
              className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          Select a Room ({nights} night{nights > 1 ? "s" : ""}, {guests} guest{guests > 1 ? "s" : ""})
        </h2>

        {property.rooms.map((room) => {
          const capacityExceeded = guests > room.maxGuests;
          const soldOut = room.availableRooms <= 0;
          const subtotal = room.basePricePerNight * nights;

          return (
            <div
              key={room.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{room.name}</h3>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    Max {room.maxGuests} Guests
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((am) => (
                    <span
                      key={am}
                      className="rounded-md bg-indigo-50/70 px-2 py-0.5 text-xs text-indigo-700"
                    >
                      {am}
                    </span>
                  ))}
                </div>

                <p className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Policy: {room.cancellationPolicy.replace("_", " ")} • {room.availableRooms} available
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-500">
                  ₹{room.basePricePerNight.toLocaleString("en-IN")} × {nights} night(s)
                </p>
                <p className="text-xl font-extrabold text-slate-900">
                  ₹{subtotal.toLocaleString("en-IN")}
                </p>

                <button
                  type="button"
                  disabled={capacityExceeded || soldOut}
                  onClick={() => handleSelectRoom(room.id)}
                  className="mt-2 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {soldOut
                    ? "Sold Out"
                    : capacityExceeded
                    ? `Max ${room.maxGuests} Guests`
                    : "Reserve Room"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}