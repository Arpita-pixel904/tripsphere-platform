import { z } from "zod";

export const createSellerSchema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  contactEmail: z.string().email("Valid contact email is required"),
  city: z.string().min(2, "City is required"),
});

export const createPropertySchema = z.object({
  sellerId: z.string().min(1, "sellerId is required"),
  name: z.string().min(3, "Property name must be at least 3 characters"),
  city: z.string().min(2, "City is required"),
  country: z.string().min(2).default("India"),
  propertyType: z.enum(["Hotel", "Resort", "Villa", "Boutique"]),
  highlights: z.array(z.string()).default([]),
  rooms: z
    .array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(2),
        maxGuests: z.number().int().positive(),
        basePricePerNight: z.number().positive(),
        availableRooms: z.number().int().nonnegative(),
        cancellationPolicy: z
          .enum(["FREE_CANCELLATION", "PARTIAL_REFUND", "NON_REFUNDABLE"])
          .default("FREE_CANCELLATION"),
      })
    )
    .min(1, "At least one room type is required"),
});

export const createOrderSchema = z.object({
  propertyId: z.string().min(1),
  roomId: z.string().min(1),
  guestName: z.string().min(2, "Guest name is required"),
  guestEmail: z.string().email("Valid guest email is required"),
  checkIn: z.string().min(8),
  checkOut: z.string().min(8),
  guests: z.number().int().positive().max(10),
});

export const aiPromptSchema = z.object({
  query: z.string().min(3, "Query must be at least 3 characters"),
  maxBudget: z.number().positive().optional(),
  guests: z.number().int().positive().optional(),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["traveler", "manager", "admin"]).default("traveler"),
});

export const loginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});