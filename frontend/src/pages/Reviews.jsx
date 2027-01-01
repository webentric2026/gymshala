import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import memberFlex from "../assets/imgs/physique-arm-flex-selfie.webp";
import memberCoach from "../assets/imgs/member-physique-with-coach.webp";
import yogaMember from "../assets/imgs/women-yoga-warrior-class.webp";

const memberPhotos = [
  { src: memberFlex, alt: "Member flexing his bicep in a mirror selfie", label: "Real Members" },
  { src: memberCoach, alt: "Member showing physique progress with his coach", label: "Coached Progress" },
  { src: yogaMember, alt: "Women's yoga class holding warrior pose", label: "Group Classes" },
];

const reviews = [
  {
    name: "Unish Dhawan",
    rating: 5,
    text: "Nice gym for workout, friendly staff and no selling of supplements or shots.",
  },
  {
    name: "Chaitanya",
    rating: 5,
    text: "Best gym in the area. Safe and comfortable environment!",
  },
  {
    name: "Sunil Shashi",
    rating: 5,
    text: "Wonderful experience at this place.",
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
    <main className="min-h-screen bg-[#141414] font-sans text-white antialiased">
      <Seo path="/reviews" />
      <Navbar />

      {/* Page header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-none bg-[#feff00]/10 blur-[120px]" />
        <div data-aos="fade-up" className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#feff00]">
              MEMBER REVIEWS
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl font-black uppercase leading-[1.02] sm:text-5xl">
              Loved By <span className="text-stroke">Members</span>
              <span className="sr-only"> in Paschim Vihar, Delhi</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
              Real ratings — straight from our Justdial and Google reviews.
            </p>
          </div>

          {/* Aggregate badge */}
          <div className="flex shrink-0 items-center gap-4 rounded-none border border-white/10 bg-white/[0.03] px-6 py-4">
            <span className="text-5xl font-black text-[#feff00]">4</span>
            <span>
              <Stars rating={4} />
              <span className="mt-1 block text-xs text-gray-400">
                4 out of 5 · member reviews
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
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#feff00]/15 text-sm font-black text-[#feff00]">
                  {r.name.charAt(0)}
                </span>
                <span className="text-sm font-bold">{r.name}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Member photos */}
      <section data-aos="fade-up" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">
            FROM THE FLOOR
          </p>
          <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">
            Real members. <span className="text-stroke">Real results.</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
            {memberPhotos.map((p) => (
              <figure
                key={p.src}
                className="group relative overflow-hidden rounded-none border border-white/10 bg-[#141414]"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-[3/4]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest text-white">
                  {p.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div data-aos="fade-up" className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-12 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-black uppercase sm:text-3xl">
              Become our next success story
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
