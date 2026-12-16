"use client";

import { Search, SlidersHorizontal } from "lucide-react";

interface SearchFiltersProps {
  destination: string;
  onDestinationChange: (val: string) => void;
  checkIn: string;
  onCheckInChange: (val: string) => void;
  checkOut: string;
  onCheckOutChange: (val: string) => void;
  guests: number;
  onGuestsChange: (val: number) => void;
  propertyType: string;
  onPropertyTypeChange: (val: string) => void;
  maxPrice: number;
  onMaxPriceChange: (val: number) => void;
  dateError: string;
}

export default function SearchFilters({
  destination,
  onDestinationChange,
  checkIn,
  onCheckInChange,
  checkOut,
  onCheckOutChange,
  guests,
  onGuestsChange,
  propertyType,
  onPropertyTypeChange,
  maxPrice,
  onMaxPriceChange,
  dateError,
}: SearchFiltersProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        <div className="md:col-span-2">
          <label
            htmlFor="destination-input"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Destination or Property
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              id="destination-input"
              type="text"
              value={destination}
              onChange={(e) => onDestinationChange(e.target.value)}
              placeholder="Goa, Jaipur, Manali, Munnar..."
              className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="checkin-input"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Check-in
          </label>
          <input
            id="checkin-input"
            type="date"
            value={checkIn}
            onChange={(e) => onCheckInChange(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="checkout-input"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Check-out
          </label>
          <input
            id="checkout-input"
            type="date"
            value={checkOut}
            onChange={(e) => onCheckOutChange(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="guests-input"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Guests
          </label>
          <input
            id="guests-input"
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => onGuestsChange(Math.max(1, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {dateError && (
        <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
          {dateError}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-semibold text-slate-600">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Stay Type:
          </span>
          {["ALL", "Hotel", "Resort", "Villa", "Boutique"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onPropertyTypeChange(type)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                propertyType === type
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="max-price-range"
            className="text-xs font-medium text-slate-600"
          >
            Max Nightly Rate:{" "}
            <span className="font-bold text-slate-900">
              ₹{maxPrice.toLocaleString("en-IN")}
            </span>
          </label>
          <input
            id="max-price-range"
            type="range"
            min={3000}
            max={20000}
            step={500}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="accent-indigo-600"
          />
        </div>
      </div>
    </section>
  );
}