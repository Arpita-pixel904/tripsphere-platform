"use client";

import { useEffect, useState } from "react";
import { Activity, BarChart3, Building2, TrendingUp } from "lucide-react";
import { INITIAL_PROPERTIES } from "@/data/mockProperties";
import {
  BackendMetrics,
  AnalyticsSummary,
  fetchBackendMetrics,
  fetchPropertyAnalytics,
} from "@/lib/api";

export default function AdminDashboardPage() {
  const [metrics, setMetrics] = useState<BackendMetrics | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState(
    INITIAL_PROPERTIES[0].id
  );
  const [roomsSold, setRoomsSold] = useState(14);
  const [totalRooms, setTotalRooms] = useState(20);
  const [grossRevenue, setGrossRevenue] = useState(112000);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBackendMetrics().then(setMetrics);
  }, []);

  const handleComputeAnalytics = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await fetchPropertyAnalytics({
      propertyId: selectedPropertyId,
      totalRoomsAvailable: Math.max(1, totalRooms),
      roomsSold: Math.min(Math.max(0, roomsSold), Math.max(1, totalRooms)),
      grossRoomRevenue: Math.max(0, grossRevenue),
    });
    setAnalytics(result);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Admin Operations & Revenue Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Monitor live backend health metrics and compute hospitality KPIs (Occupancy, ADR, RevPAR).
        </p>
      </div>

      {/* Live Service Telemetry */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">API Status</span>
            <Activity className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {metrics ? "Online" : "Standalone"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {metrics
              ? `Uptime: ${metrics.uptimeSeconds}s`
              : "Connect backend on port 5000"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">Total Requests</span>
            <TrendingUp className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {metrics ? metrics.totalRequests : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-500">Tracked via /api/metrics</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">Active Properties</span>
            <Building2 className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {metrics ? metrics.counts.properties : INITIAL_PROPERTIES.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across curated destinations</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase">Memory RSS</span>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {metrics ? `${metrics.memoryMb} MB` : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-500">Node.js process usage</p>
        </div>
      </section>

      {/* Revenue KPI Simulator */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleComputeAnalytics}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Compute Property Revenue KPIs
          </h2>

          <div>
            <label
              htmlFor="analytics-property"
              className="block text-xs font-semibold uppercase text-slate-600"
            >
              Property
            </label>
            <select
              id="analytics-property"
              value={selectedPropertyId}
              onChange={(e) => setSelectedPropertyId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              {INITIAL_PROPERTIES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.city})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="total-rooms"
                className="block text-xs font-semibold uppercase text-slate-600"
              >
                Total Rooms Available
              </label>
              <input
                id="total-rooms"
                type="number"
                min={1}
                value={totalRooms}
                onChange={(e) => setTotalRooms(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="rooms-sold"
                className="block text-xs font-semibold uppercase text-slate-600"
              >
                Rooms Sold
              </label>
              <input
                id="rooms-sold"
                type="number"
                min={0}
                value={roomsSold}
                onChange={(e) => setRoomsSold(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="gross-revenue"
              className="block text-xs font-semibold uppercase text-slate-600"
            >
              Gross Room Revenue (₹)
            </label>
            <input
              id="gross-revenue"
              type="number"
              min={0}
              step={1000}
              value={grossRevenue}
              onChange={(e) => setGrossRevenue(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:bg-slate-400"
          >
            {loading ? "Computing..." : "Calculate ADR & RevPAR"}
          </button>
        </form>

        <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">KPI Output</h2>

          {!analytics ? (
            <p className="mt-3 text-sm text-slate-500">
              Submit the form to calculate live Occupancy Rate, ADR, RevPAR, and Demand Signal.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5">
                <span className="text-sm text-slate-600">Occupancy Rate</span>
                <span className="text-lg font-bold text-slate-900">
                  {analytics.occupancy_rate_pct}%
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5">
                <span className="text-sm text-slate-600">Average Daily Rate (ADR)</span>
                <span className="text-lg font-bold text-slate-900">
                  ₹{analytics.adr.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5">
                <span className="text-sm text-slate-600">RevPAR</span>
                <span className="text-lg font-bold text-indigo-700">
                  ₹{analytics.revpar.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5">
                <span className="text-sm text-slate-600">Demand Signal</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    analytics.demand_signal === "HIGH"
                      ? "bg-emerald-100 text-emerald-800"
                      : analytics.demand_signal === "MODERATE"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-slate-200 text-slate-800"
                  }`}
                >
                  {analytics.demand_signal}
                </span>
              </div>
              <p className="text-right text-xs text-slate-400">
                Data source: {analytics.source}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}