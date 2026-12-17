import { Router } from "express";
import { store } from "../store/memoryStore.js";
import { createPropertySchema } from "../validators/schemas.js";

const router = Router();

router.get("/", (req, res) => {
  const { city, propertyType, maxPrice, guests } = req.query;

  const filtered = store.properties.filter((prop) => {
    const matchesCity =
      !city || prop.city.toLowerCase().includes(String(city).toLowerCase());
    const matchesType =
      !propertyType ||
      propertyType === "ALL" ||
      prop.propertyType.toLowerCase() === String(propertyType).toLowerCase();

    const matchesRoom = prop.rooms.some((r) => {
      const okGuests = !guests || r.maxGuests >= Number(guests);
      const okPrice = !maxPrice || r.basePricePerNight <= Number(maxPrice);
      return okGuests && okPrice && r.availableRooms > 0;
    });

    return matchesCity && matchesType && matchesRoom;
  });

  res.json({ count: filtered.length, properties: filtered });
});

router.get("/:id", (req, res) => {
  const property = store.properties.find((p) => p.id === req.params.id);
  if (!property) {
    return res.status(404).json({ error: "Property not found" });
  }
  return res.json({ property });
});

router.post("/", (req, res) => {
  const parsed = createPropertySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const sellerExists = store.sellers.some((s) => s.id === parsed.data.sellerId);
  if (!sellerExists) {
    return res.status(404).json({ error: "Referenced sellerId not found" });
  }

  const newProperty = {
    id: `prop-${Date.now()}`,
    rating: 4.5,
    ...parsed.data,
  };

  store.properties.push(newProperty);
  return res.status(201).json({ property: newProperty });
});

export default router;