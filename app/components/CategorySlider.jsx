"use client";

import { useRef } from "react";
import {
  Camera,
  UtensilsCrossed,
  Flower2,
  Music2,
  Building2,
  CakeSlice,
  Car,
  Shirt,
  Gem,
  Clapperboard,
  PartyPopper,
  Mic2,
  Gift,
  Palette,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const categories = [
  {
    name: "Photography",
    icon: Camera,
    count: "125 Vendors",
  },
  {
    name: "Catering",
    icon: UtensilsCrossed,
    count: "98 Vendors",
  },
  {
    name: "Decoration",
    icon: Flower2,
    count: "76 Vendors",
  },
  {
    name: "Music & DJ",
    icon: Music2,
    count: "42 Vendors",
  },
  {
    name: "Venue",
    icon: Building2,
    count: "64 Vendors",
  },
  {
    name: "Cake & Bakery",
    icon: CakeSlice,
    count: "37 Vendors",
  },
  {
    name: "Transport",
    icon: Car,
    count: "51 Vendors",
  },
  {
    name: "Bridal Wear",
    icon: Shirt,
    count: "28 Vendors",
  },
  {
    name: "Jewellery",
    icon: Gem,
    count: "19 Vendors",
  },
  {
    name: "Videography",
    icon: Clapperboard,
    count: "56 Vendors",
  },
  {
    name: "Event Planner",
    icon: PartyPopper,
    count: "33 Vendors",
  },
  {
    name: "Anchor",
    icon: Mic2,
    count: "18 Vendors",
  },
  {
    name: "Return Gifts",
    icon: Gift,
    count: "21 Vendors",
  },
  {
    name: "Makeup Artist",
    icon: Palette,
    count: "44 Vendors",
  },
];

export default function CategorySlider() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -400,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 400,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-b border-(--border) bg-gradient-to-b from-white to-orange-50/20">
      <div className="relative mx-auto max-w-[1700px] px-8 py-2">
        {/* Left Arrow */}

        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-300 hover:scale-110 hover:bg-(--secondary) hover:text-white"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Categories */}

        <div
          ref={sliderRef}
          className="no-scrollbar flex gap-5 overflow-x-auto scroll-smooth px-16 py-3"
        >
          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                className="group relative min-w-[165px] overflow-hidden rounded-4xl border border-gray-100 bg-white p-2 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-(--secondary) hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
              >
                {/* Background Glow */}

                <div className="absolute -right-8 -top-8 h-10 w-10 rounded-full bg-orange-100 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />

                {/* Icon */}

                <div className="relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-(--secondary)">
                  <Icon
                    size={28}
                    className="text-(--secondary) transition-all duration-300 group-hover:text-white"
                  />
                </div>

                {/* Title */}

                <h3 className="relative z-10 mt-5 text-[15px] font-bold text-(--primary)">
                  {item.name}
                </h3>

                {/* Count */}

                <p className="relative z-10 mt-2 text-xs text-gray-500">
                  {item.count}
                </p>

                {/* Bottom Line */}

                <div className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full bg-(--secondary) transition-all duration-500 group-hover:w-20" />
              </button>
            );
          })}
        </div>

        {/* Right Arrow */}

        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-300 hover:scale-110 hover:bg-(--secondary) hover:text-white"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}