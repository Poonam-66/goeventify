"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, BadgeCheck, ArrowRight } from "lucide-react";

const sponsoredVendors = [
  {
    id: 1,
    name: "Royal Wedding Palace",
    category: "Wedding Venue",
    location: "Indore",
    rating: "4.9",
    coverImage: "https://i.pinimg.com/1200x/01/9c/fd/019cfd958cc1038b8960a95810036753.jpg",
    profileImage: "https://i.pinimg.com/736x/8a/7a/26/8a7a2694bd8d8f3190f95ebf583ffa95.jpg",
  },
  {
    id: 2,
    name: "Dream Caterers",
    category: "Catering",
    location: "Bhopal",
    rating: "4.8",
     coverImage: "https://i.pinimg.com/1200x/ad/a7/3f/ada73fd9dc790fec1137ea7245489503.jpg",
    profileImage: "https://i.pinimg.com/1200x/ad/a7/3f/ada73fd9dc790fec1137ea7245489503.jpg",
  },
  {
    id: 3,
    name: "Lens Studio",
    category: "Photography",
    location: "Ujjain",
    rating: "5.0",
     coverImage: "https://i.pinimg.com/1200x/ee/b2/ae/eeb2ae4d4a89c99a64bcf95c56cc3c42.jpg",
    profileImage: "https://i.pinimg.com/1200x/ad/a7/3f/ada73fd9dc790fec1137ea7245489503.jpg",
  },
  {
    id: 4,
    name: "Celebration Decor",
    category: "Decoration",
    location: "Indore",
    rating: "4.7",
    coverImage: "https://i.pinimg.com/736x/6b/1a/05/6b1a0507f6743c555a6b6290f933fd45.jpg",
    profileImage: "https://i.pinimg.com/736x/6b/1a/05/6b1a0507f6743c555a6b6290f933fd45.jpg",
  },
];

export default function SponsoredAds() {
  return (
    <section className="py-24 bg-white/20 w-full">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mb-14 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <span className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white )">
              ⭐ Sponsored Ads
            </span>

            <h2 className="mt-5 text-4xl font-bold text-(--primary)">
              Featured Vendors Near You
            </h2>

            <p className="mt-3 max-w-2xl text-gray-500">
              Discover premium vendors promoted on GoEventify. These businesses
              are verified and trusted by thousands of customers.
            </p>
          </div>

          <Link
            href="/vendors"
            className="flex items-center gap-2 font-semibold text-(--secondary) transition hover:gap-3"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {sponsoredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="group overflow-hidden rounded-[30px] border border-(--border) bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}

              {/* Header */}
              <div className="relative">
                {/* Cover Image */}
                <div className="relative h-36 overflow-hidden">
                  <Image
                    src={vendor.coverImage}
                    alt={vendor.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  {/* Sponsored Badge */}
                  <div className="absolute left-4 top-4 rounded-full bg-(--secondary) px-4 py-1 text-xs font-semibold text-white">
                    Sponsored
                  </div>

                  {/* Rating */}
                  <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-semibold text-(--primary)">
                    <Star
                      size={14}
                      fill="#F59E0B"
                      className="text-yellow-500"
                    />
                    {vendor.rating}
                  </div>
                </div>

                {/* Profile Image */}
                <div className="absolute -bottom-5 left-20 -translate-x-1/2">
                  <div className="rounded-full border-4 border-white shadow-xl">
                    <Image
                      src={vendor.profileImage}
                      alt={vendor.name}
                      width={90}
                      height={90}
                      className="h-20 w-20 rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Content */}

              <div className="p-6">
                <div className="flex items-center gap-2">
                  <h3 className="text-md font-bold text-(--primary)">
                    {vendor.name}
                  </h3>

                  <BadgeCheck size={22} className="text-blue-500" />
                </div>

                <p className="mt-2 text-gray-500">{vendor.category}</p>

                <div className="mt-4 flex items-center gap-2 text-gray-500">
                  <MapPin size={16} className="text-(--secondary)" />

                  {vendor.location}
                </div>

                <Link
                  href={`/vendors/${vendor.id}`}
                  className="mt-6 flex items-center justify-center rounded-2xl bg-(--primary) py-3 font-semibold text-white transition duration-300 hover:scale-[1.03]"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
