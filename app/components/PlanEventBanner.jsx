"use client";

import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  PartyPopper,
} from "lucide-react";

export default function PlanEventBanner() {
  return (
    <section className="relative overflow-hidden rounded-4xl border border-orange-200 bg-gradient-to-r from-orange-50 via-white to-orange-100 p-6 shadow-sm">
      {/* Background Blur */}
      <div className="absolute -left-10 -top-10 h-52 w-52 rounded-full bg-orange-300/20 blur-3xl" />
      <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-pink-300/20 blur-3xl" />

      {/* Floating Icons */}
      <PartyPopper className="absolute right-10 top-8 rotate-12 text-orange-200" size={70} />
      <Sparkles className="absolute right-40 bottom-8 text-pink-200" size={42} />

      <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">
        {/* Left */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-(--secondary)">
            <CalendarHeart size={18} />
            Free Event Planning
          </div>

          <h2 className="mt-5 text-3xl font-black leading-tight text-(--primary)">
            Tell us about your event
            <span className="block text-(--secondary)">
              We'll find the perfect vendors.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-md leading-8 text-gray-600">
            Skip searching hundreds of vendors. Share your event details once
            and receive recommendations from trusted photographers,
            decorators, caterers, venues and more.
          </p>

          {/* Features */}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              "100% Free Service",
              "Verified Vendors",
              "Receive Multiple Quotes",
              "Instant WhatsApp Support",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-4xl bg-(--primary) px-2 py-2 shadow-sm"
              >
                <CheckCircle2
                  size={20}
                  className="text-white"
                />

                <span className="font-medium text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right CTA */}

        <div className="relative">
          {/* Floating Card */}

          <div className="w-[300px] h-[390px] rounded-[30px] border border-orange-100 bg-white p-7 shadow-2xl">
            <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-3xl bg-(--primary)">
              <Sparkles
                size={36}
                className="text-white"
              />
            </div>

            <h3 className="mt-6 text-center text-2xl font-bold text-(--primary)">
              Plan My Event
            </h3>

            <p className="mt-3 text-center leading-7 text-gray-500">
              Answer a few quick questions and let GoEventify recommend the
              best vendors near you.
            </p>

            <Link
              href="/plan-event"
              className="mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-(--secondary) text-lg font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Start Planning
              <ArrowRight size={20} />
            </Link>

            <p className="mt-5 text-center text-sm text-gray-400">
              Takes less than 2 minutes ✨
            </p>
          </div>

          {/* Floating Badge */}

          <div className="absolute -left-8 top-10 rounded-2xl bg-white px-5 py-3 shadow-xl">
            <p className="text-2xl font-black text-(--secondary)">
              5K+
            </p>

            <p className="text-xs text-gray-500">
              Trusted Vendors
            </p>
          </div>

          <div className="absolute bottom-80 -right-5 rounded-2xl bg-(--secondary) px-6 py-2 text-center text-white shadow-xl">
            <p className="text-2xl font-bold">
              FREE
            </p>

            <p className="text-xs">
              Event Planning
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}