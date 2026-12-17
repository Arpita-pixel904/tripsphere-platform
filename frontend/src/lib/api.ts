const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface BackendMetrics {
  service: string;
  uptimeSeconds: number;
  totalRequests: number;
  counts: {
    sellers: number;
    properties: number;
    orders: number;
    users: number;
  };
  memoryMb: number;
  timestamp: string;
}

export interface AnalyticsSummary {
  source: string;
  property_id: string;
  occupancy_rate_pct: number;
  adr: number;
  revpar: number;
  demand_signal: "LOW" | "MODERATE" | "HIGH";
}

export async function fetchBackendMetrics(): Promise<BackendMetrics | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/metrics`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchPropertyAnalytics(payload: {
  propertyId: string;
  totalRoomsAvailable: number;
  roomsSold: number;
  grossRoomRevenue: number;
}): Promise<AnalyticsSummary> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/pricing/analytics`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } catch {
    const occRatio = payload.roomsSold / payload.totalRoomsAvailable;
    return {
      source: "offline-fallback",
      property_id: payload.propertyId,
      occupancy_rate_pct: Number((occRatio * 100).toFixed(2)),
      adr:
        payload.roomsSold > 0
          ? Number((payload.grossRoomRevenue / payload.roomsSold).toFixed(2))
          : 0,
      revpar: Number(
        (payload.grossRoomRevenue / payload.totalRoomsAvailable).toFixed(2)
      ),
      demand_signal:
        occRatio >= 0.75 ? "HIGH" : occRatio >= 0.45 ? "MODERATE" : "LOW",
    };
  }
}

export interface ConciergeSuggestion {
  propertyId: string;
  name: string;
  city: string;
  propertyType: string;
  startingPrice: number;
  reason: string;
}

export interface ConciergeResponse {
  query: string;
  recommendationCount: number;
  summary: string;
  suggestions: ConciergeSuggestion[];
  source?: string;
}

export async function fetchAiRecommendations(payload: {
  query: string;
  maxBudget?: number;
  guests?: number;
}): Promise<ConciergeResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/ai/recommend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    return { ...data, source: "backend-ai" };
  } catch {
    const q = payload.query.toLowerCase();
    const isJaipur = q.includes("jaipur") || q.includes("heritage");
    const suggestions: ConciergeSuggestion[] = isJaipur
      ? [
          {
            propertyId: "prop-jaipur-02",
            name: "Rajwada Heritage Haveli",
            city: "Jaipur",
            propertyType: "Boutique",
            startingPrice: 5200,
            reason: "Strong match for Heritage Courtyard & Rooftop Dining.",
          },
        ]
      : [
          {
            propertyId: "prop-goa-01",
            name: "Azure Bay Beachfront Resort",
            city: "Goa",
            propertyType: "Resort",
            startingPrice: 7500,
            reason: "Strong match for Private Beach & Infinity Pool.",
          },
        ];

    return {
      query: payload.query,
      recommendationCount: suggestions.length,
      summary: `Found ${suggestions.length} TripSphere stay(s) matching your preferences for ${
        payload.guests || 2
      } guest(s)${payload.maxBudget ? ` under ₹${payload.maxBudget}/night` : ""}.`,
      suggestions,
      source: "offline-fallback",
    };
  }
}