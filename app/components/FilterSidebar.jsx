"use client";

import { useState } from "react";
import { SlidersHorizontal, Star } from "lucide-react";

export default function FilterSidebar() {
  const [events, setEvents] = useState("Any");

  return (
    <aside className="sticky top-34  h-fit  border border-(--border) bg-white p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-xl bg-orange-50">
            <SlidersHorizontal
              size={14}
              className="text-(--secondary)"
            />
          </div>

          <h2 className="text-xl font-bold text-(--primary)">
            Filters
          </h2>
        </div>

        <button className="text-sm  text-(--secondary)">
          Clear all
        </button>
      </div>

      {/* Rating */}
      <div className="mt-8 border-t border-gray-200 pt-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
          Minimum Rating
        </h3>

        <div className="space-y-2  ">
          {[
            { label: "5 star", stars: 5, count: 1 },
            { label: "4+ star", stars: 4, count: 2 },
            { label: "3+ star", stars: 3, count: 2 },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center justify-between font-extralight  "
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 accent-orange-500"
                />

                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill={
                        star <= item.stars
                          ? "#F59E0B"
                          : "transparent"
                      }
                      className={
                        star <= item.stars
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>

                <span className="text-sm text-(--primary)">
                  {item.label}
                </span>
              </div>

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-sm font-extralight text-gray-500">
                {item.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Trust */}
      <div className="mt-8 border-t border-gray-200 pt-4">
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-500">
          Trust & Verification
        </h3>

        <div className="space-y-3">
          {[
            {
              label: "Verified vendors",
              count: 10,
            },
            {
              label: "Premium plan",
              count: 0,
            },
            {
              label: "Replies in <2 hrs",
              count: 2,
              orange: true,
            },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 accent-orange-500"
                />

                <span
                  className={`text-sm ${
                    item.orange
                      ? "text-(--secondary)"
                      : "text-(--primary)"
                  }`}
                >
                  {item.label}
                </span>
              </div>

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-sm font-extralight text-gray-500">
                {item.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="mt-8 border-t border-gray-200 pt-4">
        <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-gray-500">
          Events Completed
        </h3>

        <div className="flex flex-wrap gap-3">
          {[
            "Any",
            "20+ events",
            "50+ events",
            "100+ events",
          ].map((item) => (
            <button
              key={item}
              onClick={() => setEvents(item)}
              className={`rounded-full border px-3 py-1 font-medium transition ${
                events === item
                  ? "border-(--secondary) bg-orange-50 text-(--secondary)"
                  : "border-gray-300 text-gray-600 hover:border-(--secondary)"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}