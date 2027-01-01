import { Link } from "react-router-dom";
import logo from "../assets/logo/logo.webp";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Gymshala", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Training & Workout Plans", to: "/training-and-workout" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact & Location", to: "/contact" },
];
const programs = [
  { label: "Strength Training", to: "/programs" },
  { label: "Fat Loss & Cardio", to: "/programs" },
  { label: "Muscle Building", to: "/training-and-workout" },
  { label: "Yoga & Mobility", to: "/programs" },
  { label: "Workout & Diet Plans", to: "/training-and-workout" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#141414] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div data-aos="fade-up" className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" aria-label="Gymshala home" className="inline-block leading-none">
              <img src={logo} alt="Gymshala gym, Paschim Vihar Delhi logo" className="h-12 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
              Gymshala is a fitness club in Paschim Vihar, Delhi offering strength
              training, cardio, yoga and personal coaching with workout plans and diet
              charts. Build strength, burn fat and become the most confident version
              of yourself.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                {
                  label: "Instagram",
                  path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A3.5 3.5 0 1 0 12 15a3.5 3.5 0 0 0 0-6.5zm5.2-3.7a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z",
                },
                {
                  label: "Facebook",
                  path: "M14 8h2.5V4.5H14A4.5 4.5 0 0 0 9.5 9v2.5H7V15h2.5v6H13v-6h2.5l.5-3.5h-3V9a1 1 0 0 1 1-1z",
                },
                {
                  label: "YouTube",
                  path: "M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.4 12 31 31 0 0 0 22 8.2zM10 15V9l5.2 3L10 15z",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-white/15 text-gray-300 transition hover:border-[#feff00] hover:text-[#feff00]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#feff00]">
              Quick Links
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-gray-400 transition hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#feff00]">
              Programs
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {programs.map((p) => (
                <li key={p.label}>
                  <Link
                    to={p.to}
                    className="text-sm text-gray-400 transition hover:text-white"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#feff00]">
              Visit Us
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
              <li>Shop No. 105, DDA Market, BG-6, Paschim Vihar, Delhi 110063</li>
              <li>
                <a
                  href="tel:+918287871015"
                  className="transition hover:text-[#feff00]"
                >
                  +91 82878 71015
                </a>
              </li>
              <li>Mon – Sat · 6 AM – 11 PM</li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-block rounded-none bg-[#feff00] px-6 py-2.5 text-sm font-bold text-black transition hover:brightness-110 active:scale-95"
            >
              Join Now
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Gymshala. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Website Designed and Developed by{" "}
            <a
              href="https://webentric.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#feff00] transition hover:underline"
            >
              Webentric
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
