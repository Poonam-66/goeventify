"use client";

import Image from "next/image";

const services = [
  {
    title: "Catering",
    vendors: "10 vendors nearby",
    image:
      "https://i.pinimg.com/1200x/73/f8/a9/73f8a962194665f8ff4a72d0267f0fff.jpg",
  },
  {
    title: "Decoration",
    vendors: "8 vendors nearby",
    image:
      "https://i.pinimg.com/736x/b9/8e/37/b98e37a3d0b92d9b182faa44c2035291.jpg",
  },
  {
    title: "Photography",
    vendors: "5 vendors nearby",
    image:
      "https://i.pinimg.com/1200x/0f/b5/01/0fb501f75fcb6051fa16bea068b61319.jpg",
  },
  {
    title: "Music & DJ",
    vendors: "4 vendors nearby",
    image:
      "https://i.pinimg.com/1200x/d7/37/9a/d7379ab43f9ad27947b1aaa1bad84936.jpg",
  },
  {
    title: "Florists",
    vendors: "2 vendors nearby",
    image:
      "https://i.pinimg.com/736x/16/7d/6a/167d6a64f9e14bac9f032f14468d4f4d.jpg",
  },
  {
    title: "Transport",
    vendors: "7 vendors nearby",
    image:
      "https://i.pinimg.com/1200x/f0/e4/2e/f0e42e4291bdd38815ea80b82a73989a.jpg",
  },
  {
    title: "Venues",
    vendors: "2 vendors nearby",
    image:
      "https://i.pinimg.com/1200x/0c/30/d1/0c30d14917100763f9d3ae721a87f00a.jpg",
  },
  {
    title: "Bakery & Sweets",
    vendors: "5 vendors nearby",
    image:
      "https://i.pinimg.com/736x/58/59/92/5859927f98b83d6b0fc53401723c32f7.jpg",
  },
];

export default function Services() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full bg-(--secondary) px-5 py-2 text-sm font-semibold text-white">
            What are you looking for?
          </span>

          <h2 className="mt-5 text-4xl font-bold text-(--primary)">
            Our Services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Browse by service category and find the perfect vendor near you.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="group overflow-hidden w-[250px] rounded-[32px] border border-(--border) bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* Image - Half Card */}
              <div className="relative h-50 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Title */}
                <div className="absolute bottom-5 left-5">
                  <h3 className="text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-3">
                <p className="text-gray-600">
                  {service.vendors}
                </p>

                <button className="mt-3 text-center flex items-center gap-2 font-semibold text-(--secondary) transition">
                  Explore
                  <span className="transition duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}