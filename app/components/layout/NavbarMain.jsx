"use client";
import Marquee from "react-fast-marquee";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search,Languages } from "lucide-react";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Browse",
    href: "/browse",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function NavbarMain() {
  const pathname = usePathname();

  return (
    <>
      {/* ================= Top News ================= */}

      <div className="border-b border-(--border) bg-[#faf7f3]">
        <div className="mx-auto flex h-10 w-full items-center justify-center gap-4 px-6 text-sm ">
          <div>
            <Marquee speed={45} gradient={false} pauseOnHover className="py-3">
              <span className="mx-10 font-semibold text-(--primary)">
                📢 New Wedding Vendors Added Every Day
              </span>

              <span className="mx-10 font-semibold text-(--secondary)">
                🎉 Book Vendors Directly — No Hidden Charges
              </span>

              <span className="mx-10 font-semibold text-pink-500">
                ⭐ Premium Vendor Registration Now Open
              </span>

              <span className="mx-10 font-semibold text-(--primary)">
                💬 AI Event Assistant is Live
              </span>

              <span className="mx-10 font-semibold text-(--secondary)">
                📍 Find Vendors Near You
              </span>
            </Marquee>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 bg-white shadow-md">
        {/* ================= Main Navbar ================= */}

        <div className="border-b border-(--border) bg-white">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
            {/* Logo */}

            <Link href="/">
              <Image
                src="/web logo.png"
                alt="GoEventify"
                width={210}
                height={70}
                className="h-16 w-auto"
              />
            </Link>

            {/* Search */}

            <div className="hidden w-[560px] lg:block">
              <div className="flex h-14 items-center rounded-full border border-gray-300 bg-white px-5 shadow-sm">
                <Search size={20} className="text-gray-500" />

                <input
                  type="text"
                  placeholder="Search vendors, venues, photographers..."
                  className="ml-3 w-full bg-transparent outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Right */}

            <div className="hidden items-center gap-4 md:flex">
              <Link
                href="/login"
                className="rounded-full border border-(--border) px-5 py-2.5 font-medium text-(--primary) transition duration-300 hover:border-(--secondary) hover:text-(--secondary)"
              >
                Login / Sign Up
              </Link>

              <Link
                href="/vendors"
                className="rounded-full bg-(--secondary) px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Find Vendors
              </Link>
            </div>
            <button className="group flex items-center gap-2 rounded-full border border-(--border) bg-white px-4 py-2.5 text-sm font-semibold text-(--primary) shadow-sm transition-all duration-300 hover:border-(--secondary) hover:bg-orange-50 hover:text-(--secondary)">
              <Languages
                size={18}
                className="transition group-hover:rotate-12"
              />

              <span>EN</span>

              <span className="text-gray-300">|</span>

              <span>हिं</span>
            </button>
          </div>
        </div>

        {/* ================= Bottom Menu ================= */}

        <nav className="bg-white">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-center gap-14">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group relative py-1 font-medium transition-all duration-300 ${
                    isActive
                      ? "text-(--secondary)"
                      : "text-(--primary) hover:text-(--secondary)"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute -bottom-2 left-0 h-[3px] rounded-full bg-(--secondary) transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </nav>
      </header>
    </>
  );
}
