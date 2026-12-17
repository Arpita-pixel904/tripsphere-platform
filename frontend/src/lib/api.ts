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