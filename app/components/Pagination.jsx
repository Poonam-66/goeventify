"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination() {
  return (
    <div className="mt-14 flex items-center justify-center gap-3">
      <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-(--border) transition hover:border-(--secondary)">
        <ChevronLeft size={20} />
      </button>

      <button className="h-12 w-12 rounded-2xl bg-(--secondary) font-semibold text-white">
        1
      </button>

      <button className="h-12 w-12 rounded-2xl border border-(--border) transition hover:border-(--secondary)">
        2
      </button>

      <button className="h-12 w-12 rounded-2xl border border-(--border) transition hover:border-(--secondary)">
        3
      </button>

      <span className="px-2 text-gray-400">...</span>

      <button className="h-12 w-12 rounded-2xl border border-(--border) transition hover:border-(--secondary)">
        10
      </button>

      <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-(--border) transition hover:border-(--secondary)">
        <ChevronRight size={20} />
      </button>
    </div>
  );
}