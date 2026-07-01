// src/layout/Footer.jsx

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-3xl font-bold text-white"
            >
              GoEventify
            </Link>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Discover and book the best vendors for weddings, birthdays,
              corporate events, and every special occasion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/browse" className="hover:text-white">
                  Browse
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Vendors */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Vendors
            </h3>

            <ul className="space-y-3">
              <li>
                <Link href="/vendors" className="hover:text-white">
                  Find Vendors
                </Link>
              </li>
              <li>
                <Link href="/vendors/photographers" className="hover:text-white">
                  Photographers
                </Link>
              </li>
              <li>
                <Link href="/vendors/decorators" className="hover:text-white">
                  Decorators
                </Link>
              </li>
              <li>
                <Link href="/vendors/caterers" className="hover:text-white">
                  Caterers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Contact
            </h3>

            <p className="text-sm text-gray-400">
             Office : Dadda Nagar Near Katangi By Pass, Jabalpur, Madhya Pradesh
            </p>

            <p className="mt-3 text-sm text-gray-400">
             Email : support@goeventify.com
            </p>

            <p className="mt-3 text-sm text-gray-400">
             Phone : +91 9201347033
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} GoEventify. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}