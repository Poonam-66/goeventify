"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse", href: "/browse" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-(--border) bg-white shadow-sm">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/web logo.png"
            alt="GoEventify"
            width={220}
            height={70}
            priority
            className="h-14 w-auto"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" &&
                pathname.startsWith(link.href));

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative font-medium transition duration-300 ${
                  isActive
                    ? "text-(--secondary)"
                    : "text-(--primary) hover:text-(--secondary)"
                }`}
              >
                {link.name}

                <span
                  className={`absolute -bottom-2 left-0 h-[3px] rounded-full bg-(--secondary) transition-all duration-300 ${
                    isActive
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right Side */}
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

        {/* Mobile Menu Button */}
        <button className="md:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 text-(--primary)"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
}