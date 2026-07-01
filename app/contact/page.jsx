"use client";

import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Clock3,
  Send,
  MessageCircle,
  Users,
  Briefcase,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa6";

export default function ContactSection() {
  const socials = [
    {
      icon: FaFacebookF,
      href: "https://www.facebook.com/profile.php?id=61590089866580",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/go_eventify/",
    },
    {
      icon: FaYoutube,
      href: "https://www.youtube.com/@goeventify",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/919201347033",
    },
  ];
  return (
    <>
      {/* Hero */}

      <section
        className="relative h-[600px] overflow-hidden bg-cover bg-center py-28"
        style={{
          backgroundImage: "url('/contact-img.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-black/10" />

        <div className="relative mx-auto mt-20 max-w-7xl px-6 text-center text-white">
         
          <h1 className="mt-6 text-5xl font-black md:text-6xl">
            Let's Create Amazing
            <br />
            Events Together
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-200">
            Have questions? Looking for vendors? Want to partner with us? We're
            always here to help.
          </p>
        </div>
      </section>

      {/* Contact */}

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[420px_1fr]">
          {/* Left */}

          <div className="rounded-[30px] border border-(--border) bg-white p-10 shadow-sm">
            <h2 className="text-3xl font-black text-(--primary)">
              Get in Touch
            </h2>

            <p className="mt-3 text-gray-600">We'd love to hear from you.</p>

            <div className="mt-10 space-y-8">
              <div className="flex gap-5">
                <div className="rounded-2xl bg-orange-100 p-4">
                  <MapPin className="text-(--secondary)" />
                </div>

                <div>
                  <h4 className="font-bold">Office</h4>

                  <p className="text-gray-500">Dadda Nagar Near Katangi By Pass, Jabalpur, Madhya Pradesh</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="rounded-2xl bg-orange-100 p-4">
                  <Mail className="text-(--secondary)" />
                </div>

                <div>
                  <h4 className="font-bold">Email</h4>

                  <p className="text-gray-500">support@goeventify.com</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="rounded-2xl bg-orange-100 p-4">
                  <Phone className="text-(--secondary)" />
                </div>

                <div>
                  <h4 className="font-bold">Phone</h4>

                  <p className="text-gray-500">+91 9201347033</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="rounded-2xl bg-orange-100 p-4">
                  <Clock3 className="text-(--secondary)" />
                </div>

                <div>
                  <h4 className="font-bold">Working Hours</h4>

                  <p className="text-gray-500">
                    Mon - Sat
                    <br />
                    9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}

            <div className="mt-12 flex items-center gap-4">
              {socials.map((item, i) => {
                const Icon = item.icon;

                return (
                  <a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-(--primary) transition-all duration-300 hover:-translate-y-1 hover:bg-(--secondary) hover:text-white hover:shadow-xl"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Form */}

          <div className="rounded-[30px] border border-(--border) bg-white p-10 shadow-sm">
            <h2 className="text-3xl font-black text-(--primary)">
              Send us a Message
            </h2>

            <p className="mt-3 text-gray-500">
              Fill the form below and we'll get back within 24 hours.
            </p>

            <form className="mt-10 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <input
                  placeholder="Full Name"
                  className="rounded-2xl border border-gray-300 p-4 outline-none focus:border-orange-500"
                />

                <input
                  placeholder="Email Address"
                  className="rounded-2xl border border-gray-300 p-4 outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <input
                  placeholder="Phone Number"
                  className="rounded-2xl border border-gray-300 p-4 outline-none focus:border-orange-500"
                />

                <input
                  placeholder="Subject"
                  className="rounded-2xl border border-gray-300 p-4 outline-none focus:border-orange-500"
                />
              </div>

              <textarea
                rows={6}
                placeholder="Write your message..."
                className="w-full rounded-2xl border border-gray-300 p-4 outline-none focus:border-orange-500"
              />

              <button className="flex items-center gap-3 rounded-2xl bg-(--secondary) px-8 py-4 font-semibold text-white transition hover:scale-105">
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Help */}

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
          <div className="rounded-3xl border bg-white p-8 text-center shadow-sm">
            <Users className="mx-auto text-(--secondary)" size={40} />

            <h3 className="mt-5 text-xl font-bold">Looking for Vendors?</h3>

            <p className="mt-3 text-gray-500">
              Discover trusted local vendors near you.
            </p>

            <Link
              href="/browse"
              className="mt-6 inline-block font-semibold text-(--secondary)"
            >
              Browse Vendors →
            </Link>
          </div>

          <div className="rounded-3xl border bg-white p-8 text-center shadow-sm">
            <Briefcase className="mx-auto text-(--secondary)" size={40} />

            <h3 className="mt-5 text-xl font-bold">Become a Vendor</h3>

            <p className="mt-3 text-gray-500">
              Grow your business with GoEventify.
            </p>

            <Link
              href="/register"
              className="mt-6 inline-block font-semibold text-(--secondary)"
            >
              Register →
            </Link>
          </div>

          <div className="rounded-3xl border bg-white p-8 text-center shadow-sm">
            <MessageCircle className="mx-auto text-(--secondary)" size={40} />

            <h3 className="mt-5 text-xl font-bold">Business Partnership</h3>

            <p className="mt-3 text-gray-500">
              Partner with us for collaborations.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-block font-semibold text-(--secondary)"
            >
              Contact →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
