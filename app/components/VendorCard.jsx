"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Star,
  MapPin,
  BadgeCheck,
  ShieldCheck,
  Lock,
  CircleCheckBig,
  MessageCircle,
  Eye,
} from "lucide-react";

export default function VendorCard({ vendor }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      {/* Top Section */}
      <div className="flex gap-6 p-6">
        {/* ================= Left Profile ================= */}
        <div className="flex flex-1 gap-4">
          {/* Profile Image */}
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-2 ring-orange-100">
            <Image
              src={vendor.profile}
              alt={vendor.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Profile Info */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-900">
                {vendor.name}
              </h2>

              {vendor.verified && (
                <BadgeCheck size={20} className="fill-blue-500 text-white" />
              )}
            </div>

            <p className="mt-1 inline-block rounded-full   py-1 text-sm  text-gray-600 w-fit">
              {vendor.category}
            </p>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center rounded-full bg-gray-100 px-3 py-1">
                <Star
                  size={15}
                  fill="#FACC15"
                  className="mr-1 text-yellow-500"
                />

                <span className="font-semibold">{vendor.rating}</span>

                <span className="ml-1 text-gray-500">({vendor.reviews})</span>
              </div>
            </div>

            <div className="mt-2 flex items-center text-gray-500">
              <MapPin size={16} />
              <span className="">{vendor.location}</span>
            </div>
          </div>
        </div>

        {/* ================= Gallery ================= */}

        <div className="relative">
          {/* Favourite */}

          <button className="absolute -top-2 -right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg hover:bg-red-50">
            <Heart size={18} />
          </button>

          <div className="grid h-40 w-52 grid-cols-2 gap-2 overflow-hidden rounded-2xl">
            <div className="relative row-span-2">
              <Image
                src={vendor.gallery[0]}
                alt=""
                fill
                className="rounded-l-2xl object-cover transition duration-500 hover:scale-110"
              />
            </div>

            {[1, 2, 3].map((i) => (
              <div key={i} className="  relative overflow-hidden rounded-xl">
                <Image
                  src={vendor.gallery[i]}
                  alt=""
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-200 px-6 py-2">
        {/* Left Side */}
        <div className="mt-1 flex flex-wrap items-center gap-6 ">
          {/* Verified */}
          <div className="flex items-center gap-2 rounded-4xl border border-gray-100 bg-gray-50 px-2 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
              <ShieldCheck size={18} className="text-green-600" />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900">Verified</p>

              <p className="text-xs text-gray-500">Trusted Business</p>
            </div>
          </div>

          {/* Privacy */}
          <div className="flex items-center gap-2 rounded-4xl border border-gray-100 bg-gray-50 px-2 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
              <Lock size={18} className="text-blue-600" />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900">
                Privacy Protected
              </p>

              <p className="text-xs text-gray-500">Safe Communication</p>
            </div>
          </div>

          {/* Active */}
          <div className="flex items-center gap-2 rounded-4xl border border-gray-100 bg-gray-50 px-2 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
              <CircleCheckBig size={18} className="text-orange-600" />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900">Active</p>

              <p className="text-xs text-gray-500">Replies Quickly</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex gap-3">
          <Link
            href={`/vendor/${vendor.id}`}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-2 font-semibold transition hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600"
          >
            <Eye size={18} />
            View Profile
          </Link>

          <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 font-semibold text-white shadow-lg transition hover:scale-[1.02]">
            <MessageCircle size={18} />
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}
