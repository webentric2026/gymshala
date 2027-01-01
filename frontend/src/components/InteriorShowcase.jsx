import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import gym1 from "../assets/imgs/gym-floor-benches.webp";
import gym2 from "../assets/imgs/bench-press-barbells.webp";
import gym3 from "../assets/imgs/dumbbell-rack-cable-machine.webp";
import gym4 from "../assets/imgs/cardio-step-studio.webp";
import gym5 from "../assets/imgs/dumbbell-rack-mirror-wall.webp";

/*
 * InteriorShowcase — "Step Inside"
 * A contained (not full-width) modern-minimal bento grid of gym photos.
 * To use your own media, just replace the `src` URLs below.
 */
const MEDIA = [
  {
    src: gym1,
    alt: "Strength training floor with racks and machines",
    label: "Strength Floor",
  },
  {
    src: gym2,
    alt: "Functional training area",
    label: "Functional Turf",
  },
  {
    src: gym3,
    alt: "Free-weights dumbbell rack",
    label: "Free Weights",
  },
  {
    src: gym4,
    alt: "Cardio machines row",
    label: "Cardio Deck",
  },
  {
    src: gym5,
    alt: "Panoramic view of the dumbbell wall",
    label: "The Dumbbell Wall",
  },
];

const ZONES = [
  { n: "01", name: "Strength Floor", desc: "Racks, plates & machines" },
  { n: "02", name: "Cardio Deck", desc: "Treadmills, bikes & rowers" },
  { n: "03", name: "Functional Turf", desc: "Open space for HIIT & mobility" },
];

function Chip({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
      {children}
    </span>
  );
}

export default function InteriorShowcase() {
  const [viewer, setViewer] = useState(null); // index into MEDIA
  const open = viewer !== null;

  const close = useCallback(() => setViewer(null), []);
  const step = useCallback(
    (dir) =>
      setViewer((v) =>
        v === null ? v : (v + dir + MEDIA.length) % MEDIA.length
      ),
    []
  );

  // Keyboard nav + scroll lock for the lightbox
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const expand = (e, i) => {
    e.stopPropagation();
    setViewer(i);
  };

  const item = open ? MEDIA[viewer] : null;

  return (
    <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20 lg:py-24">
      {/* faint watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 top-6 select-none text-[18vw] font-black uppercase leading-none text-white/[0.03] lg:text-[9rem]"
      >
        Inside
      </span>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Header — minimal editorial row */}
        <div
          data-aos="fade-up"
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#feff00]">
              <span className="inline-block h-px w-8 bg-[#feff00]" />
              STEP INSIDE
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-[1.02] sm:text-4xl lg:text-5xl">
              The space <span className="text-stroke">speaks first</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-[15px]">
              Real floor, real machines — a quick look at where you&apos;ll
              train. Tap any photo to expand it.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              to="/contact"
              className="rounded-none bg-[#feff00] px-6 py-2.5 text-sm font-bold text-black transition hover:brightness-110 active:scale-95"
            >
              Plan a visit
            </Link>
            <Link
              to="/gallery"
              className="rounded-none border border-white/15 px-6 py-2.5 text-sm font-bold text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95"
            >
              Full gallery
            </Link>
          </div>
        </div>

        {/* Bento grid — contained, not full-width */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
          {/* Hero photo tile */}
          <figure
            data-aos="fade-up"
            onClick={() => setViewer(0)}
            className="group relative cursor-zoom-in overflow-hidden rounded-none border border-white/10 bg-white/5 lg:col-span-7 lg:row-span-2"
          >
            <img
              src={MEDIA[0].src}
              alt={MEDIA[0].alt}
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[540px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />

            <div className="absolute left-4 top-4">
              <Chip>Strength Floor</Chip>
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-lg font-extrabold leading-tight sm:text-xl">
                  Walk the strength floor
                </p>
                <p className="mt-1 text-xs text-gray-300 sm:text-sm">
                  Racks, plates & machines — where progress happens
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none bg-[#feff00] text-xl font-black leading-none text-black transition group-hover:scale-110">
                +
              </span>
            </figcaption>
          </figure>

          {/* Right column */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
            {/* Wide photo tile */}
            <figure
              data-aos="fade-up"
              data-aos-delay="80"
              onClick={() => setViewer(1)}
              className="group relative cursor-zoom-in overflow-hidden rounded-none border border-white/10 bg-white/5"
            >
              <img
                src={MEDIA[1].src}
                alt={MEDIA[1].alt}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              <div className="absolute left-4 top-4">
                <Chip>Functional Turf</Chip>
              </div>
              <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-none border border-white/25 bg-black/50 text-[16px] font-bold leading-none backdrop-blur-sm transition group-hover:border-[#feff00] group-hover:text-[#feff00]">
                +
              </span>
            </figure>

            {/* Twin photo tiles */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[2, 3].map((i, k) => (
                <figure
                  key={MEDIA[i].src}
                  data-aos="fade-up"
                  data-aos-delay={120 + k * 60}
                  onClick={() => setViewer(i)}
                  className="group relative cursor-zoom-in overflow-hidden rounded-none border border-white/10 bg-white/5"
                >
                  <img
                    src={MEDIA[i].src}
                    alt={MEDIA[i].alt}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                  <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-bold">
                      {MEDIA[i].label}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-none border border-white/25 bg-black/50 text-[14px] leading-none transition group-hover:border-[#feff00] group-hover:text-[#feff00]">
                      +
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Panoramic strip */}
          <figure
            data-aos="fade-up"
            onClick={() => setViewer(4)}
            className="group relative cursor-zoom-in overflow-hidden rounded-none border border-white/10 bg-white/5 lg:col-span-12"
          >
            <img
              src={MEDIA[4].src}
              alt={MEDIA[4].alt}
              loading="lazy"
              className="aspect-[16/8] w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:aspect-[21/7]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
            <figcaption className="absolute inset-0 flex flex-col justify-center gap-1 p-5 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#feff00]">
                Panoramic
              </p>
              <p className="text-xl font-black uppercase leading-tight sm:text-2xl">
                The dumbbell wall
              </p>
              <p className="max-w-xs text-xs text-gray-300 sm:text-sm">
                Grab a pair and get to work — no waiting on equipment.
              </p>
            </figcaption>
            <button
              onClick={(e) => expand(e, 4)}
              aria-label="Expand panoramic photo"
              className="absolute bottom-4 right-4 rounded-none border border-white/25 bg-black/55 px-4 py-2 text-xs font-bold backdrop-blur-sm transition hover:border-[#feff00] hover:text-[#feff00] sm:bottom-6 sm:right-6"
            >
              Expand +
            </button>
          </figure>
        </div>

        {/* Minimal zone index */}
        <div
          data-aos="fade-up"
          className="mt-8 grid grid-cols-1 divide-y divide-white/10 rounded-none border border-white/10 bg-white/[0.02] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {ZONES.map((z) => (
            <div key={z.n} className="flex items-center gap-4 px-5 py-4 sm:px-6">
              <span className="text-xs font-black tracking-widest text-[#feff00]">
                {z.n}
              </span>
              <div>
                <p className="text-sm font-bold">{z.name}</p>
                <p className="text-xs text-gray-400">{z.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open && item && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-[#141414]/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewer: ${item.alt}`}
          onClick={close}
        >
          <div
            className="flex items-center justify-between px-4 py-3 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-black tabular-nums">
              {String(viewer + 1).padStart(2, "0")}
              <span className="text-white/40">
                {" "}
                / {String(MEDIA.length).padStart(2, "0")}
              </span>
              <span className="ml-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                {item.label}
              </span>
            </span>
            <button
              onClick={close}
              aria-label="Close viewer"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-white/20 text-white transition hover:border-[#feff00] hover:text-[#feff00]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-12 sm:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              className="max-h-full max-w-full rounded-none object-contain"
              draggable={false}
            />
            <button
              onClick={() => step(-1)}
              aria-label="Previous"
              className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-none border border-white/20 bg-black/50 text-white transition hover:border-[#feff00] hover:text-[#feff00] sm:left-4 sm:h-12 sm:w-12"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next"
              className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-none border border-white/20 bg-black/50 text-white transition hover:border-[#feff00] hover:text-[#feff00] sm:right-4 sm:h-12 sm:w-12"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <p
            className="px-6 py-4 text-center text-sm text-gray-300"
            onClick={(e) => e.stopPropagation()}
          >
            {item.alt}
          </p>
        </div>
      )}
    </section>
  );
}
