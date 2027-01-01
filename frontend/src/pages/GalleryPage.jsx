import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Import every gallery photo from src/assets/imgs at build time.
// Only files listed in META below are shown (excludes hero/diet-plan).
const modules = import.meta.glob("../assets/imgs/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

// Gym videos (compressed MP4 + WebP poster with the same stem).
const videoModules = import.meta.glob("../assets/vids/*.mp4", {
  eager: true,
  query: "?url",
  import: "default",
});
const posterModules = import.meta.glob("../assets/vids/*-poster.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

// filename -> { category, alt }
const META = {
  // ——— Physique ———
  "muscular-athlete-abs.webp": { category: "Physique", alt: "Muscular athlete showing defined abs" },
  "bodybuilder-hat-pose.webp": { category: "Physique", alt: "Bodybuilder in hat posing dramatically" },
  "two-men-posing-gym.webp": { category: "Physique", alt: "Two muscular men posing inside gym" },
  "three-men-back-flex.webp": { category: "Physique", alt: "Three men flexing backs in gym" },
  "three-bodybuilders-mirror-selfie.webp": { category: "Physique", alt: "Three bodybuilders taking gym mirror selfie" },
  "three-men-back-pose.webp": { category: "Physique", alt: "Three men doing back pose together" },
  "trio-back-muscles.webp": { category: "Physique", alt: "Trio displaying back muscles in gym" },
  "muscular-man-chain.webp": { category: "Physique", alt: "Muscular man with heavy chain around neck" },
  "two-men-mirror-flex.webp": { category: "Physique", alt: "Two men flexing for gym mirror photo" },
  "weighted-chest-dips.webp": { category: "Physique", alt: "Athlete doing weighted chest dips" },
  "fit-man-abs.webp": { category: "Physique", alt: "Fit man showing abs in gym" },
  "bodybuilder-overhead-stretch.webp": { category: "Physique", alt: "Bodybuilder stretching arms overhead posing" },
  "athlete-punching-bag.webp": { category: "Physique", alt: "Athlete leaning beside punching bag" },
  "bodybuilder-three-poses.webp": { category: "Physique", alt: "Bodybuilder collage in three poses" },
  "hooded-athlete-abs.webp": { category: "Physique", alt: "Hooded athlete showing abs" },
  "muscular-man-standing.webp": { category: "Physique", alt: "Muscular man standing in gym" },
  "bodybuilder-hands-behind-head.webp": { category: "Physique", alt: "Bodybuilder posing hands behind head" },
  "physique-arm-flex-selfie.webp": { category: "Physique", alt: "Muscular member flexing bicep in a mirror selfie" },
  "member-physique-with-coach.webp": { category: "Physique", alt: "Member showing physique progress with his coach" },
  "member-physique-coach-selfie.webp": { category: "Physique", alt: "Member physique check with coach in the mirror" },
  // ——— Gym (interior & strength equipment) ———
  "gym-floor-benches.webp": { category: "Gym", alt: "Modern gym floor with benches and weights" },
  "bench-press-barbells.webp": { category: "Gym", alt: "Bench press and barbells on gym floor" },
  "dumbbell-rack-cable-machine.webp": { category: "Gym", alt: "Dumbbell rack beside cable crossover machine" },
  "dumbbell-rack-mirror-wall.webp": { category: "Gym", alt: "Full dumbbell rack before mirrored wall" },
  "barbell-benches-training-floor.webp": { category: "Gym", alt: "Barbell benches lined under bright lights" },
  "weight-benches-row.webp": { category: "Gym", alt: "Row of weight benches with barbells" },
  "leg-press-dip-machines.webp": { category: "Gym", alt: "Leg press and dip workout machines" },
  "seated-machine-yellow-floor.webp": { category: "Gym", alt: "Seated machine on yellow gym floor" },
  "leg-extension-machine-room.webp": { category: "Gym", alt: "Leg extension machine in bright room" },
  "reception-desk-lockers.webp": { category: "Gym", alt: "Reception desk with lockers" },
  "cable-machine-punching-bag.webp": { category: "Gym", alt: "Cable machine bench and punching bag" },
  "lat-pulldown-leg-machines.webp": { category: "Gym", alt: "Lat pulldown and leg workout machines" },
  // ——— Cardio ———
  "spin-bikes-treadmills.webp": { category: "Cardio", alt: "Spin bikes and treadmills workout area" },
  "exercise-bikes-treadmill-zone.webp": { category: "Cardio", alt: "Exercise bikes and treadmill zone" },
  "spin-bike-workout.webp": { category: "Cardio", alt: "Member riding spin bike in gym" },
  "cardio-step-studio.webp": { category: "Cardio", alt: "Aerobic steps and weights in group studio" },
  "mirrored-group-fitness-studio.webp": { category: "Cardio", alt: "Mirrored group fitness studio" },
  "treadmills-motivation-wall.webp": { category: "Cardio", alt: "Treadmills beside motivational posters" },
  // ——— Yoga & group classes ———
  "kids-yoga-warrior-class.webp": { category: "Yoga", alt: "Kids yoga class holding warrior pose on mats" },
  "women-yoga-warrior-pose.webp": { category: "Yoga", alt: "Women in yoga class holding warrior pose" },
  "kids-yoga-tree-pose-class.webp": { category: "Yoga", alt: "Kids yoga class practising tree pose" },
  "women-yoga-warrior-class.webp": { category: "Yoga", alt: "Women's yoga class in warrior pose with arms raised" },
  "women-group-stretching-class.webp": { category: "Yoga", alt: "Women's group stretching and triangle pose class" },
  "group-forward-fold-class.webp": { category: "Yoga", alt: "Group forward-fold stretching class with coach" },
  "women-floor-workout-class.webp": { category: "Yoga", alt: "Women doing floor exercises in a group class" },
  "little-girl-yoga-warrior.webp": { category: "Yoga", alt: "Little girl holding warrior pose in yoga class" },
  "girls-yoga-poses-class.webp": { category: "Yoga", alt: "Girls practising yoga poses together on mats" },
  "yoga-bridge-pose-class.webp": { category: "Yoga", alt: "Yoga bridge pose class on mats" },
  // ——— Training ———
  "boxing-punchbag-training.webp": { category: "Training", alt: "Member boxing training on a heavy punchbag, coach holding it" },
  "seated-bicep-curl-machine.webp": { category: "Training", alt: "Member doing seated bicep curls on a machine" },
  "kid-exercise-ball-training.webp": { category: "Training", alt: "Child sitting on an exercise ball with trainer and family" },
};

// video stem -> { title, category, duration }
const VIDEO_META = {
  "group-workout-class": { title: "Group Workout Class", category: "Cardio", duration: "0:18" },
  "kids-fitness-class": { title: "Kids Fitness Class", category: "Training", duration: "0:30" },
  "leg-extension-machine": { title: "Leg Extension Machine", category: "Training", duration: "0:06" },
  "boxing-punchbag": { title: "Boxing Punchbag Training", category: "Training", duration: "0:23" },
  "spin-bike-training": { title: "Spin Bike Training", category: "Cardio", duration: "0:10" },
  "arm-wrestling": { title: "Arm Wrestling Challenge", category: "Training", duration: "0:10" },
  "barbell-deadlift": { title: "Barbell Deadlift", category: "Training", duration: "0:16" },
  "yoga-stretching-class": { title: "Yoga Stretching Class", category: "Yoga", duration: "0:21" },
  "glute-bridge-workout": { title: "Glute Bridge Workout", category: "Yoga", duration: "0:07" },
  "dumbbell-curl-coaching": { title: "Coach-Led Dumbbell Curls", category: "Training", duration: "0:22" },
  "dumbbell-workout-floor": { title: "Dumbbell Workout Floor", category: "Training", duration: "0:50" },
  "preacher-curl-training": { title: "Preacher Curl Training", category: "Training", duration: "0:40" },
  "barbell-squat-training": { title: "Barbell Squat With Spotter", category: "Training", duration: "0:17" },
  "physique-posing": { title: "Physique Posing", category: "Physique", duration: "0:11" },
  "dumbbell-curl-closeup": { title: "Dumbbell Curl Close-Up", category: "Training", duration: "0:29" },
  "kid-spin-bike": { title: "Kid on Spin Bike", category: "Cardio", duration: "0:14" },
  "preacher-curl-coaching": { title: "Preacher Curl With Coach", category: "Training", duration: "0:15" },
  "couple-spin-bike": { title: "Couple Spin Bike Session", category: "Cardio", duration: "0:20" },
  "step-workout-class": { title: "Step Workout Class", category: "Cardio", duration: "0:09" },
  "seated-machine-training": { title: "Seated Machine Training", category: "Training", duration: "0:38" },
  "group-fitness-class": { title: "Group Fitness Class", category: "Cardio", duration: "0:09" },
  "barbell-curl-training": { title: "Barbell Curl Training", category: "Training", duration: "0:27" },
  "leg-curl-machine": { title: "Leg Curl Machine", category: "Training", duration: "0:34" },
};

const photos = Object.entries(modules)
  .map(([path, url]) => {
    const file = path.split("/").pop();
    const meta = META[file];
    return meta ? { src: url, file, ...meta } : null;
  })
  .filter(Boolean)
  .sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));

const posterByStem = Object.fromEntries(
  Object.entries(posterModules).map(([path, url]) => [
    path.split("/").pop().replace("-poster.webp", ""),
    url,
  ])
);

const videos = Object.entries(videoModules)
  .map(([path, url]) => {
    const stem = path.split("/").pop().replace(/\.mp4$/i, "");
    const meta = VIDEO_META[stem];
    return meta ? { src: url, poster: posterByStem[stem], stem, ...meta } : null;
  })
  .filter(Boolean)
  .sort((a, b) => a.stem.localeCompare(b.stem));

const FILTERS = ["All", "Gym", "Physique", "Cardio", "Yoga", "Training", "Videos"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(null);
  const [videoIndex, setVideoIndex] = useState(null);
  const touchX = useRef(null);

  const isVideos = filter === "Videos";
  const visible = useMemo(
    () => (filter === "All" ? photos : photos.filter((p) => p.category === filter)),
    [filter]
  );
  const open = index !== null;
  const videoOpen = videoIndex !== null;

  const selectFilter = (f) => {
    setFilter(f);
    setIndex(null);
    setVideoIndex(null);
  };

  const closeVideo = useCallback(() => setVideoIndex(null), []);
  const stepVideo = useCallback(
    (dir) =>
      setVideoIndex((i) =>
        i === null ? i : (i + dir + videos.length) % videos.length
      ),
    []
  );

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

  // Keyboard nav + scroll lock while video viewer is open
  useEffect(() => {
    if (!videoOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeVideo();
      if (e.key === "ArrowRight") stepVideo(1);
      if (e.key === "ArrowLeft") stepVideo(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [videoOpen, closeVideo, stepVideo]);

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
    f === "All"
      ? photos.length
      : f === "Videos"
        ? videos.length
        : photos.filter((p) => p.category === f).length;

  return (
    <main className="min-h-screen bg-[#141414] font-sans text-white antialiased">
      <Seo path="/gallery" />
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
            <span className="sr-only"> — gym in Paschim Vihar, Delhi</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Tap any photo or video to view it full-screen. Use arrows, keyboard
            or swipe to browse.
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

      {/* Photo / video grid */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        {isVideos ? (
          videos.length === 0 ? (
            <p className="py-16 text-center text-sm text-gray-400">
              No videos yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {videos.map((v, vi) => (
                <button
                  key={v.stem}
                  onClick={() => setVideoIndex(vi)}
                  aria-label={`Play video: ${v.title}`}
                  className="gallery-enter group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-none border border-white/10 bg-[#141414] transition hover:border-[#feff00]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#feff00]"
                >
                  <img
                    src={v.poster}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/45">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#feff00] text-black shadow-[0_0_24px_rgba(254,255,0,0.35)] transition group-hover:scale-110">
                      <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden>
                        <path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.02 1.02 0 0 0 0-1.76L9.56 4.26A1.02 1.02 0 0 0 8 5.14z" />
                      </svg>
                    </span>
                  </span>
                  <span className="pointer-events-none absolute right-2 top-2 bg-black/60 px-2 py-1 text-[10px] font-bold tabular-nums text-white/90 backdrop-blur-sm">
                    {v.duration}
                  </span>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2.5 pt-8 text-left">
                    <span className="block truncate text-xs font-bold text-white">
                      {v.title}
                    </span>
                    <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-widest text-[#feff00]">
                      {v.category}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )
        ) : visible.length === 0 ? (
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
                className="gallery-enter group relative aspect-square cursor-zoom-in overflow-hidden rounded-none border border-white/10 bg-[#141414] transition hover:border-[#feff00]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#feff00]"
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
          className="fixed inset-0 z-[70] flex flex-col bg-[#141414]/95 backdrop-blur-sm"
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

      {/* Video viewer */}
      {videoOpen && videos[videoIndex] && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-[#141414]/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Video viewer: ${videos[videoIndex].title}`}
          onClick={closeVideo}
        >
          <div
            className="flex items-center justify-between px-4 py-3 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-black tabular-nums">
              {String(videoIndex + 1).padStart(2, "0")}
              <span className="text-white/40">
                {" "}
                / {String(videos.length).padStart(2, "0")}
              </span>
              <span className="ml-3 text-xs font-bold uppercase tracking-widest text-[#feff00]">
                {videos[videoIndex].category}
              </span>
            </span>
            <button
              onClick={closeVideo}
              aria-label="Close video viewer"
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
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <video
              key={videos[videoIndex].src}
              src={videos[videoIndex].src}
              poster={videos[videoIndex].poster}
              controls
              autoPlay
              playsInline
              aria-label={videos[videoIndex].title}
              className="max-h-full max-w-full rounded-none border border-white/10 object-contain"
            />
            <button
              onClick={() => stepVideo(-1)}
              aria-label="Previous video"
              className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-none border border-white/20 bg-black/50 text-white transition hover:border-[#feff00] hover:text-[#feff00] sm:left-4 sm:h-12 sm:w-12"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => stepVideo(1)}
              aria-label="Next video"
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
            {videos[videoIndex].title} · {videos[videoIndex].duration}
          </p>
        </div>
      )}

      <Footer />
    </main>
  );
}
