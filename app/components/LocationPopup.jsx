"use client";

import { useEffect, useState } from "react";
import { MapPin, X } from "lucide-react";

export default function LocationPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleAllow = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("Latitude:", position.coords.latitude);
        console.log("Longitude:", position.coords.longitude);

        setShow(false);
      },
      (error) => {
        console.log(error);
      }
    );
  };

  if (!show) return null;

  return (
    <div className="fixed left-6 top-52 z-[100] animate-[slideIn_.5s_ease]">
      <div className="relative w-60 overflow-hidden rounded-3xl border border-(--border) bg-white shadow-2xl">
        {/* Top Accent */}
        <div className="h-2 bg-(--secondary)" />

        {/* Close Button */}
        <button
          onClick={() => setShow(false)}
          className="absolute right-4 top-4 text-gray-400 transition hover:text-gray-600"
        >
          <X size={18} />
        </button>

        <div className="p-5">
          {/* Icon */}
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100">
            <MapPin size={28} className="text-(--secondary)" />
          </div>

          <h3 className="text-lg font-bold text-(--primary)">
            Find vendors near you
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Share your location to discover photographers, decorators,
            caterers and venues available around you.
          </p>

          <div className="mt-5 flex gap-3">
            <button
              onClick={handleAllow}
              className="rounded-full bg-(--secondary) px-5 py-1 text-sm font-semibold text-white transition hover:scale-105"
            >
              Allow Location
            </button>

            <button
              onClick={() => setShow(false)}
              className="rounded-full border border-(--border) px-5 py-1 text-sm font-medium text-(--primary)"
            >
              Later
            </button>
          </div>
        </div>

        {/* Speech Bubble Arrow */}
        <div className="absolute -top-3 left-10 h-6 w-6 rotate-45 border-l border-t border-(--border) bg-white" />
      </div>
    </div>
  );
}