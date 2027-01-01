import { useRef } from "react";
import { Link } from "react-router-dom";
import featuredVideo from "../assets/vids/dumbbell-curl-coaching.mp4";
import featuredPoster from "../assets/vids/dumbbell-curl-coaching-poster.webp";
import boxingVideo from "../assets/vids/boxing-punchbag.mp4";
import boxingPoster from "../assets/vids/boxing-punchbag-poster.webp";
import kidsVideo from "../assets/vids/kids-fitness-class.mp4";
import kidsPoster from "../assets/vids/kids-fitness-class-poster.webp";
import spinVideo from "../assets/vids/spin-bike-training.mp4";
import spinPoster from "../assets/vids/spin-bike-training-poster.webp";
import yogaVideo from "../assets/vids/yoga-stretching-class.mp4";
import yogaPoster from "../assets/vids/yoga-stretching-class-poster.webp";
import groupVideo from "../assets/vids/group-workout-class.mp4";
import groupPoster from "../assets/vids/group-workout-class-poster.webp";
import coupleVideo from "../assets/vids/couple-spin-bike.mp4";
import couplePoster from "../assets/vids/couple-spin-bike-poster.webp";
import posingVideo from "../assets/vids/physique-posing.mp4";
import posingPoster from "../assets/vids/physique-posing-poster.webp";

const clips = [
  { src: boxingVideo, poster: boxingPoster, title: "Boxing Punchbag", duration: "0:23" },
  { src: kidsVideo, poster: kidsPoster, title: "Kids Fitness Class", duration: "0:30" },
  { src: spinVideo, poster: spinPoster, title: "Spin Bike Training", duration: "0:10" },
  { src: yogaVideo, poster: yogaPoster, title: "Yoga Stretching", duration: "0:21" },
  { src: groupVideo, poster: groupPoster, title: "Group Workout", duration: "0:18" },
  { src: coupleVideo, poster: couplePoster, title: "Spin Bike Session", duration: "0:20" },
  { src: posingVideo, poster: posingPoster, title: "Physique Posing", duration: "0:11" },
];

export default function GymInMotion() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const first = trackRef.current?.querySelector("figure");
    const step = first ? first.offsetWidth + 16 : 300;
    trackRef.current?.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20 lg:py-24">
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-6 select-none text-[18vw] font-black uppercase leading-none text-white/[0.03] lg:text-[9rem]"
      >
        In Motion
      </span>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div
          data-aos="fade-up"
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#feff00]">
              <span className="inline-block h-px w-8 bg-[#feff00]" />
              GYM IN MOTION
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-[1.02] sm:text-4xl lg:text-5xl">
              Watch the floor <span className="text-stroke">come alive</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-[15px]">
              Real members, real coaching — straight from the Gymshala floor.
              Press play and feel the energy before you walk in.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to="/gallery"
              className="rounded-none border border-[#feff00] px-6 py-2.5 text-sm font-bold text-[#feff00] transition hover:bg-[#feff00] hover:text-black active:scale-95"
            >
              All videos
            </Link>
            <button
              onClick={() => scroll("prev")}
              aria-label="Previous videos"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll("next")}
              aria-label="Next videos"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-white/15 text-white transition hover:border-[#feff00] hover:text-[#feff00] active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Featured wide clip */}
        <figure
          data-aos="fade-up"
          className="group relative mt-10 overflow-hidden rounded-none border border-white/10 bg-[#141414]"
        >
          <video
            src={featuredVideo}
            poster={featuredPoster}
            preload="none"
            controls
            playsInline
            aria-label="Coach-led dumbbell curl training at Gymshala"
            className="aspect-video w-full object-cover"
          />
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 pb-16 sm:p-6 sm:pb-16">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#feff00]">
                Coach-Led Training
              </p>
              <p className="mt-1 text-lg font-extrabold leading-tight sm:text-xl">
                Dumbbell curls, corrected rep by rep
              </p>
            </div>
          </figcaption>
        </figure>

        {/* Portrait clip slider */}
        <div
          ref={trackRef}
          className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
        >
          {clips.map((c, i) => (
            <figure
              key={c.src}
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 80}
              className="group relative w-[72%] shrink-0 snap-center overflow-hidden rounded-none border border-white/10 bg-[#141414] sm:w-[44%] lg:w-[calc((100%-3rem)/4)]"
            >
              <video
                src={c.src}
                poster={c.poster}
                preload="none"
                controls
                playsInline
                aria-label={`${c.title} video at Gymshala`}
                className="block aspect-[3/4] w-full object-cover"
              />
              <span className="pointer-events-none absolute right-3 top-3 bg-black/60 px-2 py-1 text-[10px] font-bold tabular-nums text-white/90 backdrop-blur-sm">
                {c.duration}
              </span>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10">
                <span className="truncate text-sm font-bold">{c.title}</span>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-[#feff00]">
                  Play
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
