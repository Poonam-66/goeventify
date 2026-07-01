"use client";

import { SlidersHorizontal } from "lucide-react";

export default function SortBar() {
  return (
    <div className="mb-8 mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-(--border) bg-white p-5 shadow-sm md:flex-row md:items-center">
      <div>
        <h2 className="text-2xl font-bold text-(--primary)">
          128 Vendors Found
        </h2>

        <p className="mt-1 text-gray-500">
          Showing verified event vendors near your location
        </p>
      </div>

      <div className="flex items-center gap-3">
        <SlidersHorizontal
          size={20}
          className="text-(--secondary)"
        />

        <select className="rounded-2xl border border-(--border) px-5 py-3 outline-none focus:border-(--secondary)">
          <option>Recommended</option>
          <option>Top Rated</option>
          <option>Newest</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}