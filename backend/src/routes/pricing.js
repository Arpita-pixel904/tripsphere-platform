import { Router } from "express";
import { z } from "zod";
import { store, calculateNights } from "../store/memoryStore.js";
import {
  fetchDynamicQuote,
  fetchPropertyAnalytics,
} from "../services/pricingClient.js";

const router = Router();

const quoteSchema = z.object({
  propertyId: z.string().min(1),
  roomId: z.string().min(1),
  checkIn: z.string().min(8),
  checkOut: z.string().min(8),
  occupancyRate: z.number().min(0).max(1).default(0.65),
  season: z.enum(["LOW", "SHOULDER", "PEAK"]).default("SHOULDER"),
});

const analyticsSchema = z.object({
  propertyId: z.string().min(1),
  totalRoomsAvailable: z.number().int().positive(),
  roomsSold: z.number().int().nonnegative(),
  grossRoomRevenue: z.number().nonnegative(),
});

router.post("/quote", async (req, res) => {
  const parsed = quoteSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { propertyId, roomId, checkIn, checkOut, occupancyRate, season } =
    parsed.data;

  if (calculateNights(checkIn, checkOut) <= 0) {
    return res
      .status(400)
      .json({ error: "checkOut date must be after checkIn date" });
  }

  const property = store.properties.find((p) => p.id === propertyId);
  if (!property) {
    return res.status(404).json({ error: "Property not found" });
  }
  const room = property.rooms.find((r) => r.id === roomId);
  if (!room) {
    return res.status(404).json({ error: "Room type not found" });
  }

  const quote = await fetchDynamicQuote({
    property_id: propertyId,
    room_id: roomId,
    base_price_per_night: room.basePricePerNight,
    check_in: checkIn,
    check_out: checkOut,
    occupancy_rate: occupancyRate,
    season,
  });

  return res.json(quote);
});

router.post("/analytics", async (req, res) => {
  const parsed = analyticsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { propertyId, totalRoomsAvailable, roomsSold, grossRoomRevenue } =
    parsed.data;

  if (roomsSold > totalRoomsAvailable) {
    return res
      .status(400)
      .json({ error: "roomsSold cannot exceed totalRoomsAvailable" });
  }

  const summary = await fetchPropertyAnalytics({
    property_id: propertyId,
    total_rooms_available: totalRoomsAvailable,
    rooms_sold: roomsSold,
    gross_room_revenue: grossRoomRevenue,
  });

  return res.json(summary);
});

export default router;