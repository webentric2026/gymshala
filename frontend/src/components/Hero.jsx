import { Link } from "react-router-dom";
import hero from "../assets/imgs/hero.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#060606] text-white">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-[#feff00]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[#feff00]/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pb-10 pt-8 sm:px-8 sm:pb-12 md:pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 lg:px-10 lg:pb-12 lg:pt-8">
        {/* Left copy */}
        <div className="relative z-10 text-center sm:text-left">
          <p data-aos="fade-up" className="text-[11px] font-bold tracking-wide text-[#feff00] sm:text-xs">
            BEST FITNESS IN THE TOWN
          </p>

          <h1 data-aos="fade-up" data-aos-delay="80" className="mt-4 font-black uppercase leading-[0.95] tracking-tight">
            <span className="block text-4xl sm:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
              <span className="text-stroke">Make</span> <span>Your</span>
            </span>
            <span className="mt-1 block text-4xl sm:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
              Body Shape
            </span>
          </h1>

          <p data-aos="fade-up" data-aos-delay="160" className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-300 sm:mx-0 sm:text-[15px]">
            Unleash your potential and embark on a journey towards a stronger,
            fitter, and more confident you. Sign up for &apos;Make Your Body
            Shape&apos; now and witness the incredible transformation your body
            is capable of!
          </p>

          <div data-aos="fade-up" data-aos-delay="240" className="mt-6 flex justify-center sm:justify-start">
            <Link
              to="/contact"
              className="rounded-md bg-[#feff00] px-7 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(254,255,0,0.3)] transition hover:brightness-110 active:scale-95"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Right visual */}
        <div data-aos="zoom-in" data-aos-delay="120" className="relative flex items-center justify-center lg:justify-center">
          {/* yellow ring */}
          <div
            aria-hidden
            className="absolute h-[220px] w-[220px] rounded-full bg-[#3d3d08] sm:h-[280px] sm:w-[280px] lg:h-[300px] lg:w-[300px] xl:h-[340px] xl:w-[340px] 2xl:h-[400px] 2xl:w-[400px]"
          />
          <div
            aria-hidden
            className="absolute h-[150px] w-[150px] rounded-full bg-black sm:h-[190px] sm:w-[190px] lg:h-[205px] lg:w-[205px] xl:h-[230px] xl:w-[230px] 2xl:h-[270px] 2xl:w-[270px]"
          />

          {/* athlete image */}
          <img
            src={hero}
            alt="Fitness athlete"
            className="relative z-10 h-[260px] w-auto rounded-b-[2rem] object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] sm:h-[320px] lg:h-[330px] xl:h-[370px] 2xl:h-[430px]"
            loading="eager"
          />

          {/* watermark */}
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-2 left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap text-[15vw] font-black uppercase leading-none text-white/[0.06] sm:text-[16vw] lg:left-auto lg:right-90 lg:translate-x-0 lg:text-[5.5rem] xl:text-[6.5rem]"
          >
            gymshala
          </span>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/10 px-5 sm:px-8 lg:px-10">
          <div data-aos="fade-up" className="px-2 py-3 text-center sm:py-4">
            <p className="text-xl font-black text-[#feff00] sm:text-3xl">
              10+
            </p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400 sm:text-xs sm:normal-case sm:tracking-normal">
              Years of Service
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100" className="px-2 py-3 text-center sm:py-4">
            <p className="inline-flex items-center justify-center gap-1 text-xl font-black text-[#feff00] sm:text-3xl">
              4.5
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current sm:h-6 sm:w-6"
                aria-hidden
              >
                <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
              </svg>
            </p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400 sm:text-xs sm:normal-case sm:tracking-normal">
              Rating on Google
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200" className="px-2 py-3 text-center sm:py-4">
            <p className="inline-flex items-center justify-center gap-1.5 text-xl font-black text-[#feff00] sm:text-3xl">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 sm:h-7 sm:w-7"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4"
                />
              </svg>
              <span className="hidden sm:inline">Certified</span>
            </p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400 sm:text-xs sm:normal-case sm:tracking-normal">
              Certified Trainers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
