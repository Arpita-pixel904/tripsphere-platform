"use client";

import { useMemo, useState } from "react";
import { INITIAL_PROPERTIES, calculateNights } from "@/data/mockProperties";
import SearchFilters from "@/components/SearchFilters";
import PropertyCard from "@/components/PropertyCard";

export default function HomePage() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("2026-12-20");
  const [checkOut, setCheckOut] = useState("2026-12-23");
  const [guests, setGuests] = useState(2);
  const [propertyType, setPropertyType] = useState("ALL");
  const [maxPrice, setMaxPrice] = useState(20000);

  const dateError = useMemo(() => {
    if (!checkIn || !checkOut) return "Please select both check-in and check-out dates.";
    if (calculateNights(checkIn, checkOut) <= 0) {
      return "Check-out date must be after check-in date.";
    }
    return "";
  }, [checkIn, checkOut]);

  const filteredProperties = useMemo(() => {
    return INITIAL_PROPERTIES.filter((prop) => {
      const q = destination.trim().toLowerCase();
      const matchesQuery =
        !q ||
        prop.city.toLowerCase().includes(q) ||
        prop.name.toLowerCase().includes(q) ||
        prop.country.toLowerCase().includes(q);

      const matchesType =
        propertyType === "ALL" || prop.propertyType === propertyType;

      const hasEligibleRoom = prop.rooms.some(
        (r) =>
          r.maxGuests >= guests &&
          r.basePricePerNight <= maxPrice &&
          r.availableRooms > 0
      );

      return matchesQuery && matchesType && hasEligibleRoom;
    });
  }, [destination, guests, propertyType, maxPrice]);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 p-8 text-white shadow-md">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">
          Curated Hotels, Resorts & Boutique Stays
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Find your next stay with live room availability
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-indigo-100">
          Compare transparent room rates, flexible cancellation options, and instant booking confirmation across India.
        </p>
      </section>

      <SearchFilters
        destination={destination}
        onDestinationChange={setDestination}
        checkIn={checkIn}
        onCheckInChange={setCheckIn}
        checkOut={checkOut}
        onCheckOutChange={setCheckOut}
        guests={guests}
        onGuestsChange={setGuests}
        propertyType={propertyType}
        onPropertyTypeChange={setPropertyType}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        dateError={dateError}
      />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Available Properties ({filteredProperties.length})
          </h2>
          {!dateError && (
            <span className="text-xs font-medium text-slate-500">
              Showing rates for {calculateNights(checkIn, checkOut)} night(s), {guests} guest(s)
            </span>
          )}
        </div>

        {filteredProperties.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-base font-semibold text-slate-800">
              No properties match your current filters
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing the destination search, adjusting guest count, or raising the max nightly rate.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                checkIn={checkIn}
                checkOut={checkOut}
                guests={guests}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}