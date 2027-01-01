import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#141414] font-sans text-white antialiased">
      <Seo
        title="Page Not Found | Gymshala Gym, Paschim Vihar Delhi"
        description="The page you are looking for could not be found. Explore Gymshala gym in Paschim Vihar, Delhi — programs, workout plans, gallery, reviews and contact details."
        path="/404"
        robots="noindex, follow"
      />
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-none bg-[#feff00]/10 blur-[120px]" />
        <div data-aos="fade-up" className="relative mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-24">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">ERROR 404</p>
          <h1 className="mt-4 text-4xl font-black uppercase leading-[1.02] sm:text-5xl">
            This page skipped <span className="text-stroke">leg day</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-400 sm:text-base">
            The page you are looking for doesn&apos;t exist or has moved. Head back to
            the homepage — or jump straight into our workout plans.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="rounded-none bg-[#feff00] px-7 py-3 text-sm font-semibold text-black transition hover:brightness-110 active:scale-95"
            >
              Back to Home
            </Link>
            <Link
              to="/training-and-workout"
              className="rounded-none border border-white/20 px-7 py-3 text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95"
            >
              View Workout Plans
            </Link>
            <Link
              to="/contact"
              className="rounded-none border border-white/20 px-7 py-3 text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
