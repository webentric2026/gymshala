import { useRef, useState } from "react";

const cards = [
  {
    id: "01",
    tag: "TRAINERS",
    tagSuffix: "CERTIFIED",
    title: "Certified Trainers",
    desc: "Qualified coaches who correct every rep and push you further.",
    img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop",
    alt: "Trainer coaching a member in the gym",
    highlight: false,
  },
  {
    id: "02",
    tag: "PRICING",
    tagSuffix: "FLEXIBLE",
    title: "Affordable Pricing",
    desc: "Monthly and yearly plans with zero hidden fees. Fitness that fits every pocket.",
    highlight: true,
  },
  {
    id: "03",
    tag: "EQUIPMENT",
    tagSuffix: "MODERN",
    title: "Modern Equipment",
    desc: "Imported machines, free weights and a dedicated cardio zone.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    alt: "Modern gym floor with rows of equipment",
    highlight: false,
  },
  {
    id: "04",
    tag: "NUTRITION",
    tagSuffix: "DIET PLANS",
    title: "Personal Diet Plans",
    desc: "Simple veg and non-veg meal plans built around your goal.",
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop",
    alt: "Healthy balanced meal bowl",
    highlight: false,
  },
  {
    id: "05",
    tag: "OPEN",
    tagSuffix: "6 DAYS",
    title: "Flexible Timings",
    desc: "Morning-to-night batches, open 6 days a week.",
    img: "https://images.unsplash.com/photo-1693214674451-2111f7690877?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Athlete training in a dark gym",
    highlight: false,
  },
];

export default function WhyChooseUs() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(1);

  const onScrollTrack = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    const first = el.querySelector("article");
    const step = first ? first.offsetWidth + 16 : 300;
    setActive(
      Math.min(cards.length, Math.max(1, Math.round(el.scrollLeft / step) + 1))
    );
  };

  const scroll = (dir) => {
    trackRef.current?.scrollBy({
      left: dir === "next" ? 320 : -320,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#060606] py-16 text-white sm:py-20 lg:py-24">
      {/* watermark backdrop */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[20vw] font-black uppercase leading-none text-white/[0.03] lg:text-[10rem]"
      >
        Why Us
      </span>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div data-aos="fade-up" className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#feff00]">
              WHY CHOOSE US
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight sm:text-4xl lg:text-5xl">
              Train With <span className="text-stroke">The Best</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-400 sm:text-base">
              Everything you need to stay consistent and see real results.
            </p>
          </div>

          {/* Mobile arrows */}
          <div className="flex shrink-0 gap-2 lg:hidden">
            <button
              onClick={() => scroll("prev")}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll("next")}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Cards: square slider on mobile, square grid on desktop */}
        <div
          ref={trackRef}
          onScroll={onScrollTrack}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
        >
          {cards.map((c, i) =>
            c.highlight ? (
              /* 20% vice-versa card — solid yellow, black text */
              <article
                key={c.id}
                data-aos="fade-up"
                data-aos-delay={(i % 3) * 90}
                className="relative flex aspect-square w-[82%] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-none border border-black/15 bg-[#feff00] p-6 text-black shadow-[0_0_36px_rgba(254,255,0,0.2)] sm:w-[52%] lg:w-auto"
              >
                <span className="inline-flex w-fit items-center gap-2 bg-black/10 px-3 py-1.5 text-[10px] font-bold tracking-widest">
                  {c.tag}
                  <span className="opacity-40">|</span>
                  {c.tagSuffix}
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-3 right-2 select-none text-7xl font-black text-transparent [-webkit-text-stroke:1.5px_rgba(0,0,0,0.25)]"
                >
                  {c.id}
                </span>
                <div className="relative">
                  <h3 className="text-2xl font-black leading-tight">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/70">
                    {c.desc}
                  </p>
                  <a
                    href="#"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline"
                  >
                    See plans
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </article>
            ) : (
              /* Image card */
              <article
                key={c.id}
                data-aos="fade-up"
                data-aos-delay={(i % 3) * 90}
                className="group relative aspect-square w-[82%] shrink-0 snap-center overflow-hidden rounded-none border border-white/10 sm:w-[52%] lg:w-auto"
              >
                <img
                  src={c.img}
                  alt={c.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-black/50 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white backdrop-blur-sm">
                  <span className="text-[#feff00]">{c.tag}</span>
                  <span className="text-white/40">|</span>
                  {c.tagSuffix}
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-12 select-none text-6xl font-black text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]"
                >
                  {c.id}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-xl font-extrabold leading-snug">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                    {c.desc}
                  </p>
                </div>
              </article>
            )
          )}
        </div>

        {/* Mobile scroll progress + counter */}
        <div data-aos="fade-up" className="mt-6 flex items-center gap-4 lg:hidden">
          <span className="text-sm font-black tabular-nums">
            {String(active).padStart(2, "0")}
            <span className="text-white/30">
              {" "}
              / {String(cards.length).padStart(2, "0")}
            </span>
          </span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#feff00] transition-[width] duration-150"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#feff00]">
            Swipe
          </span>
        </div>
      </div>
    </section>
  );
}
