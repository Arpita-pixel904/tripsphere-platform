"use client";

import { useState } from "react";
import { INITIAL_PROPERTIES } from "@/data/mockProperties";
import { Property } from "@/types/travel";

export default function PropertyManagerPortal() {
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [selectedPropertyId, setSelectedPropertyId] = useState(INITIAL_PROPERTIES[0].id);
  const [statusMessage, setStatusMessage] = useState("");

  const activeProperty = properties.find((p) => p.id === selectedPropertyId)!;

  const updateRoomInventory = (roomId: string, delta: number, newPrice?: number) => {
    setProperties((prev) =>
      prev.map((prop) => {
        if (prop.id !== selectedPropertyId) return prop;
        return {
          ...prop,
          rooms: prop.rooms.map((room) => {
            if (room.id !== roomId) return room;
            return {
              ...room,
              availableRooms: Math.max(0, room.availableRooms + delta),
              basePricePerNight: newPrice !== undefined ? Math.max(1000, newPrice) : room.basePricePerNight,
            };
          }),
        };
      })
    );
    setStatusMessage("Inventory & rate plan updated for live distribution.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Property Manager Portal</h1>
          <p className="text-sm text-slate-600">
            Adjust room allotment, nightly base rates, and inspect active cancellation policies.
          </p>
        </div>

        <select
          aria-label="Select Managed Property"
          value={selectedPropertyId}
          onChange={(e) => {
            setSelectedPropertyId(e.target.value);
            setStatusMessage("");
          }}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900"
        >
          {properties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.city})
            </option>
          ))}
        </select>
      </div>

      {statusMessage && (
        <div className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
          {statusMessage}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Room Category</th>
              <th className="px-5 py-3.5">Max Occupancy</th>
              <th className="px-5 py-3.5">Base Nightly Rate (₹)</th>
              <th className="px-5 py-3.5">Available Inventory</th>
              <th className="px-5 py-3.5">Quick Allotment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {activeProperty.rooms.map((room) => (
              <tr key={room.id}>
                <td className="px-5 py-4 font-semibold text-slate-900">{room.name}</td>
                <td className="px-5 py-4 text-slate-600">{room.maxGuests} Guests</td>
                <td className="px-5 py-4">
                  <input
                    aria-label={`Rate for ${room.name}`}
                    type="number"
                    step={500}
                    value={room.basePricePerNight}
                    onChange={(e) =>
                      updateRoomInventory(room.id, 0, Number(e.target.value))
                    }
                    className="w-28 rounded-lg border border-slate-300 px-2.5 py-1 text-sm"
                  />
                </td>
                <td className="px-5 py-4 font-bold text-indigo-700">
                  {room.availableRooms} rooms
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateRoomInventory(room.id, -1)}
                      className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-bold hover:bg-slate-100"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => updateRoomInventory(room.id, 1)}
                      className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-bold hover:bg-slate-100"
                    >
                      +1
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}