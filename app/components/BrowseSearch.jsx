"use client";

import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
} from "lucide-react";

export default function BrowseSearch() {
  const [location, setLocation] = useState("Indore");
  const [date, setDate] = useState("");

  const categories = [
    "Wedding",
    "Birthday",
    "Photography",
    "Catering",
    "Decoration",
    "DJ",
    "Venue",
    "Makeup Artist",
  ];

  return (
    <section className="top-[134px]  bg-white border-b border-(--border)">
      <div className="mx-auto max-w-7xl px-6 py-6">

        {/* Heading */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-(--secondary)">
              <Sparkles size={16} />
              Explore Vendors
            </span>

            <h2 className="mt-3 text-4xl font-black text-(--primary)">
              Discover the Perfect Vendor
            </h2>

            <p className="mt-2 text-gray-500">
              Browse verified vendors near your location and compare the best
              services for your event.
            </p>
          </div>

          {/* Filter Box */}

          <div className="flex flex-wrap gap-4">

            {/* Location */}

            <button className="group flex h-14 items-center gap-3 rounded-2xl border border-(--border) bg-white px-5 shadow-sm transition hover:border-(--secondary) hover:shadow-lg">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                <MapPin
                  size={18}
                  className="text-(--secondary)"
                />
              </div>

              <div className="text-left">
                <p className="text-xs text-gray-400">
                  Location
                </p>

                <p className="font-semibold text-(--primary)">
                  {location}
                </p>
              </div>

              <ChevronDown size={18} />

            </button>

            {/* Date */}

            <div className="flex h-14 items-center gap-3 rounded-2xl border border-(--border) bg-white px-5 shadow-sm transition hover:border-(--secondary) hover:shadow-lg">

              <CalendarDays
                size={18}
                className="text-(--secondary)"
              />

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="outline-none"
              />

            </div>

            {/* Filter */}

            <button className="flex h-14 items-center gap-3 rounded-2xl bg-(--secondary) px-6 font-semibold text-white shadow-lg transition hover:scale-105">

              <SlidersHorizontal size={18} />

              Filters

            </button>

          </div>
        </div>

        {/* Categories */}

        <div className="mt-8 flex flex-wrap gap-3">

          {categories.map((item) => (
            <button
              key={item}
              className="rounded-full border border-(--border) bg-white px-5 py-2.5 text-sm font-medium text-(--primary) shadow-sm transition duration-300 hover:-translate-y-1 hover:border-(--secondary) hover:bg-orange-50 hover:text-(--secondary)"
            >
              {item}
            </button>
          ))}

        </div>

      </div>
    </section>
  );
}