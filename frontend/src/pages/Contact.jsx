import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import receptionImg from "../assets/imgs/reception-desk-lockers.webp";
import floorImg from "../assets/imgs/gym-floor-benches.webp";

const PHONE = "+91 82878 71015";
const PHONE_HREF = "tel:+918287871015";
const WHATSAPP_URL =
  "https://wa.me/918287871015?text=" +
  encodeURIComponent("Hi Gymshala! I want to book a free trial workout.");
const MAP_QUERY =
  "Shop No. 105, First Floor, DDA Market, Block BG 6, Paschim Vihar, Delhi 110063";
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAP_QUERY
)}`;
const EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  MAP_QUERY
)}&output=embed`;

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 text-gray-400"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 17L17 7M9 7h8v8"
      />
    </svg>
  );
}

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#141414] font-sans text-white antialiased">
      <Seo path="/contact" />
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#141414]">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-none bg-[#feff00]/10 blur-[120px]" />
        <div data-aos="fade-up" className="relative mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 sm:pb-28 sm:pt-16 lg:px-10">
          <p className="text-xs font-bold tracking-[0.2em] text-[#feff00]">
            GET IN TOUCH
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl">
            Let&apos;s talk fitness
            <span className="sr-only"> — contact Gymshala gym, Paschim Vihar, Delhi</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Whether you&apos;re starting your first workout or chasing a full
            transformation, our team is ready to discuss programs, timings,
            and pricing.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-none bg-[#feff00] px-7 py-3.5 text-sm font-bold text-black transition hover:brightness-110 active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5.5C3 4.1 4.1 3 5.5 3h2L9 7l-1.5 1.5a12 12 0 0 0 5 5L14 12l4 1.5v2c0 1.4-1.1 2.5-2.5 2.5C9.6 18 6 14.4 6 8.5L3 8V5.5z"
                />
              </svg>
              Call {PHONE}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-none border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Info cards overlapping the hero */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div data-aos="fade-up" className="-mt-14 grid grid-cols-1 bg-white text-black shadow-2xl sm:-mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {/* Phone */}
            <div className="border-b border-black/10 p-6 sm:border-r lg:border-b-0">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#b8c400]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5.5C3 4.1 4.1 3 5.5 3h2L9 7l-1.5 1.5a12 12 0 0 0 5 5L14 12l4 1.5v2c0 1.4-1.1 2.5-2.5 2.5C9.6 18 6 14.4 6 8.5L3 8V5.5z" />
              </svg>
              <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-gray-500">
                PHONE
              </p>
              <p className="mt-1 text-lg font-extrabold">Call Us Directly</p>
              <a
                href={PHONE_HREF}
                className="mt-3 block text-sm text-gray-700 transition hover:text-black hover:underline"
              >
                {PHONE}
              </a>
              <p className="mt-1 text-sm text-gray-700">Mon – Sat · 6 AM – 11 PM</p>
            </div>

            {/* Location */}
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-b border-black/10 p-6 transition hover:bg-black/[0.03] sm:border-r lg:border-b-0"
            >
              <span className="flex items-start justify-between">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#b8c400]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <Arrow />
              </span>
              <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-gray-500">
                LOCATION
              </p>
              <p className="mt-1 text-lg font-extrabold">Visit Our Gym</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                Shop No. 105, First Floor, DDA Market,
                <br />
                Block BG-6, Paschim Vihar, Delhi 110063
              </p>
            </a>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-b border-black/10 p-6 transition hover:bg-black/[0.03] sm:border-b-0 sm:border-r"
            >
              <span className="flex items-start justify-between">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#b8c400]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <Arrow />
              </span>
              <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-gray-500">
                WHATSAPP
              </p>
              <p className="mt-1 text-lg font-extrabold">Chat Instantly</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                Fast replies, usually
                <br />
                within a few hours
              </p>
            </a>

            {/* Hours */}
            <div className="p-6">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#b8c400]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
              </svg>
              <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-gray-500">
                AVAILABILITY
              </p>
              <p className="mt-1 text-lg font-extrabold">Gym Hours</p>
              <div className="mt-3 flex flex-col gap-1.5 text-sm text-gray-700">
                <p className="flex justify-between gap-2">
                  <span>Mon – Sat</span>
                  <span className="text-right">6 AM – 11 PM</span>
                </p>
                <p className="flex justify-between gap-2">
                  <span>Sunday</span>
                  <span className="text-right">Closed</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <p className="text-xs font-bold tracking-[0.2em] text-[#feff00]">
          OUR LOCATION
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl">
            Find Us Here
          </h2>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 border border-white/25 px-5 py-2.5 text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00]"
          >
            Get Directions
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <figure className="relative overflow-hidden rounded-none border border-white/10 bg-[#141414]">
            <img
              src={floorImg}
              alt="Gymshala training floor with benches and weights"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest text-white">
              Training Floor
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden rounded-none border border-white/10 bg-[#141414]">
            <img
              src={receptionImg}
              alt="Gymshala reception desk with lockers"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest text-white">
              Reception & Lockers
            </figcaption>
          </figure>
        </div>
        <div className="mt-6 overflow-hidden rounded-none border border-white/10">
          <iframe
            title="Gymshala gym location map"
            src={EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[320px] w-full contrast-[85%] grayscale invert-[92%] sm:h-[420px]"
          />
        </div>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-400 transition hover:text-[#feff00]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Back Home
        </Link>
      </section>

      <Footer />
    </main>
  );
}
