import Link from "next/link";
import { MapPin, Star, Users } from "lucide-react";
import { Property } from "@/types/travel";

interface PropertyCardProps {
  property: Property;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export default function PropertyCard({
  property,
  checkIn,
  checkOut,
  guests,
}: PropertyCardProps) {
  const lowestPrice = Math.min(
    ...property.rooms.map((r) => r.basePricePerNight)
  );
  const totalAvailableRooms = property.rooms.reduce(
    (sum, r) => sum + r.availableRooms,
    0
  );

  const query = new URLSearchParams({
    checkIn,
    checkOut,
    guests: String(guests),
  }).toString();

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
            {property.propertyType}
          </span>
          <div className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{property.rating.toFixed(1)}</span>
            <span className="text-amber-600">({property.reviewCount})</span>
          </div>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900">
          {property.name}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          {property.city}, {property.country}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {property.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {property.highlights.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="flex items-center gap-1 text-xs text-emerald-700">
            <Users className="h-3.5 w-3.5" />
            {totalAvailableRooms} rooms left
          </p>
          <p className="mt-0.5 text-lg font-bold text-slate-900">
            ₹{lowestPrice.toLocaleString("en-IN")}
            <span className="text-xs font-normal text-slate-500"> / night</span>
          </p>
        </div>

        <Link
          href={`/properties/${property.id}?${query}`}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          View Rooms
        </Link>
      </div>
    </article>
  );
}