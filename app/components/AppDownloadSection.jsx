"use client";

import Image from "next/image";
import Link from "next/link";

export default function AppDownloadSection() {
  return (
    <section className="py-20  ">
      <div className="mx-auto max-w-7xl">
        <div
          className="relative overflow-hidden  h-150 bg-no-repeat bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/AppMockup.jpeg')",
          }}
        >
          

          {/* Gradient Blur */}
          <div className="absolute right-0  bottom-0 h-158 w-16 rounded-full bg-(--primary) blur-4xl" />
         
          <div className="absolute -left-20 top-10 h-150 w-36 rounded-full bg-(--primary) blur-4xl" />

          {/* Content */}
          <div className="relative z-10 grid items-center gap-18  px-8 py-20 md:grid-cols-2 lg:px-32 max-w-7xl">
            {/* Left */}
            <div className="text-(--primary)">
              <span className="rounded-full text-white bg-(--secondary) px-5 py-2 text-sm font-medium backdrop-blur-md">
                📱 Download the App
              </span>

              <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
                Find Event Vendors Anytime, Anywhere
              </h2>

              <p className="mt-4 max-w-xl text-md leading-8 text-gray-500">
                Download the GoEventify mobile app to discover nearby vendors,
                compare prices, chat instantly, receive quotations, and plan
                your perfect event—all from your phone.
              </p>

              {/* Features */}
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="text-white flex h-8 w-8 items-center justify-center rounded-full bg-orange-500">
                    ✓
                  </div>
                  <p>Find nearby trusted vendors</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-white flex h-8 w-8 items-center justify-center rounded-full bg-orange-500">
                    ✓
                  </div>
                  <p>Instant chat & quotations</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className=" text-white flex h-8 w-8 items-center justify-center rounded-full bg-orange-500">
                    ✓
                  </div>
                  <p>Manage all your events in one place</p>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex flex-wrap gap-4">
              
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-full bg-(--primary) px-8 py-2 text-white transition hover:scale-105"
                >
                  <span className="text-3xl">▶</span>

                  <div>
                    <p className="text-xs">GET IT ON</p>
                    <h4 className="font-bold">Google Play</h4>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Side */}
            <div className="relative flex justify-center">
              

              
          

              {/* Floating Card 1 */}
              <div className="absolute -left-6 top-20 rounded-2xl bg-white p-4 shadow-2xl">
                <p className="text-sm font-semibold text-(--primary)">
                  ⭐ 4.9 Rating
                </p>

                <p className="text-xs text-gray-500">
                  20k+ Happy Users
                </p>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute -right-8 bottom-16 rounded-2xl bg-white p-4 shadow-2xl">
                <p className="text-sm font-semibold text-(--primary)">
                  🎉 5000+
                </p>

                <p className="text-xs text-gray-500">
                  Vendors Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}