import Image from "next/image";
import Link from "next/link";
import { User } from "lucide-react";

const vendors = [
  {
    id: 1,
    name: "Sonam Garden & Banquet",
    image:
      "https://i.pinimg.com/736x/34/da/e2/34dae2b1c9a2c38bfdc18bbb5a414149.jpg",
    location: "Dehri Khurd, Jabalpur",
    rating: 5.0,
    reviews: 12,
    categories: ["Wedding Venue", "Banquet Hall"],
  },
  {
    id: 2,
    name: "Sharma Sweets & Catering",
    image:
      "https://i.pinimg.com/736x/0b/1d/4a/0b1d4a5302d62528bc9fd4801dc101a7.jpg",
    location: "Napier Town, Jabalpur",
    rating: 4.5,
    reviews: 18,
    categories: ["Catering & Food", "Wedding Catering"],
  },
  {
    id: 3,
    name: "Nishant Bridal Collection",
    image:
      "https://i.pinimg.com/736x/39/20/21/39202174545c29bfbdb0bb981ed6e766.jpg",
    location: "Agasaud, Jabalpur",
    rating: 4.2,
    reviews: 9,
    categories: ["Bridal Wear", "Fashion & Accessories"],
  },
  {
    id: 4,
    name: "Royal Wedding Planner",
    image:
      "https://i.pinimg.com/1200x/65/4e/c0/654ec05072cc43020ff39639eeb0af6f.jpg",
    location: "Gwalior, Madhya Pradesh",
    rating: 4.8,
    reviews: 26,
    categories: ["Wedding Planner", "Decoration & Events"],
  },
];

export default function TopRatedVendors() {
  return (
    <section className="bg-orange-50/40 py-20 w-full">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-medium text-orange-500">
              Active vendors near you
            </p>

            <h2 className="mt-2 text-4xl font-black text-gray-900">
              Top-rated vendors near you
            </h2>
          </div>

          <Link
            href="/vendors"
            className="rounded-full border border-orange-200 px-5 py-2 font-medium text-orange-500 transition hover:bg-orange-500 hover:text-white"
          >
            View all vendors
          </Link>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {vendors.map((vendor) => (
            <div
              key={vendor.id}
              className="group overflow-hidden rounded-[30px] border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* Cover */}
              <div className="relative h-24 bg-(--primary)">
                <div className="absolute -bottom-10 left-6 flex justify-center items-center gap-25">
                  <Image
                    src={vendor.image}
                    alt={vendor.name}
                    width={80}
                    height={80}
                    className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-lg"
                  />

                   <div >
                  <div className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-(--primary)">
                    ⭐
                {vendor.rating}
                  </div>
                  <p className="mt-3 text-sm text-gray-400">
                    {vendor.reviews} review
                    {vendor.reviews > 1 ? "s" : ""}
                  </p>
                </div>
                </div>

               
              </div>

              {/* Content */}
              <div className="px-6 pb-6 pt-14">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="line-clamp-1 text-lg font-bold text-gray-900">
                      {vendor.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {vendor.location}
                    </p>
                  </div>
                </div>

                {/* Categories */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {vendor.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full bg-background px-3 py-1 text-xs font-medium text-gray-600"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-6 flex gap-3">
                  <Link
                    href={`/vendors/${vendor.id}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-(--border) py-2 text-center font-medium text-gray-600 transition hover:bg-(--primary) hover:text-white"
                  >
                    <User size={18} />
                    <span>Profile</span>
                  </Link>

                  <Link
                    href="/login"
                    className="flex-1 rounded-full bg-(--secondary) py-2 text-center font-medium text-white transition hover:bg-black"
                  >
                    Login
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
