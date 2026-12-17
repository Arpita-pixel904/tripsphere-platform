import { calculateNights } from "../store/memoryStore.js";

const PRICING_SERVICE_URL =
  process.env.PRICING_SERVICE_URL || "http://localhost:8000";

const SEASON_MULTIPLIERS = {
  LOW: 0.9,
  SHOULDER: 1.0,
  PEAK: 1.25,
};

function computeFallbackQuote(payload) {
  const nights = calculateNights(payload.check_in, payload.check_out);
  const baseSubtotal = Number((payload.base_price_per_night * nights).toFixed(2));
  const seasonMult = SEASON_MULTIPLIERS[payload.season] ?? 1.0;
  const occMult =
    payload.occupancy_rate >= 0.8 ? 1.2 : payload.occupancy_rate >= 0.6 ? 1.1 : 1.0;

  const adjusted = baseSubtotal * seasonMult * occMult;
  const discountRate = nights >= 5 ? 0.1 : nights >= 3 ? 0.05 : 0;
  const losDiscount = Number((adjusted * discountRate).toFixed(2));
  const dynamicSubtotal = Number((adjusted - losDiscount).toFixed(2));
  const taxes = Number((dynamicSubtotal * 0.12).toFixed(2));
  const totalAmount = Number((dynamicSubtotal + taxes).toFixed(2));

  return {
    source: "fallback",
    property_id: payload.property_id,
    room_id: payload.room_id,
    season: payload.season,
    breakdown: {
      nights,
      weekend_nights: 0,
      base_subtotal: baseSubtotal,
      season_multiplier: seasonMult,
      occupancy_multiplier: occMult,
      weekend_surcharge: 0,
      length_of_stay_discount: losDiscount,
      dynamic_subtotal: dynamicSubtotal,
      taxes_gst_12_pct: taxes,
      total_amount: totalAmount,
      effective_nightly_rate: Number((dynamicSubtotal / Math.max(1, nights)).toFixed(2)),
    },
  };
}

export async function fetchDynamicQuote(payload, fetchImpl = fetch) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);

    const res = await fetchImpl(`${PRICING_SERVICE_URL}/api/pricing/quote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`Pricing service returned HTTP ${res.status}`);
    }
    const data = await res.json();
    return { source: "pricing-service", ...data };
  } catch {
    return computeFallbackQuote(payload);
  }
}

export async function fetchPropertyAnalytics(payload, fetchImpl = fetch) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);

    const res = await fetchImpl(`${PRICING_SERVICE_URL}/api/analytics/summary`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`Pricing service returned HTTP ${res.status}`);
    }
    const data = await res.json();
    return { source: "pricing-service", ...data };
  } catch {
    const occRatio = payload.rooms_sold / payload.total_rooms_available;
    return {
      source: "fallback",
      property_id: payload.property_id,
      occupancy_rate_pct: Number((occRatio * 100).toFixed(2)),
      adr:
        payload.rooms_sold > 0
          ? Number((payload.gross_room_revenue / payload.rooms_sold).toFixed(2))
          : 0,
      revpar: Number(
        (payload.gross_room_revenue / payload.total_rooms_available).toFixed(2)
      ),
      demand_signal: occRatio >= 0.75 ? "HIGH" : occRatio >= 0.45 ? "MODERATE" : "LOW",
    };
  }
}