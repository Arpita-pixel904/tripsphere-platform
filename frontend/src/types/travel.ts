export interface RoomType {
  id: string;
  name: string;
  maxGuests: number;
  basePricePerNight: number;
  availableRooms: number;
  amenities: string[];
  cancellationPolicy: "FREE_CANCELLATION" | "PARTIAL_REFUND" | "NON_REFUNDABLE";
}

export interface Property {
  id: string;
  name: string;
  city: string;
  country: string;
  address: string;
  rating: number;
  reviewCount: number;
  propertyType: "Hotel" | "Resort" | "Villa" | "Boutique";
  description: string;
  highlights: string[];
  rooms: RoomType[];
}

export interface BookingRecord {
  id: string;
  bookingReference: string;
  propertyId: string;
  propertyName: string;
  roomId: string;
  roomName: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  totalAmount: number;
  status: "CONFIRMED" | "CANCELLED";
  createdAt: string;
}