"use client";

const steps = [
  {
    number: "1",
    title: "Set your pincode",
    description:
      "Enter your area and we instantly show active vendors serving your locality.",
    icon: "📍",
  },
  {
    number: "2",
    title: "Browse and compare",
    description:
      "Filter by service, check ratings and reviews, shortlist your favorites.",
    icon: "🔍",
  },
  {
    number: "3",
    title: "Message and get quotes",
    description:
      "Chat directly and get structured price quotes inside GoEventify.",
    icon: "💬",
  },
  {
    number: "4",
    title: "Hire on your terms",
    description:
      "Exchange contact details when ready and finalize the deal offline.",
    icon: "🤝",
  },
];

export default function Process() {
  return (
    <section className="bg-white py-18 w-full">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full bg-(--secondary) px-5 py-2 text-sm font-semibold text-white">
            Simple Process
          </span>

          <h2 className="mt-5 text-4xl font-black text-(--primary)">
            Plan your event in 4 steps
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-gray-500">
            No cold calls, no awkward negotiations, just direct discovery and
            messaging.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Desktop Line */}
          <div className="absolute left-0 top-12 hidden h-1 w-full rounded-full bg-(--secondary) lg:block" />

          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative overflow-hidden rounded-4xl border border-orange-100 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* Decorative Circles */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-100/60 transition duration-500 group-hover:scale-125" />
                <div className="absolute -left-6 bottom-0 h-16 w-16 rounded-full bg-pink-100/50 transition duration-500 group-hover:scale-125" />

                {/* Step Number */}
                <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-r from-orange-400 to-orange-500 text-lg font-bold text-white shadow-lg">
                  {step.number}
                </div>

                {/* Icon */}
                <div className=" flex items-center justify-center gap-2">
                  <div className="mt-10 flex h-12 w-12 items-center justify-center rounded-3xl bg-linear-to-br from-orange-50 to-pink-50 text-4xl shadow-md transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className="mt-10 text-2xl font-bold text-gray-800">
                    {step.title}
                  </h3>
                </div>

                <p className="mt-2 leading-7 text-gray-500">
                  {step.description}
                </p>

                {/* Cute Bottom Line */}
                <div className="mt-6 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-orange-400"></div>
                  <div className="h-1 w-12 rounded-full bg-orange-200 transition-all duration-500 group-hover:w-24 group-hover:bg-orange-400"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
