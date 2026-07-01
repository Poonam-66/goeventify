"use client";

import { useEffect, useState } from "react";
import LocationPopup from "../components/LocationPopup";

const images = ["/hero1.jpeg", "/hero2.jpeg", "/hero3.jpeg", "/hero4.jpeg"];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  

  return (
    <section className="relative h-[650px] overflow-hidden w-full">
      <LocationPopup />
      {/* Background Images */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${img})`,
          }}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="max-w-5xl px-6 text-center text-white">
          {/* Badge */}
          <p className="mx-auto mb-6 inline-block rounded-full bg-white px-6 py-2 text-lg font-medium text-(--primary)">
            🎉 Plan Perfect. Celebrate Better.
          </p>

          {/* Heading */}
          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Find The Best Vendors For Your Special Events
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-200">
            Discover photographers, decorators, caterers, venues and
            entertainment for weddings, birthdays and corporate events.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-12 max-w-3xl rounded-full bg-white p-2 shadow-2xl">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              {/* Vendor Search */}
              <div className="flex flex-1 items-center gap-3 px-2 py-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
                  />
                </svg>

                <input
                  type="text"
                  placeholder="Search photographers, caterers, decorators..."
                  className="w-full bg-transparent text-gray-700 outline-none placeholder:text-gray-600"
                />
              </div>

              {/* Search Button */}
              <button className="rounded-full bg-(--secondary) px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105">
                Search
              </button>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-sm">
              📸 Photographers
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-sm">
              🎂 Caterers
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-sm">
              🏛️ Venues
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-sm">
              🌸 Decorators
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-sm">
              🎵 DJs
            </span>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 w-3 rounded-full transition-all ${
              currentIndex === index ? "bg-orange-500 w-8" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
