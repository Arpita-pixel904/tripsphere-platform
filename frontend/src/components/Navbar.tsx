"use client";

import Link from "next/link";
import { Compass, CalendarCheck, Building2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-indigo-600">
          <Compass className="h-7 w-7" />
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              TripSphere
            </span>
            <span className="ml-2 hidden rounded bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 sm:inline-block">
              Stays & Reservations
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium text-slate-700">
          <Link
            href="/"
            className="rounded-lg px-3 py-1.5 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            Explore Stays
          </Link>
          <Link
            href="/account"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>My Trips</span>
          </Link>
          <Link
            href="/manager"
            className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-white transition hover:bg-slate-800"
          >
            <Building2 className="h-4 w-4" />
            <span>Property Portal</span>
          </Link>
          <Link
            href="/admin"
            className="rounded-lg px-3 py-1.5 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            Admin
          </Link>
          <Link
            href="/concierge"
            className="rounded-lg px-3 py-1.5 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            Concierge
          </Link>
        </nav>
      </div>
    </header>
  );
}