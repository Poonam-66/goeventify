import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-5 w-full">
      <div className="mx-auto ">
        <div
          className="relative overflow-hidden w-full h-[500px] bg-cover bg-center"
          style={{
            backgroundImage: "url('/hero4.jpeg')",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Decorative Blur */}
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 flex h-full items-center justify-center">
            <div className="max-w-4xl px-6 text-center">
              <span className="inline-block rounded-full bg-white/15 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
              Trusted by Thousands of Event Planners
              </span>

              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Ready to Plan Your Dream Event?
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-200">
                Join thousands of people who have found their perfect vendors on
                GoEventify — locally, safely, and completely free.
              </p>

              {/* Buttons */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
                <Link
                  href="/vendors"
                  className="rounded-2xl bg-(--secondary) px-8 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  Browse Vendors Now
                </Link>

                <Link
                  href="/register/vendor"
                  className="rounded-2xl border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white hover:text-(--primary)"
                >
                  List Your Business
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
