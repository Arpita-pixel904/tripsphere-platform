import { Router } from "express";
import { store, calculateNights } from "../store/memoryStore.js";
import { createOrderSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ count: store.orders.length, orders: store.orders });
});

router.post("/", (req, res) => {
  const parsed = createOrderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { propertyId, roomId, guestName, guestEmail, checkIn, checkOut, guests } =
    parsed.data;

  const nights = calculateNights(checkIn, checkOut);
  if (nights <= 0) {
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

  if (guests > room.maxGuests) {
    return res
      .status(400)
      .json({ error: `Room supports maximum ${room.maxGuests} guests` });
  }

  if (room.availableRooms <= 0) {
    return res.status(409).json({ error: "Selected room is sold out" });
  }

  room.availableRooms -= 1;

  const baseAmount = room.basePricePerNight * nights;
  const taxes = Math.round(baseAmount * 0.12);
  const totalAmount = baseAmount + taxes;

  const order = {
    id: `ord-${Date.now()}`,
    bookingReference: `TRP-${Math.floor(100000 + Math.random() * 900000)}`,
    propertyId,
    propertyName: property.name,
    roomId,
    roomName: room.name,
    guestName,
    guestEmail,
    checkIn,
    checkOut,
    nights,
    guests,
    baseAmount,
    taxes,
    totalAmount,
    status: "CONFIRMED",
    createdAt: new Date().toISOString(),
  };

  store.orders.unshift(order);
  return res.status(201).json({ order });
});

router.patch("/:id/cancel", (req, res) => {
  const order = store.orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  if (order.status === "CANCELLED") {
    return res.status(409).json({ error: "Order is already cancelled" });
  }

  order.status = "CANCELLED";

  const property = store.properties.find((p) => p.id === order.propertyId);
  const room = property?.rooms.find((r) => r.id === order.roomId);
  if (room) {
    room.availableRooms += 1;
  }

  return res.json({ order });
});

export default router;