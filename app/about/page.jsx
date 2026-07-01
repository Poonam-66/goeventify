"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Users,
  MapPin,
  User,
  Star,
  ShieldCheck,
  Search,
  MessageCircle,
  HeartHandshake,
  BadgeCheck,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "500+",
    label: "Vendors Listed",
  },
  {
    icon: MapPin,
    number: "50+",
    label: "Local Areas Covered",
  },
  {
    icon: User,
    number: "2K+",
    label: "Happy Users",
  },
  {
    icon: Star,
    number: "4.8★",
    label: "Average Rating",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Trust First",
    description:
      "Every vendor is verified before listing. Reviews and ratings help you choose confidently.",
  },
  {
    icon: MapPin,
    title: "Hyperlocal",
    description:
      "Discover trusted vendors near your location and connect with professionals serving your area.",
  },
  {
    icon: MessageCircle,
    title: "Fast & Simple",
    description:
      "Message vendors directly, receive quotations quickly and plan everything from one platform.",
  },
  {
    icon: HeartHandshake,
    title: "People Over Profit",
    description:
      "We help local businesses grow while making event planning easier for everyone.",
  },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Search Your Area",
    description:
      "Enter your city or pincode to discover photographers, decorators, caterers and more nearby.",
  },
  {
    number: "02",
    icon: BadgeCheck,
    title: "Compare & Shortlist",
    description:
      "Browse portfolios, verified reviews and ratings before choosing your favourite vendors.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Message Directly",
    description:
      "Connect with vendors instantly, discuss your requirements and receive quotations.",
  },
];

export default function AboutSection() {
  return (
    <main className="bg-white">
      {/* ================= Hero ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-100 py-10">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-pink-100 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          {/* Left */}

          <div>
            <span className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white">
              About GoEventify
            </span>

            <h1 className="mt-6  font-black leading-tight text-(--primary)">
              <div className="text-5xl">Connecting Event Planners</div>
              <div className="text-4xl text-(--secondary) mt-2">
                with the Best Local Vendors
              </div>
            </h1>

            <p className="mt-4 text-md leading-8 text-gray-600">
              GoEventify is a hyperlocal event marketplace that makes it easy to
              discover, compare and hire trusted vendors for weddings,
              birthdays, engagements, corporate events and every special
              celebration.
            </p>

            <p className="mt-4 text-md leading-9 text-gray-600">
              Developed by{" "}
              <span className="font-bold text-(--secondary)">
                ADRS Technologies
              </span>
              , GoEventify helps event planners connect directly with trusted
              professionals while empowering local businesses to grow.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/browse"
                className="rounded-2xl bg-(--secondary) px-8 py-4 font-semibold text-white transition hover:scale-105"
              >
                Find Vendors
              </Link>

              <Link
                href="/contact"
                className="rounded-2xl border border-(--border) px-8 py-4 font-semibold text-(--primary) transition hover:border-(--secondary)"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right */}

          <div className="relative flex justify-center">
            {/* Glow */}
            <div className="absolute -top-10 -right-10 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" />

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-[36px] border-8 border-white shadow-[0_25px_70px_rgba(0,0,0,0.15)]">
              <Image
                src="/about-hero.jpeg"
                alt="GoEventify"
                width={650}
                height={650}
                className="h-auto w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>

            {/* Top Left Card */}
            <div className="absolute -left-8 top-10 rounded-3xl bg-white px-6 py-5 shadow-2xl">
              <p className="text-3xl font-black text-(--secondary)">500+</p>
              <p className="mt-1 text-sm text-gray-500">Verified Vendors</p>
            </div>

            {/* Bottom Right Card */}
            <div className="absolute -right-8 bottom-5 rounded-3xl bg-white px-6 py-5 shadow-2xl">
              <p className="text-3xl font-black text-green-600">4.8 ★</p>
              <p className="mt-1 text-sm text-gray-500">Customer Rating</p>
            </div>

            {/* Bottom Left Badge */}
            <div className="absolute -bottom-5 left-8 rounded-full bg-(--secondary) px-6 py-3 text-white shadow-xl">
              <p className="text-sm font-semibold">Trusted by Thousands</p>
            </div>

            {/* Experience Badge */}
            <div className="absolute top-1/2 -right-12 -translate-y-60 rounded-full border-8 border-white bg-gradient-to-br from-orange-500 to-pink-500 px-8 py-6 text-center text-white shadow-2xl">
              <p className="text-4xl font-black">100%</p>
              <p className="text-sm font-medium">
                Local
                <br />
                Trusted
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Stats ================= */}

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-2 px-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index} className=" text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
                  <Icon size={30} className="text-(--secondary)" />
                </div>

                <h3 className="mt-6 text-5xl font-bold text-(--primary)">
                  {item.number}
                </h3>

                <p className="mt-3 text-gray-600">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= Mission ================= */}

      <section className="bg-orange-50 py-18">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <span className="font-semibold uppercase tracking-widest text-(--secondary)">
            Our Mission
          </span>

          <h2 className="mx-auto mt-8 max-w-4xl text-4xl font-black leading-tight text-(--primary) md:text-6xl">
            Making Every Celebration
            <br />
            <span className="text-(--secondary)">More Meaningful</span>
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-600">
            Planning an event is stressful. Finding reliable vendors shouldn't
            be. GoEventify brings trusted local professionals together in one
            place so you can discover, compare and connect without endless phone
            calls or hidden middlemen.
          </p>
        </div>
      </section>

      {/* ================= Values ================= */}

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="font-semibold uppercase tracking-widest text-(--secondary)">
              Why Choose Us
            </span>

            <h2 className="mt-4 text-4xl font-black text-(--primary)">
              Built Around Trust & Simplicity
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-4xl border border-(--border) bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-(--secondary) hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
                    <Icon size={30} className="text-(--secondary)" />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-(--primary)">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-8 text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= How it Works ================= */}

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="font-semibold uppercase tracking-widest text-(--secondary)">
              How It Works
            </span>

            <h2 className="mt-4 text-4xl font-black text-(--primary)">
              Plan Your Event in 3 Simple Steps
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={index} className="rounded-3xl bg-white p-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-black text-orange-600">
                      {item.number}
                    </span>

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
                      <Icon size={28} className="text-(--secondary)" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-(--primary)">
                    {item.title}
                  </h3>

                  <p className="mt-2 leading-8 text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Trust ================= */}

      <section className="py-24">
        <div className="mx-auto w-full h-[450px]  bg-(--primary) px-10 py-20 text-center text-white">
          <span className="rounded-full bg-(--secondary) px-5 py-2 text-sm font-semibold backdrop-blur">
            Why Vendors & Planners Trust Us
          </span>

          <h2 className="mt-6 text-4xl font-black">
            Built with Transparency, Privacy & Reliability
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <div>
              <ShieldCheck
                className="mx-auto bg-(--secondary) p-3 rounded-full"
                size={52}
              />
              <h3 className="mt-4 text-xl font-bold">Verified Vendors Only</h3>
              <p className="mt-3 text-white/90">
                Every listed vendor is manually verified before appearing on
                GoEventify.
              </p>
            </div>

            <div>
              <Star
                className="mx-auto bg-(--secondary) p-3 rounded-full"
                size={52}
              />
              <h3 className="mt-4 text-xl font-bold">Real Reviews</h3>
              <p className="mt-3 text-white/90">
                Genuine ratings and customer feedback help you make better
                decisions.
              </p>
            </div>

            <div>
              <HeartHandshake
                className="mx-auto bg-(--secondary) p-3 rounded-full"
                size={52}
              />
              <h3 className="mt-4 text-xl font-bold">Privacy Protected</h3>
              <p className="mt-3 text-white/90">
                Your information stays secure and is never sold to third
                parties.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
