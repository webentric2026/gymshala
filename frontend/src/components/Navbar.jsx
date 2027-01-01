import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo/logo.webp";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Program", to: "/programs" },
  { label: "Training", to: "/training-and-workout" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reviews", to: "/reviews" },
];

// Prefetch lazy route chunks on hover/focus so navigation feels instant.
const pagePreloads = {
  "/about": () => import("../pages/About"),
  "/programs": () => import("../pages/Program"),
  "/training-and-workout": () => import("../pages/Training"),
  "/gallery": () => import("../pages/GalleryPage"),
  "/reviews": () => import("../pages/Reviews"),
  "/contact": () => import("../pages/Contact"),
};
const preloadPage = (to) => {
  pagePreloads[to]?.();
};

const desktopLink = ({ isActive }) =>
  `relative py-1 text-[15px] font-medium transition ${isActive ? "text-[#feff00]" : "text-white/90 hover:text-[#feff00]"
  } ${isActive
    ? "after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-[#feff00]"
    : ""
  }`;

const mobileLink = ({ isActive }) =>
  `block rounded-none px-3 py-3 text-base font-medium transition ${isActive
    ? "bg-[#feff00]/10 text-[#feff00]"
    : "text-white/90 hover:bg-white/5 hover:text-[#feff00]"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Collapse the top info bar once the user scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + close on Escape while drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Temporary top info bar — hides on scroll */}
      <div
        className={`overflow-hidden bg-[#141414] transition-all duration-300 ${scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 border-b border-white/10 px-5 py-1.5 text-xs text-white/70 sm:px-8 sm:text-[13px] lg:px-10">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 shrink-0 text-[#feff00]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"
              />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span className="truncate">shop no 105, first floor, DDA Market, Block BG 6, Paschim Vihar, Delhi, 110063</span>
          </span>
          <a
            href="tel:+918287871015"
            className="inline-flex shrink-0 items-center gap-1.5 transition hover:text-[#feff00]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-[#feff00]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5.5C3 4.1 4.1 3 5.5 3h2L9 7l-1.5 1.5a12 12 0 0 0 5 5L14 12l4 1.5v2c0 1.4-1.1 2.5-2.5 2.5C9.6 18 6 14.4 6 8.5L3 8V5.5z"
              />
            </svg>
            +91 82878 71015
          </a>
        </div>
      </div>

      {/* Main navbar — transparent at top, black after scrolling */}
      <nav
        className={`relative z-50 transition-all duration-300 ${scrolled
          ? "border-b border-white/10 bg-[#141414]/95 shadow-lg backdrop-blur"
          : "border-b border-transparent bg-transparent"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-8 lg:px-10">
          {/* Logo */}
          <Link to="/" className="group leading-none">
            <div className="flex items-start gap-1">
              <span className="relative text-3xl font-black italic tracking-tight text-white">
                <img src={logo} alt="Gymshala gym, Paschim Vihar Delhi logo" className="h-10 w-auto sm:h-12" />
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
            {links.map((link) => (
              <li key={link.label}>
                {link.to ? (
                  <NavLink to={link.to} end={link.to === "/"} className={desktopLink} onMouseEnter={() => preloadPage(link.to)} onFocus={() => preloadPage(link.to)}>
                    {link.label}
                  </NavLink>
                ) : (
                  <a
                    href="#"
                    className="py-1 text-[15px] font-medium text-white/90 transition hover:text-[#feff00]"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            to="/contact"
            className="hidden rounded-none bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-[#feff00] hover:text-black lg:inline-block"
          >
            Join Now
          </Link>

          {/* Mobile toggle — morphs hamburger <-> X */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-[60] inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-none bg-white/10 text-white lg:hidden"
          >
            <span
              className={`block h-[2px] w-5 bg-current transition-all duration-300 ${open ? "translate-y-[7px] rotate-45" : ""
                }`}
            />
            <span
              className={`block h-[2px] w-5 bg-current transition-all duration-300 ${open ? "opacity-0" : "opacity-100"
                }`}
            />
            <span
              className={`block h-[2px] w-5 bg-current transition-all duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
            />
          </button>
        </div>
      </nav>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden={!open}
        className={`fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
      />

      {/* Mobile drawer — slides in from right, 70% width */}
      <aside
        className={`fixed right-0 top-0 z-40 flex h-dvh w-[70%] max-w-[320px] flex-col border-l border-white/10 bg-[#141414] shadow-2xl transition-transform duration-300 ease-out lg:hidden ${open ? "translate-x-0" : "translate-x-full"
          }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex flex-1 flex-col overflow-y-auto px-6 pb-8 pt-24">
          <ul className="flex flex-col gap-1">
            {links.map((link, i) => (
              <li
                key={link.label}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                className={`transition-all duration-300 ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                  }`}
              >
                {link.to ? (
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => preloadPage(link.to)}
                    onFocus={() => preloadPage(link.to)}
                    className={mobileLink}
                  >
                    {link.label}
                  </NavLink>
                ) : (
                  <a
                    href="#"
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className="block rounded-none px-3 py-3 text-base font-medium text-white/90 transition hover:bg-white/5 hover:text-[#feff00]"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className={`mt-4 block rounded-none bg-[#feff00] px-3 py-3 text-center text-base font-semibold text-black transition-all duration-300 ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
              }`}
            style={{ transitionDelay: open ? "350ms" : "0ms" }}
          >
            Join Now
          </Link>
          <div
            className={`mt-auto pt-8 text-xs leading-relaxed text-white/50 transition-all duration-300 ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
              }`}
            style={{ transitionDelay: open ? "420ms" : "0ms" }}
          >
            <p>Paschim Vihar, Delhi</p>
            <a href="tel:+918287871015" className="mt-1 block text-[#feff00]">
              +91 82878 71015
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}
