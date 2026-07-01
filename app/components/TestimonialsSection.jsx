"use client";

import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Priya Mehta",
    initials: "PM",
    event: "Wedding • 200 Guests",
    rating: 5,
    review:
      "Found our wedding caterer in under 10 minutes. The messaging is so clean, no spam calls, just direct conversation. The vendor was amazing!",
  },
  {
    id: 2,
    name: "Aniket Sharma",
    initials: "AS",
    event: "Birthday • 80 Guests",
    rating: 5,
    review:
      "Compared three photographers, read real reviews, and booked the best one without sharing my number first. Such a thoughtful experience!",
  },
  {
    id: 3,
    name: "Deepa Rathore",
    initials: "DR",
    event: "Corporate • 150 Guests",
    rating: 4,
    review:
      "The quote system is brilliant. Vendors send structured price cards right in the chat. Easy to compare without ten phone calls.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-24 w-full">
      <div className="mx-auto max-w-7xl px-3">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-(--primary) px-4 py-2 text-sm font-semibold text-white">
            ⭐ Trusted by Event Planners
          </span>

          <h2 className="mt-6 text-4xl font-black text-gray-900 md:text-5xl">
            What People Are Saying
          </h2>

          <p className="mt-4 text-lg text-gray-500">
            Real experiences from customers who found and booked their perfect
            event vendors on GoEventify.
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
  {reviews.map((review) => (
    <div
      key={review.id}
      className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-orange-50 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
    >
      {/* Decorative Glow */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-100/60 blur-3xl transition duration-500 group-hover:scale-125" />

      {/* Stars and Quote */}
      <div className="relative flex items-center justify-between">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < review.rating
                  ? "fill-yellow-400 text-yellow-500"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>

        <Quote className="h-5 w-5 text-(--primary)" />
      </div>

      {/* Review Text */}
      <p className="relative mt-4 flex-1 leading-7 text-gray-600">
        "{review.review}"
      </p>

      {/* User */}
      <div className="relative mt-8 flex items-center gap-4 border-t border-(--border) pt-5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-(--primary) font-bold text-white shadow-lg">
          {review.initials}
        </div>

        <div>
          <h3 className="font-bold text-gray-900">
            {review.name}
          </h3>

          <p className="text-sm text-gray-500">
            {review.event}
          </p>
        </div>
      </div>
    </div>
  ))}
</div>

        
      </div>
    </section>
  );
}