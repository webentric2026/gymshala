import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const reviews = [
  {
    name: "Rohit Sharma",
    rating: 5,
    text: "Best gym in Ludhiana, hands down. Trainers actually watch your form and the diet chart helped me drop 12 kg in 4 months.",
  },
  {
    name: "Simran Kaur",
    rating: 5,
    text: "As a beginner I was nervous, but the coaches made everything easy. Morning batches are the best — never overcrowded.",
  },
  {
    name: "Aman Verma",
    rating: 4.5,
    text: "Great equipment and solid personal training. Lost 8 kg so far. Only wish the evening batch had more cardio machines.",
  },
  {
    name: "Priya Nair",
    rating: 5,
    text: "Clean washrooms, good music, and trainers who push you without ego. The yoga sessions fixed my back pain completely.",
  },
  {
    name: "Gurpreet Singh",
    rating: 5,
    text: "Training here for 2 years. Gained 6 kg of lean muscle with their muscle-building program. Worth every rupee.",
  },
  {
    name: "Neha Gupta",
    rating: 4.5,
    text: "Joined for fat loss and the results speak — down 2 sizes in 3 months. Diet plan is practical, not starvation.",
  },
  {
    name: "Arjun Mehta",
    rating: 5,
    text: "Powerlifting coaching here is top class. My deadlift went from 100 to 160 kg in 6 months. Coaches know their science.",
  },
  {
    name: "Kavya Reddy",
    rating: 4,
    text: "Nice atmosphere and helpful staff. Group Zumba classes are so much fun. Gets busy after 6 PM, so come early.",
  },
  {
    name: "Vikram Joshi",
    rating: 5,
    text: "Yearly membership is a steal. Flexible timings, personal attention, and my trainer tracks progress every single month.",
  },
];

function Stars({ rating }) {
  const row = (filled) => (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${filled ? "fill-[#feff00]" : "fill-white/15"}`}
          aria-hidden
        >
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
        </svg>
      ))}
    </div>
  );
  return (
    <div
      className="relative inline-flex"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {row(false)}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        {row(true)}
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <main className="min-h-screen bg-[#060606] font-sans text-white antialiased">
      <Navbar />

      {/* Page header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-full bg-[#feff00]/10 blur-[120px]" />
        <div data-aos="fade-up" className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#feff00]">
              MEMBER REVIEWS
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl font-black uppercase leading-[1.02] sm:text-5xl">
              Loved By <span className="text-stroke">Members</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
              Real transformations, real ratings — straight from our Google
              reviews.
            </p>
          </div>

          {/* Aggregate badge */}
          <div className="flex shrink-0 items-center gap-4 rounded-none border border-white/10 bg-white/[0.03] px-6 py-4">
            <span className="text-5xl font-black text-[#feff00]">4.5</span>
            <span>
              <Stars rating={4.5} />
              <span className="mt-1 block text-xs text-gray-400">
                200+ Google reviews
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Review cards */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {reviews.map((r, i) => (
            <article
              key={r.name}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 90}
              className="group relative flex flex-col overflow-hidden rounded-none border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-[#feff00]/50 hover:shadow-[0_12px_40px_rgba(254,255,0,0.08)]"
            >
              {/* quote watermark */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-1 -top-4 select-none text-8xl font-black leading-none text-white/[0.05] transition group-hover:text-[#feff00]/10"
              >
                &rdquo;
              </span>
              <Stars rating={r.rating} />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-300">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#feff00]/15 text-sm font-black text-[#feff00]">
                  {r.name.charAt(0)}
                </span>
                <span className="text-sm font-bold">{r.name}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div data-aos="fade-up" className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-12 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-black uppercase sm:text-3xl">
              Join 500+ happy members
            </h2>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Your transformation could be the next 5-star story.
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
              Start Today
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
