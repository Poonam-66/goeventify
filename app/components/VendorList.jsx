"use client";

import VendorCard from "./VendorCard";

const vendors = [
  {
    id: 1,
    name: "Royal Wedding Studio",
    category: "Photography",
    location: "Indore",
    rating: "4.9",
    reviews: 124,
    services: 6,
    reply: "~30 mins",
    price: "₹15,000 onwards",
    featured: true,
    verified: true,

    profile: "https://i.pinimg.com/1200x/cb/f9/58/cbf958a59f2950ad7bc211ce50961166.jpg",

    gallery: [
      "https://i.pinimg.com/1200x/c3/e7/b9/c3e7b9bcd8d36bc658c9b5eb195a2611.jpg",
      "https://i.pinimg.com/1200x/2a/3c/fe/2a3cfe0566b66743d6969273ddebb709.jpg",
      "https://i.pinimg.com/736x/70/5a/e8/705ae8370cfb9c41534511e1661e753e.jpg",
      "https://i.pinimg.com/736x/76/80/3c/76803c8b4caac4f9b4fe2fa54ef047aa.jpg",
    ],
  },

  {
    id: 2,
    name: "Sharma Caterers",
    category: "Catering",
    location: "Bhopal",
    rating: "4.8",
    reviews: 92,
    services: 4,
    reply: "~1 hr",
    price: "₹850 / Plate",
    featured: false,
    verified: true,

    profile: "https://i.pinimg.com/1200x/be/6d/ff/be6dffd74b1b065cc6f88841339dbbad.jpg",

    gallery: [
      "https://i.pinimg.com/1200x/4b/3e/46/4b3e46ae72ef8f57949ec7064d3e3d50.jpg",
      "https://i.pinimg.com/736x/b8/a9/17/b8a917ad280c7fcac3ed2ead5c51bf82.jpg",
      "https://i.pinimg.com/736x/c1/a9/32/c1a9320edaeac652307ad3ffb6a46096.jpg",
      "https://i.pinimg.com/736x/3a/85/6b/3a856b61a8fb928fe315697d8bb7eb0f.jpg",
    ],
  },

  {
    id: 3,
    name: "Dream Decoration",
    category: "Decoration",
    location: "Ujjain",
    rating: "4.9",
    reviews: 71,
    services: 8,
    reply: "~45 mins",
    price: "₹25,000 onwards",
    featured: true,
    verified: true,

    profile: "https://i.pinimg.com/1200x/ed/6a/e9/ed6ae9e8e16362fe61ba02ffa1d877ca.jpg",

    gallery: [
      "https://i.pinimg.com/1200x/ad/15/d2/ad15d2b3da90d9fa60de9281328bf880.jpg",
      "https://i.pinimg.com/1200x/b2/da/9b/b2da9b20e872a42bb9e05045257b30fe.jpg",
      "/hero4.jpeg",
      "https://i.pinimg.com/736x/97/72/80/977280d984c431accc7db65e8b9f1315.jpg",
    ],
  },

  {
    id: 4,
    name: "DJ Beats",
    category: "Music & DJ",
    location: "Indore",
    rating: "4.7",
    reviews: 39,
    services: 3,
    reply: "~2 hrs",
    price: "₹12,000 onwards",
    featured: false,
    verified: true,

    profile: "/vendors/profile4.jpg",

    gallery: [
      "/vendors/gallery4-1.jpg",
      "/vendors/gallery4-2.jpg",
      "/vendors/gallery4-3.jpg",
      "/vendors/gallery4-4.jpg",
    ],
  },

  {
    id: 5,
    name: "Flower Magic",
    category: "Florist",
    location: "Dewas",
    rating: "5.0",
    reviews: 55,
    services: 4,
    reply: "~20 mins",
    price: "₹5,000 onwards",
    featured: false,
    verified: true,

    profile: "/vendors/profile5.jpg",

    gallery: [
      "/vendors/gallery5-1.jpg",
      "/vendors/gallery5-2.jpg",
      "/vendors/gallery5-3.jpg",
      "/vendors/gallery5-4.jpg",
    ],
  },

  {
    id: 6,
    name: "Luxury Venue",
    category: "Venue",
    location: "Indore",
    rating: "5.0",
    reviews: 188,
    services: 12,
    reply: "~15 mins",
    price: "₹60,000 onwards",
    featured: true,
    verified: true,

    profile: "/vendors/profile6.jpg",

    gallery: [
      "/vendors/gallery6-1.jpg",
      "/vendors/gallery6-2.jpg",
      "/vendors/gallery6-3.jpg",
      "/vendors/gallery6-4.jpg",
    ],
  },
];

export default function VendorList() {
  return (
    <section className="space-y-7">

      {/* Result Count */}

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-(--primary)">
            Explore Vendors
          </h2>

          <p className="mt-1 text-gray-500">
            128 trusted vendors available near you
          </p>
        </div>

        <div className="rounded-full bg-orange-50 px-5 py-2 text-sm font-semibold text-(--secondary)">
          Updated Today
        </div>

      </div>

      {/* Cards */}

      <div className="space-y-8">
        {vendors.map((vendor) => (
          <VendorCard
            key={vendor.id}
            vendor={vendor}
          />
        ))}
      </div>

    </section>
  );
}