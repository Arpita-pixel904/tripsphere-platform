export function calculateNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffMs = end.getTime() - start.getTime();
  if (Number.isNaN(diffMs) || diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export const createInitialStore = () => ({
  sellers: [
    {
      id: "seller-01",
      companyName: "Azure Hospitality Group",
      contactEmail: "ops@azurehospitality.in",
      city: "Goa",
      verified: true,
      createdAt: "2026-12-01T10:00:00.000Z",
    },
    {
      id: "seller-02",
      companyName: "Rajwada Heritage Stays",
      contactEmail: "desk@rajwadastays.in",
      city: "Jaipur",
      verified: true,
      createdAt: "2026-12-02T10:00:00.000Z",
    },
  ],
  properties: [
    {
      id: "prop-goa-01",
      sellerId: "seller-01",
      name: "Azure Bay Beachfront Resort",
      city: "Goa",
      country: "India",
      propertyType: "Resort",
      rating: 4.8,
      highlights: ["Private Beach", "Infinity Pool", "Airport Shuttle", "Free Wi-Fi"],
      rooms: [
        {
          id: "room-goa-deluxe",
          name: "Ocean View Deluxe Suite",
          maxGuests: 3,
          basePricePerNight: 7500,
          availableRooms: 6,
          cancellationPolicy: "FREE_CANCELLATION",
        },
        {
          id: "room-goa-villa",
          name: "Private Plunge Pool Villa",
          maxGuests: 4,
          basePricePerNight: 14500,
          availableRooms: 2,
          cancellationPolicy: "PARTIAL_REFUND",
        },
      ],
    },
    {
      id: "prop-jaipur-02",
      sellerId: "seller-02",
      name: "Rajwada Heritage Haveli",
      city: "Jaipur",
      country: "India",
      propertyType: "Boutique",
      rating: 4.7,
      highlights: ["Heritage Courtyard", "Rooftop Dining", "Spa & Ayurveda"],
      rooms: [
        {
          id: "room-jai-royal",
          name: "Royal Courtyard Room",
          maxGuests: 2,
          basePricePerNight: 5200,
          availableRooms: 8,
          cancellationPolicy: "FREE_CANCELLATION",
        },
      ],
    },
  ],
  orders: [],
  users: [],
  reviews: [
    {
      id: "rev-01",
      propertyId: "prop-goa-01",
      guestName: "Riya Sharma",
      rating: 5,
      comment: "Amazing ocean view and spotless pool area.",
      createdAt: "2026-12-05T10:00:00.000Z",
    },
  ],
  wishlist: [],
  promos: [
    {
      code: "WELCOME10",
      type: "PERCENT",
      value: 10,
      maxDiscount: 2000,
      minBookingAmount: 3000,
      active: true,
      description: "10% off up to ₹2,000 on stays above ₹3,000",
    },
    {
      code: "FLAT1000",
      type: "FLAT",
      value: 1000,
      maxDiscount: 1000,
      minBookingAmount: 6000,
      active: true,
      description: "Flat ₹1,000 off on bookings above ₹6,000",
    },
  ],
  loyaltyAccounts: {
    "arpita@example.com": {
      userEmail: "arpita@example.com",
      points: 1200,
      tier: "SILVER",
      history: [],
    },
  },
  auditLogs: [],
  notifications: [],
});

export const store = createInitialStore();

export function resetStore() {
  const fresh = createInitialStore();
  store.sellers = fresh.sellers;
  store.properties = fresh.properties;
  store.orders = fresh.orders;
  store.users = fresh.users;
  store.reviews = fresh.reviews;
  store.wishlist = fresh.wishlist;
  store.promos = fresh.promos;
  store.loyaltyAccounts = fresh.loyaltyAccounts;
  store.auditLogs = fresh.auditLogs;
  store.notifications = fresh.notifications;
}