import { useRef, useState } from "react";
import { Link } from "react-router-dom";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    alt: "Gym strength training floor",
    label: "Strength Zone",
  },
  {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e38?q=80&w=800&auto=format&fit=crop",
    alt: "Athlete training in dark gym",
    label: "Functional Area",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
    alt: "Member lifting dumbbells",
    label: "Free Weights",
  },
  {
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop",
    alt: "Woman doing fitness workout",
    label: "Group Classes",
  },
  {
    src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop",
    alt: "Personal training session",
    label: "Personal Training",
  },
  {
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    alt: "Woman working out on gym machine",
    label: "Cardio Zone",
  },
];

export default function Gallery() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(1);

  const step = () => {
    const first = trackRef.current?.querySelector("figure");
    return first ? first.offsetWidth + 16 : 320;
  };

  const onScrollTrack = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setActive(
      Math.min(
        photos.length,
        Math.max(1, Math.round(el.scrollLeft / step()) + 1)
      )
    );
  };

  const scroll = (dir) => {
    trackRef.current?.scrollBy({
      left: dir === "next" ? step() : -step(),
      behavior: "smooth",
    });
  };

  return (
    <section className="relative bg-[#060606] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div data-aos="fade-up" className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#feff00]">
              OUR GALLERY
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight sm:text-4xl lg:text-5xl">
              Inside <span className="text-stroke">Gymshala</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-400 sm:text-base">
              A glimpse of the floor, the machines and the energy.
            </p>
          </div>

          {/* Arrows */}
          <div className="flex shrink-0 gap-2">
            <button
              onClick={() => scroll("prev")}
              aria-label="Previous photos"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll("next")}
              aria-label="Next photos"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Slider: 1 + peek on mobile, 2 on tablet, 4 on desktop */}
      <div className="mx-auto mt-10 max-w-7xl pl-5 sm:pl-8 lg:px-10">
        <div
          ref={trackRef}
          onScroll={onScrollTrack}
          className="no-scrollbar flex snap-x snap-mandatory items-center gap-4 overflow-x-auto scroll-smooth pr-5 pb-2 sm:pr-8 lg:pr-0"
        >
          {photos.map((p) => (
            <figure
              key={p.src}
              data-aos="fade-up"
              className="w-[85%] shrink-0 snap-center overflow-hidden rounded-none border border-white/10 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="block h-auto w-full"
              />
            </figure>
          ))}
        </div>

        {/* Progress + counter */}
        <div className="mt-6 flex items-center gap-4 pr-5 sm:pr-8 lg:pr-0">
          <span className="text-sm font-black tabular-nums">
            {String(active).padStart(2, "0")}
            <span className="text-white/30">
              {" "}
              / {String(photos.length).padStart(2, "0")}
            </span>
          </span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#feff00] transition-[width] duration-150"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        </div>

        {/* CTA */}
        <div data-aos="fade-up" className="mt-8 flex justify-center pr-5 sm:pr-8 lg:pr-0">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-none border border-[#feff00] px-8 py-3.5 text-sm font-bold text-[#feff00] transition hover:bg-[#feff00] hover:text-black active:scale-95"
          >
            View Full Gallery
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
