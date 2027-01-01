import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import about from "../assets/imgs/barbell-benches-training-floor.webp";
import boxing from "../assets/imgs/boxing-punchbag-training.webp";
import yogaClass from "../assets/imgs/women-yoga-warrior-pose.webp";
import kidsFitnessVideo from "../assets/vids/kids-fitness-class.mp4";
import kidsFitnessPoster from "../assets/vids/kids-fitness-class-poster.webp";

const values = [
  {
    title: "Real Coaching",
    desc: "Certified trainers on the floor in every batch — no unsupervised workouts.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"
      />
    ),
  },
  {
    title: "Community First",
    desc: "A friendly, ego-free floor where beginners and athletes train side by side.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 19v-1a4 4 0 0 0-3-3.87M15.5 3.13a3.5 3.5 0 0 1 0 6.74"
      />
    ),
  },
  {
    title: "No Shortcuts",
    desc: "Structured programs, honest diet plans and measurable progress reviews.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-[#141414] font-sans text-white antialiased">
      <Seo path="/about" />
      <Navbar />

      {/* Page header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-none bg-[#feff00]/10 blur-[120px]" />
        <div data-aos="fade-up" className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">
            ABOUT US
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black uppercase leading-[1.02] sm:text-5xl">
            More Than Just <span className="text-stroke">A Gym</span>
            <span className="sr-only"> in Paschim Vihar, Delhi</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            For 10+ years, Gymshala has helped Paschim Vihar get stronger — with
            honest coaching, modern equipment and a 4-star rated experience.
          </p>
        </div>
      </section>

      {/* Story */}
      <section data-aos="fade-up" className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-10">
        <div className="overflow-hidden rounded-none border border-white/10">
          <img
            src={about}
            alt="Inside the Gymshala training floor"
            loading="lazy"
            className="block h-64 w-full object-cover sm:h-80"
          />
        </div>
        <div>
          <h2 className="text-2xl font-black uppercase sm:text-3xl">
            Our Story
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
            Gymshala started with a single room, a few dumbbells and one
            belief — that fitness should be simple, affordable and guided by
            people who genuinely care. A decade later, that belief runs a
            full-floor fitness club in Paschim Vihar, Delhi.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
            Every member gets a structured plan, regular assessments and a
            coach who knows their name. See our{" "}
            <Link to="/training-and-workout" className="font-semibold text-[#feff00] underline-offset-4 transition hover:underline">
              workout and diet plans
            </Link>{" "}
            — that is why our members stay, and why they bring their friends.
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {["10+ years of coaching experience", "Certified trainers in every batch", "4-star rating from members", "No supplement sales pressure — just honest training"].map(
              (t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm text-gray-200">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-none bg-[#feff00]/15 text-[#feff00]">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {t}
                </li>
              )
            )}
          </ul>
        </div>
      </section>

      {/* Real floor, real classes */}
      <section data-aos="fade-up" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
            <figure className="relative overflow-hidden rounded-none border border-white/10">
              <img
                src={boxing}
                alt="Member boxing training on a heavy punchbag with a coach"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover sm:aspect-[3/4]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest">
                Boxing Training
              </figcaption>
            </figure>
            <figure className="relative overflow-hidden rounded-none border border-white/10">
              <img
                src={yogaClass}
                alt="Women's yoga class holding warrior pose"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover sm:aspect-[3/4]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest">
                Yoga Batches
              </figcaption>
            </figure>
            <figure className="relative overflow-hidden rounded-none border border-white/10 bg-[#141414]">
              <video
                src={kidsFitnessVideo}
                poster={kidsFitnessPoster}
                preload="none"
                controls
                playsInline
                aria-label="Kids fitness class at Gymshala"
                className="aspect-[4/3] w-full object-cover sm:aspect-[3/4]"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest">
                Kids Fitness
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-3 lg:gap-5 lg:px-10">
          {values.map((v, i) => (
            <article
              key={v.title}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 90}
              className="rounded-none border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#feff00]/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-none bg-[#feff00]/10 text-[#feff00]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  {v.icon}
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {v.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div data-aos="fade-up" className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-12 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-black uppercase sm:text-3xl">
              Your first workout is <span className="text-[#feff00]">free</span>
            </h2>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Walk in Mon – Sat between 6 AM – 11 PM and train with a coach.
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
              Claim Free Trial
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
