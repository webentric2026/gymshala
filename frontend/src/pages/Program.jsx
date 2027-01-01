import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import strengthImg from "../assets/vids/dumbbell-curl-coaching-poster.webp";
import cardioImg from "../assets/vids/couple-spin-bike-poster.webp";
import muscleImg from "../assets/imgs/muscular-athlete-abs.webp";
import yogaImg from "../assets/imgs/women-yoga-warrior-pose.webp";
import personalImg from "../assets/imgs/member-physique-with-coach.webp";
import groupImg from "../assets/vids/group-fitness-class-poster.webp";
import powerImg from "../assets/vids/barbell-squat-training-poster.webp";
import nutritionImg from "../assets/imgs/diet-plan.webp";

const allPrograms = [
  {
    id: "01",
    title: "Strength Training",
    img: strengthImg,
    alt: "Member doing coach-led dumbbell curls",
    desc: "Barbells, dumbbells and progressive overload to build raw, lasting power.",
    meta: "All levels · 60 min",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.5 6.5 17.5 17.5M4 9v6M7 7v10M17 7v10M20 9v6M2 12h2M20 12h2"
      />
    ),
    highlight: false,
  },
  {
    id: "02",
    title: "Fat Loss & Cardio",
    img: cardioImg,
    alt: "Couple training on spin bikes",
    desc: "HIIT, treadmill, cycling and circuits engineered to burn calories fast.",
    meta: "All levels · 45 min",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
    highlight: false,
  },
  {
    id: "03",
    title: "Muscle Building",
    img: muscleImg,
    alt: "Muscular athlete showing defined abs",
    desc: "Hypertrophy-focused splits to sculpt chest, back, arms and legs.",
    meta: "Intermediate · 75 min",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"
      />
    ),
    highlight: false,
  },
  {
    id: "04",
    title: "Yoga & Mobility",
    img: yogaImg,
    alt: "Women holding warrior pose in yoga class",
    desc: "Guided flexibility, posture correction and recovery sessions.",
    meta: "All levels · 60 min",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v18M5 8c2 0 3 2 5 2s3-2 5-2 3 2 5 2M5 16c2 0 3-2 5-2s3 2 5 2 3-2 5-2"
      />
    ),
    highlight: false,
  },
  {
    id: "05",
    title: "Personal Training",
    img: personalImg,
    alt: "Member posing with personal coach after progress",
    desc: "1-on-1 coaching with a fully custom workout and diet roadmap.",
    meta: "All levels · 60 min",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 19v-1a4 4 0 0 0-3-3.87M15.5 3.13a3.5 3.5 0 0 1 0 6.74"
      />
    ),
    highlight: true,
  },
  {
    id: "06",
    title: "Group Classes",
    img: groupImg,
    alt: "Group fitness class training on mats",
    desc: "High-energy Zumba, Bhangra fitness and bootcamp batches.",
    meta: "All levels · 45 min",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm10-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"
      />
    ),
    highlight: false,
  },
  {
    id: "07",
    title: "Powerlifting",
    img: powerImg,
    alt: "Barbell squat with spotter in powerlifting training",
    desc: "Squat, bench and deadlift technique coaching for serious lifters.",
    meta: "Advanced · 90 min",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 9h16M6 9v-2m12 2v-2M4 9l-2 3 2 3m16-6l2 3-2 3M12 9v9"
      />
    ),
    highlight: false,
  },
  {
    id: "08",
    title: "Nutrition Coaching",
    img: nutritionImg,
    alt: "Healthy balanced diet plan meal",
    desc: "Personal diet charts with monthly reviews and habit tracking.",
    meta: "All levels · 1-on-1",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h6M9 16h6M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9l-6-6z"
      />
    ),
    highlight: false,
  },
];

const batches = [
  { title: "Morning Batches", time: "6 AM – 10 AM", days: "Mon – Sat" },
  { title: "Evening Batches", time: "4 PM – 11 PM", days: "Mon – Sat" },
];

export default function Program() {
  return (
    <main className="min-h-screen bg-[#141414] font-sans text-white antialiased">
      <Seo path="/programs" />
      <Navbar />

      {/* Page header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-none bg-[#feff00]/10 blur-[120px]" />
        <div data-aos="fade-up" className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">
            OUR PROGRAMS
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black uppercase leading-[1.02] sm:text-5xl">
            Train <span className="text-stroke">Your Way</span>
            <span className="sr-only"> at Gymshala gym, Paschim Vihar, Delhi</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Eight focused programs for every goal — fat loss, muscle gain,
            strength or recovery. Every program includes coach supervision.
          </p>
        </div>
      </section>

      {/* All programs grid */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {allPrograms.map((p, i) => (
            <article
              key={p.id}
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 70}
              className={`group flex flex-col rounded-none border p-6 transition ${
                p.highlight
                  ? "border-black/15 bg-[#feff00] text-black shadow-[0_0_36px_rgba(254,255,0,0.22)]"
                  : "border-white/10 bg-white/[0.03] text-white hover:border-[#feff00]/60 hover:bg-white/[0.05]"
              }`}
            >
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                className={`mb-5 aspect-[16/9] w-full rounded-none object-cover ${p.highlight ? "border border-black/20" : "border border-white/10"}`}
              />
              <div className="flex items-start justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-none ${
                    p.highlight
                      ? "bg-black/10 text-black"
                      : "bg-[#feff00]/10 text-[#feff00]"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    {p.icon}
                  </svg>
                </span>
                <span
                  className={`text-sm font-bold ${
                    p.highlight ? "text-black/40" : "text-white/20"
                  }`}
                >
                  {p.id}
                </span>
              </div>
              <h2 className="mt-5 text-lg font-bold">{p.title}</h2>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  p.highlight ? "text-black/70" : "text-gray-400"
                }`}
              >
                {p.desc}
              </p>
              <p
                className={`mt-4 text-[11px] font-bold uppercase tracking-widest ${
                  p.highlight ? "text-black" : "text-[#feff00]"
                }`}
              >
                {p.meta}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Workout & diet plans strip */}
      <section className="border-t border-white/10">
        <div data-aos="fade-up" className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-10 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left lg:px-10">
          <div>
            <h2 className="text-2xl font-black uppercase sm:text-3xl">
              Want the full <span className="text-[#feff00]">workout + diet plan?</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-gray-400 sm:text-base">
              See ready-to-follow training plans and veg/non-veg diet charts for every
              goal — or get yours personalised free at Gymshala, Paschim Vihar.
            </p>
          </div>
          <Link
            to="/training-and-workout"
            className="shrink-0 rounded-none bg-[#feff00] px-6 py-3 text-sm font-bold text-black transition hover:brightness-110 active:scale-95"
          >
            View Training Plans
          </Link>
        </div>
      </section>

      {/* Batch timings */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <h2 className="text-center text-2xl font-black uppercase sm:text-3xl">
            Batch <span className="text-[#feff00]">Timings</span>
          </h2>
          <div data-aos="fade-up" className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {batches.map((b) => (
              <div
                key={b.title}
                className="rounded-none border border-white/10 bg-white/[0.03] p-6 text-center"
              >
                <p className="text-sm font-bold uppercase tracking-widest text-gray-400">
                  {b.title}
                </p>
                <p className="mt-2 text-2xl font-black text-[#feff00]">
                  {b.time}
                </p>
                <p className="mt-1 text-xs text-gray-500">{b.days}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div data-aos="fade-up" className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-12 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-black uppercase sm:text-3xl">
              Confused which program fits you?
            </h2>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Get a free assessment and a coach will map your first 90 days.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              to="/"
              className="rounded-none border border-white/20 px-6 py-3 text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00]"
            >
              Back Home
            </Link>
            <Link
              to="/contact"
              className="rounded-none bg-[#feff00] px-6 py-3 text-sm font-bold text-black transition hover:brightness-110 active:scale-95"
            >
              Book Free Assessment
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
