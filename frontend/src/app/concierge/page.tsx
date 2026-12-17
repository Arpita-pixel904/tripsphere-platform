"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, MapPin, ArrowRight } from "lucide-react";
import {
  ConciergeResponse,
  fetchAiRecommendations,
} from "@/lib/api";

export default function ConciergePage() {
  const [query, setQuery] = useState("");
  const [maxBudget, setMaxBudget] = useState(12000);
  const [guests, setGuests] = useState(2);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ConciergeResponse | null>(null);

  const handleAskConcierge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim().length < 3) {
      setError("Please describe your ideal stay in at least 3 characters.");
      return;
    }

    setError("");
    setLoading(true);
    const response = await fetchAiRecommendations({
      query: query.trim(),
      maxBudget,
      guests,
    });
    setResult(response);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-600 p-8 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-200">
          <Sparkles className="h-4 w-4" />
          <span>TripSphere AI Concierge</span>
        </div>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Describe your trip, get matched stays instantly
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-indigo-100">
          Ask for beachfront resorts, heritage havelis, or budget-friendly getaways and jump straight into room selection.
        </p>
      </section>

      <form
        onSubmit={handleAskConcierge}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {error && (
          <p role="alert" className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}

        <div>
          <label
            htmlFor="concierge-query"
            className="block text-xs font-semibold uppercase text-slate-600"
          >
            What kind of stay are you looking for?
          </label>
          <input
            id="concierge-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Looking for a beachfront resort in Goa with a pool"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="concierge-budget"
              className="block text-xs font-semibold uppercase text-slate-600"
            >
              Max Nightly Budget (₹)
            </label>
            <input
              id="concierge-budget"
              type="number"
              min={1000}
              step={500}
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="concierge-guests"
              className="block text-xs font-semibold uppercase text-slate-600"
            >
              Guests
            </label>
            <input
              id="concierge-guests"
              type="number"
              min={1}
              max={10}
              value={guests}
              onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:bg-slate-400"
            >
              {loading ? "Finding Stays..." : "Get Recommendations"}
            </button>
          </div>
        </div>
      </form>

      {result && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">{result.summary}</h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Source: {result.source}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {result.suggestions.map((item) => (
              <article
                key={item.propertyId}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                    {item.propertyType}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.city}
                  </p>
                  <p className="mt-3 text-sm text-slate-600">{item.reason}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <p className="text-lg font-bold text-slate-900">
                    ₹{item.startingPrice.toLocaleString("en-IN")}
                    <span className="text-xs font-normal text-slate-500"> / night</span>
                  </p>
                  <Link
                    href={`/properties/${item.propertyId}?guests=${guests}`}
                    className="flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    <span>Explore Rooms</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}