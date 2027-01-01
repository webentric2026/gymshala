import { useRef } from "react";
import { Link } from "react-router-dom";
import strengthImg from "../assets/vids/barbell-deadlift-poster.webp";
import cardioImg from "../assets/vids/spin-bike-training-poster.webp";
import muscleImg from "../assets/imgs/physique-arm-flex-selfie.webp";
import yogaImg from "../assets/vids/yoga-stretching-class-poster.webp";

const programs = [
  {
    id: "01",
    title: "Strength Training",
    desc: "Build raw power with barbells, dumbbells and progressive overload.",
    img: strengthImg,
    alt: "Member lifting a loaded barbell in strength training",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.5 6.5 17.5 17.5M4 9v6M7 7v10M17 7v10M20 9v6M2 12h2M20 12h2"
      />
    ),
  },
  {
    id: "02",
    title: "Fat Loss & Cardio",
    desc: "Burn calories fast with HIIT, treadmill, cycling and circuits.",
    img: cardioImg,
    alt: "Member training on a spin bike in the cardio zone",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
  {
    id: "03",
    title: "Muscle Building",
    desc: "Hypertrophy-focused splits to sculpt chest, back, arms and legs.",
    img: muscleImg,
    alt: "Muscular member flexing his bicep in a mirror selfie",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"
      />
    ),
  },
  {
    id: "04",
    title: "Yoga & Mobility",
    desc: "Improve flexibility, posture and recovery with guided mobility.",
    img: yogaImg,
    alt: "Yoga stretching class on mats at Gymshala",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v18M5 8c2 0 3 2 5 2s3-2 5-2 3 2 5 2M5 16c2 0 3-2 5-2s3 2 5 2 3-2 5-2"
      />
    ),
  },
];

export default function Programs() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    trackRef.current?.scrollBy({
      left: dir === "next" ? 300 : -300,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative bg-[#141414] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div data-aos="fade-up" className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#feff00]">
              OUR PROGRAMS
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight sm:text-4xl lg:text-5xl">
              Train Your Way
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-400 sm:text-base">
              Simple, focused programs for every goal. Pick one and start
              today.
            </p>
          </div>

          {/* Mobile arrows */}
          <div className="flex shrink-0 gap-2 lg:hidden">
            <button
              onClick={() => scroll("prev")}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll("next")}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Cards: slider on mobile, grid on desktop */}
        <div
          ref={trackRef}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0"
        >
          {programs.map((p, i) => (
            <article
              key={p.id}
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 80}
              className="group w-[78%] shrink-0 snap-center rounded-none border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#feff00]/60 hover:bg-white/[0.05] sm:w-[46%] lg:w-auto"
            >
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                className="mb-5 aspect-[16/10] w-full rounded-none border border-white/10 object-cover transition duration-500 group-hover:scale-[1.02]"
              />
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-none bg-[#feff00]/10 text-[#feff00]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    {p.icon}
                  </svg>
                </span>
                <span className="text-sm font-bold text-white/20 transition group-hover:text-[#feff00]/60">
                  {p.id}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {p.desc}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white/80 transition group-hover:text-[#feff00]">
                Explore
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div data-aos="fade-up" className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/training-and-workout"
            className="inline-flex items-center gap-2 rounded-none border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95"
          >
            Workout &amp; Diet Plans
          </Link>
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 rounded-none bg-[#feff00] px-8 py-3.5 text-sm font-semibold text-black shadow-[0_0_30px_rgba(254,255,0,0.25)] transition hover:brightness-110 active:scale-95"
          >
            View All Programs
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
