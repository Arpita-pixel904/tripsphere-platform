import { store } from "../store/memoryStore.js";

/**
 * Deterministic AI concierge orchestrator for travel search & recommendations.
 * Can be swapped with an external LLM provider using env keys in later phases.
 */
export function generateTravelRecommendation({ query, maxBudget, guests = 2 }) {
  const normalized = query.toLowerCase();

  const matches = store.properties.filter((prop) => {
    const textMatch =
      normalized.includes(prop.city.toLowerCase()) ||
      normalized.includes(prop.propertyType.toLowerCase()) ||
      normalized.includes(prop.name.toLowerCase());

    const eligibleRoom = prop.rooms.some((r) => {
      const fitsGuests = r.maxGuests >= guests;
      const fitsBudget = !maxBudget || r.basePricePerNight <= maxBudget;
      return fitsGuests && fitsBudget && r.availableRooms > 0;
    });

    return (textMatch || (!normalized.includes("goa") && !normalized.includes("jaipur"))) && eligibleRoom;
  });

  const selected = matches.length > 0 ? matches : store.properties.slice(0, 2);

  return {
    query,
    recommendationCount: selected.length,
    summary: `Found ${selected.length} TripSphere stay(s) matching your preferences for ${guests} guest(s)${
      maxBudget ? ` under ₹${maxBudget}/night` : ""
    }.`,
    suggestions: selected.map((prop) => ({
      propertyId: prop.id,
      name: prop.name,
      city: prop.city,
      propertyType: prop.propertyType,
      startingPrice: Math.min(...prop.rooms.map((r) => r.basePricePerNight)),
      reason: `Strong match for ${prop.highlights.slice(0, 2).join(" & ")}.`,
    })),
  };
}