import { Property } from "@/types/travel";

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: "prop-goa-01",
    name: "Azure Bay Beachfront Resort",
    city: "Goa",
    country: "India",
    address: "Candolim Beach Road, North Goa 403515",
    rating: 4.8,
    reviewCount: 412,
    propertyType: "Resort",
    description:
      "Oceanfront luxury retreat featuring infinity pools, private beach cabanas, and coastal dining.",
    highlights: ["Private Beach", "Infinity Pool", "Airport Shuttle", "Free Wi-Fi"],
    rooms: [
      {
        id: "room-goa-deluxe",
        name: "Ocean View Deluxe Suite",
        maxGuests: 3,
        basePricePerNight: 7500,
        availableRooms: 6,
        amenities: ["Sea Balcony", "King Bed", "Breakfast Included"],
        cancellationPolicy: "FREE_CANCELLATION",
      },
      {
        id: "room-goa-villa",
        name: "Private Plunge Pool Villa",
        maxGuests: 4,
        basePricePerNight: 14500,
        availableRooms: 2,
        amenities: ["Private Pool", "Butler Service", "Living Lounge"],
        cancellationPolicy: "PARTIAL_REFUND",
      },
    ],
  },
  {
    id: "prop-jaipur-02",
    name: "Rajwada Heritage Haveli",
    city: "Jaipur",
    country: "India",
    address: "Amer Fort Road, Jaipur, Rajasthan 302002",
    rating: 4.7,
    reviewCount: 289,
    propertyType: "Boutique",
    description:
      "Restored 19th-century sandstone haveli with courtyard folk evenings and rooftop Aravalli views.",
    highlights: ["Heritage Courtyard", "Rooftop Dining", "Spa & Ayurveda", "Valet Parking"],
    rooms: [
      {
        id: "room-jai-royal",
        name: "Royal Courtyard Room",
        maxGuests: 2,
        basePricePerNight: 5200,
        availableRooms: 8,
        amenities: ["Jharokha Window", "Queen Bed", "Welcome Drink"],
        cancellationPolicy: "FREE_CANCELLATION",
      },
      {
        id: "room-jai-maharaja",
        name: "Maharaja Terrace Suite",
        maxGuests: 4,
        basePricePerNight: 11200,
        availableRooms: 3,
        amenities: ["Private Terrace", "Jacuzzi", "Breakfast & Dinner"],
        cancellationPolicy: "NON_REFUNDABLE",
      },
    ],
  },
  {
    id: "prop-manali-03",
    name: "Deodar Mist Alpine Lodge",
    city: "Manali",
    country: "India",
    address: "Old Manali Pine Ridge, Himachal Pradesh 175131",
    rating: 4.6,
    reviewCount: 198,
    propertyType: "Hotel",
    description:
      "Warm cedar-wood mountain sanctuary overlooking snow-clad Pir Panjal peaks and apple orchards.",
    highlights: ["Mountain View", "Heated Floors", "Bonfire Deck", "Trek Desk"],
    rooms: [
      {
        id: "room-man-pine",
        name: "Pine Valley Attic Room",
        maxGuests: 2,
        basePricePerNight: 4400,
        availableRooms: 5,
        amenities: ["Panoramic Window", "Room Heater", "Free Wi-Fi"],
        cancellationPolicy: "FREE_CANCELLATION",
      },
    ],
  },
  {
    id: "prop-munnar-04",
    name: "Cardamom Hills Tea Estate Villa",
    city: "Munnar",
    country: "India",
    address: "Lockhart Gap Estate, Munnar, Kerala 685612",
    rating: 4.9,
    reviewCount: 340,
    propertyType: "Villa",
    description:
      "Private colonial estate bungalows nestled inside misty tea plantations with guided estate walks.",
    highlights: ["Tea Plantation Walk", "Private Chef", "Fireplace", "Eco Certified"],
    rooms: [
      {
        id: "room-mun-bungalow",
        name: "Planter's Mist Bungalow",
        maxGuests: 4,
        basePricePerNight: 9800,
        availableRooms: 4,
        amenities: ["2 Bedrooms", "Verandah", "All Meals Included"],
        cancellationPolicy: "PARTIAL_REFUND",
      },
    ],
  },
];

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffMs = end.getTime() - start.getTime();
  if (Number.isNaN(diffMs) || diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}