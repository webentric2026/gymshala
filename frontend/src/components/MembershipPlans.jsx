import { Link } from "react-router-dom";

const plans = [
  {
    id: "monthly",
    name: "Monthly",
    price: "₹2,000",
    per: "/month",
    billed: "Billed monthly · no commitment",
    desc: "Perfect to kickstart your fitness journey.",
    cta: "Choose Monthly",
    highlight: false,
    features: [
      "Full gym floor access",
      "Locker facility",
      "Group workout sessions",
      "Cancel anytime",
    ],
  },
  {
    id: "yearly",
    name: "Yearly",
    price: "₹18,000",
    per: "/year",
    billed: "Just ₹1,500/month · billed yearly",
    desc: "Maximum savings for serious transformations.",
    cta: "Choose Yearly",
    highlight: true,
    badge: "Best Value · Save ₹6,000",
  },
  {
    id: "quarterly",
    name: "Quarterly",
    price: "₹6,000",
    per: "/3 months",
    billed: "₹2,000/month · billed quarterly",
    desc: "Stay consistent for 90 days and see change.",
    cta: "Choose Quarterly",
    highlight: false,
    features: [
      "Everything in Monthly",
      "Personal diet chart",
      "Monthly fitness assessment",
      "2 personal training sessions",
    ],
  },
];

const yearlyFeatures = [
  "Everything in Quarterly",
  "Fully personalized training plan",
  "Quarterly body composition analysis",
  "2 guest passes every month",
  "Membership freeze option",
];

export default function MembershipPlans() {
  return (
    <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20 lg:py-24">
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-none bg-[#feff00]/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ">
        {/* Header */}
        <div data-aos="fade-up" className="text-center lg:text-left">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">
            MEMBERSHIP PLANS
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase leading-tight sm:text-4xl lg:text-5xl">
            Simple <span className="text-stroke">Honest</span> Pricing
          </h2>
          <p className="mx-auto mt-3   text-sm leading-relaxed text-gray-400 sm:text-base text-center lg:text-left">
            No hidden fees. No lock-in tricks. Pick the plan that fits your
            goal.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {plans.map((p, i) => (
            <article
              key={p.id}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 100}
              className={`relative flex flex-col rounded-none border p-6 transition sm:p-7 ${p.highlight
                ? "border-[#feff00]/50 bg-black/15 text-white shadow-[0_0_50px_rgba(254,255,0,0.25)] md:-my-3 md:py-10"
                : "border-white/10 bg-white/[0.03] text-white hover:border-[#feff00]/50"
                }`}
            >
              {p.highlight && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#141414] px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#feff00]">
                  {p.badge}
                </span>
              )}

              <h3
                className={`text-sm font-bold uppercase tracking-widest ${p.highlight ? "text-[#feff00]/60" : "text-gray-400"
                  }`}
              >
                {p.name}
              </h3>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-black tracking-tight sm:text-5xl">
                  {p.price}
                </span>
                <span
                  className={`text-sm font-medium ${p.highlight ? "text-[#feff00]/60" : "text-gray-500"
                    }`}
                >
                  {p.per}
                </span>
              </p>
              <p
                className={`mt-1.5 text-xs font-semibold ${p.highlight ? "text-[#feff00]" : "text-[#feff00]"
                  }`}
              >
                {p.billed}
              </p>
              <p
                className={`mt-3 text-sm leading-relaxed ${p.highlight ? "text-white" : "text-whit"
                  }`}
              >
                {p.desc}
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {(p.id === "yearly" ? yearlyFeatures : p.features).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-none ${p.highlight
                        ? "bg-[#feff00]/15 text-[#feff00]"
                        : "bg-[#feff00]/15 text-[#feff00]"
                        }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span
                      className={p.highlight ? "text-white/80" : "text-gray-300"}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`mt-8 block rounded-none px-6 py-3.5 text-center text-sm font-bold transition active:scale-95 ${p.highlight
                  ? "bg-[#141414] text-[#feff00] hover:bg-[#1a1a1a]"
                  : "border border-white/20 text-white hover:border-[#feff00] hover:bg-[#feff00] hover:text-black"
                  }`}
              >
                {p.cta}
              </Link>
            </article>
          ))}
        </div>

        <p data-aos="fade-up" className="mt-8 text-center text-xs text-gray-500 sm:text-sm">
          All plans include GST invoice · Pause anytime on Yearly · Call{" "}
          <a href="tel:+918287871015" className="font-semibold text-[#feff00]">
            +91 82878 71015
          </a>{" "}
          for a free trial workout
        </p>
      </div>
    </section>
  );
}
