"use client";

import { useEffect, useState } from "react";
import LocationPopup from "../components/LocationPopup";

const images = ["/hero1.jpeg", "/hero2.jpeg", "/hero3.jpeg", "/hero4.jpeg"];

export default function HeroMain() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  

  return (
    <section className="relative h-[550px] overflow-hidden w-full">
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
      <div className="relative z-10 flex h-full items-center justify-center ">
        <div className="max-w-5xl px-6 text-center text-white">
          {/* Badge */}
          <p className="mx-auto mb-6 inline-block rounded-full bg-white/30 px-6 py-2 text-sm font-semibold">
           Your Trusted Event Partner.
          </p>

          {/* Heading */}
          <h1 className="mt-6 text-5xl font-black leading-tight md:text-6xl">
        Find The Best
        <span className="block text-(--secondary)">
          Vendors
        </span>
        For Your Special Events
      </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-200">
            Discover photographers, decorators, caterers, venues and
            entertainment for weddings, birthdays and corporate events.
          </p>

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
