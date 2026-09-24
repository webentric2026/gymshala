import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Import every gallery photo from src/assets/imgs at build time.
// Only files listed in META below are shown (excludes logo/hero/etc).
const modules = import.meta.glob("../assets/imgs/*.jpeg", {
  eager: true,
  query: "?url",
  import: "default",
});

// filename -> { category, alt }
const META = {
  // ——— Physique ———
  "g1.jpeg": { category: "Physique", alt: "Muscular athlete showing defined abs" },
  "g2.jpeg": { category: "Physique", alt: "Bodybuilder in hat posing dramatically" },
  "g3.jpeg": { category: "Physique", alt: "Two muscular men posing inside gym" },
  "g4.jpeg": { category: "Physique", alt: "Three men flexing backs in gym" },
  "g5.jpeg": { category: "Physique", alt: "Three bodybuilders taking gym mirror selfie" },
  "g6.jpeg": { category: "Physique", alt: "Three men doing back pose together" },
  "g7.jpeg": { category: "Physique", alt: "Trio displaying back muscles in gym" },
  "g8.jpeg": { category: "Physique", alt: "Muscular man with heavy chain around neck" },
  "g9.jpeg": { category: "Physique", alt: "Two men flexing for gym mirror photo" },
  "g10.jpeg": { category: "Physique", alt: "Athlete doing weighted chest dips" },
  "g11.jpeg": { category: "Physique", alt: "Fit man showing abs in gym" },
  "g12.jpeg": { category: "Physique", alt: "Bodybuilder stretching arms overhead posing" },
  "g13.jpeg": { category: "Physique", alt: "Athlete leaning beside punching bag" },
  "g14.jpeg": { category: "Physique", alt: "Bodybuilder collage in three poses" },
  "g15.jpeg": { category: "Physique", alt: "Hooded athlete showing abs" },
  "g16.jpeg": { category: "Physique", alt: "Muscular man standing in gym" },
  "g17.jpeg": { category: "Physique", alt: "Bodybuilder posing hands behind head" },
  // ——— Gym (interior & strength equipment) ———
  "gym-1.jpeg": { category: "Gym", alt: "Modern gym floor with benches and weights" },
  "gym-2.jpeg": { category: "Gym", alt: "Bench press and barbells on gym floor" },
  "gym-3.jpeg": { category: "Gym", alt: "Dumbbell rack beside cable crossover machine" },
  "gym-4.jpeg": { category: "Gym", alt: "Full dumbbell rack before mirrored wall" },
  "gym-6.jpeg": { category: "Gym", alt: "Barbell benches lined under bright lights" },
  "gym-7.jpeg": { category: "Gym", alt: "Row of weight benches with barbells" },
  "gym-8.jpeg": { category: "Gym", alt: "Leg press and dip workout machines" },
  "gym-9.jpeg": { category: "Gym", alt: "Seated machine on yellow gym floor" },
  "gym-10.jpeg": { category: "Gym", alt: "Leg extension machine in bright room" },
  "gym-13.jpeg": { category: "Gym", alt: "Reception desk with lockers" },
  "gym-14.jpeg": { category: "Gym", alt: "Cable machine bench and punching bag" },
  "equipment-2.jpeg": { category: "Gym", alt: "Lat pulldown and leg workout machines" },
  // ——— Cardio ———
  "gym-5.jpeg": { category: "Cardio", alt: "Spin bikes and treadmills workout area" },
  "gym-11.jpeg": { category: "Cardio", alt: "Exercise bikes and treadmill zone" },
  "gym-12.jpeg": { category: "Cardio", alt: "Member riding spin bike in gym" },
  "cardio.jpeg": { category: "Cardio", alt: "Aerobic steps and weights in group studio" },
  "cardio-2.jpeg": { category: "Cardio", alt: "Mirrored group fitness studio" },
  "treadmill.jpeg": { category: "Cardio", alt: "Treadmills beside motivational posters" },
};

const photos = Object.entries(modules)
  .map(([path, url]) => {
    const file = path.split("/").pop();
    const meta = META[file];
    return meta ? { src: url, file, ...meta } : null;
  })
  .filter(Boolean)
  .sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));

const FILTERS = ["All", "Gym", "Physique", "Cardio"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(null);
  const touchX = useRef(null);

  const visible = useMemo(
    () => (filter === "All" ? photos : photos.filter((p) => p.category === filter)),
    [filter]
  );
  const open = index !== null;

  const selectFilter = (f) => {
    setFilter(f);
    setIndex(null);
  };

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir) =>
      setIndex((i) =>
        i === null ? i : (i + dir + visible.length) % visible.length
      ),
    [visible.length]
  );

  // Keyboard nav + scroll lock while viewer is open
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

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (dx > 40) step(-1);
    if (dx < -40) step(1);
    touchX.current = null;
  };

  const countFor = (f) =>
    f === "All" ? photos.length : photos.filter((p) => p.category === f).length;

  return (
    <main className="min-h-screen bg-[#060606] font-sans text-white antialiased">
      <Navbar />

      {/* Page header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-none bg-[#feff00]/10 blur-[120px]" />
        <div data-aos="fade-up" className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">
            OUR GALLERY
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black uppercase leading-[1.02] sm:text-5xl">
            Inside <span className="text-stroke">Gymshala</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Tap any photo to view it full-screen. Use arrows, keyboard or
            swipe to browse.
          </p>

          {/* Filters */}
          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter photos">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectFilter(f)}
                  className={`rounded-none px-5 py-2 text-xs font-bold uppercase tracking-widest transition active:scale-95 ${
                    active
                      ? "bg-[#feff00] text-black"
                      : "border border-white/15 text-gray-300 hover:border-[#feff00]/70 hover:text-[#feff00]"
                  }`}
                >
                  {f}
                  <span className={active ? "text-black/60" : "text-gray-500"}>
                    {" "}
                    · {countFor(f)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo grid */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        {visible.length === 0 ? (
          <p className="py-16 text-center text-sm text-gray-400">
            No photos in this category yet.
          </p>
        ) : (
          <div
            key={filter}
            className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            {visible.map((p) => (
              <button
                key={p.file}
                onClick={() => setIndex(visible.indexOf(p))}
                aria-label={`View photo: ${p.alt}`}
                className="gallery-enter group relative aspect-square cursor-zoom-in overflow-hidden rounded-none border border-white/10 bg-black transition hover:border-[#feff00]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#feff00]"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-3 pb-2.5 pt-8 text-left">
                  <span className="truncate text-[11px] font-bold uppercase tracking-widest text-white/90">
                    {p.category}
                  </span>
                </span>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                  <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#feff00]" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox viewer */}
      {open && visible[index] && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${visible[index].alt}`}
          onClick={close}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between px-4 py-3 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-black tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="text-white/40">
                {" "}
                / {String(visible.length).padStart(2, "0")}
              </span>
              <span className="ml-3 text-xs font-bold uppercase tracking-widest text-[#feff00]">
                {visible[index].category}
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

          {/* Image */}
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-12 sm:px-20"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <img
              key={visible[index].src}
              src={visible[index].src}
              alt={visible[index].alt}
              className="max-h-full max-w-full object-contain"
              draggable={false}
            />

            {/* Prev */}
            <button
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-none border border-white/20 bg-black/50 text-white transition hover:border-[#feff00] hover:text-[#feff00] sm:left-4 sm:h-12 sm:w-12"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            {/* Next */}
            <button
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-none border border-white/20 bg-black/50 text-white transition hover:border-[#feff00] hover:text-[#feff00] sm:right-4 sm:h-12 sm:w-12"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Caption */}
          <p
            className="px-6 py-4 text-center text-sm text-gray-300"
            onClick={(e) => e.stopPropagation()}
          >
            {visible[index].alt}
          </p>
        </div>
      )}

      <Footer />
    </main>
  );
}
