import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import AOS from "aos";
import Home from "./pages/Home";
import AOSOnMount from "./components/AOSOnMount";

// Route-level code splitting: subpages (and the framer-motion powered
// floating buttons) load on demand instead of bloating the initial bundle.
const About = lazy(() => import("./pages/About"));
const Program = lazy(() => import("./pages/Program"));
const Training = lazy(() => import("./pages/Training"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const Reviews = lazy(() => import("./pages/Reviews"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const FloatingActions = lazy(() => import("./components/FloatingActions"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.refresh();
  }, [pathname]);
  return null;
}

// Fade out the static first-visit splash screen (see index.html) once the
// app is ready; repeat visits within the same session skip it entirely.
function useSplashScreen() {
  useEffect(() => {
    const splash = document.getElementById("splash");
    if (!splash) return undefined;

    const seen = (() => {
      try {
        return sessionStorage.getItem("gymshala-splash-seen") === "1";
      } catch {
        return false;
      }
    })();
    if (seen) {
      splash.remove();
      return undefined;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("gymshala-splash-seen", "1");
      } catch {
        // Storage unavailable (private mode) — splash still dismisses.
      }
      splash.classList.add("splash-done");
      window.setTimeout(() => splash.remove(), 500);
    };

    const minDelay = new Promise((resolve) => window.setTimeout(resolve, 650));
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
    Promise.all([minDelay, loaded]).then(finish);
    const hardTimeout = window.setTimeout(finish, 2500);
    return () => window.clearTimeout(hardTimeout);
  }, []);
}

// Prefetch lazy chunks during idle time (skipped on Save-Data) so
// navigation feels instant without competing with the initial load.
function useIdlePrefetch() {
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    const prefetch = () => {
      import("./pages/About");
      import("./pages/Program");
      import("./pages/Training");
      import("./pages/GalleryPage");
      import("./pages/Reviews");
      import("./pages/Contact");
      import("./pages/NotFound");
      import("./components/FloatingActions");
      import("./components/GymInMotion");
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(prefetch, 2000);
    return () => window.clearTimeout(id);
  }, []);
}

function App() {
  useSplashScreen();
  useIdlePrefetch();
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AOSOnMount><About /></AOSOnMount>} />
          <Route path="/programs" element={<AOSOnMount><Program /></AOSOnMount>} />
          <Route path="/training-and-workout" element={<AOSOnMount><Training /></AOSOnMount>} />
          <Route path="/gallery" element={<AOSOnMount><GalleryPage /></AOSOnMount>} />
          <Route path="/reviews" element={<AOSOnMount><Reviews /></AOSOnMount>} />
          <Route path="/contact" element={<AOSOnMount><Contact /></AOSOnMount>} />
          <Route path="*" element={<AOSOnMount><NotFound /></AOSOnMount>} />
        </Routes>
      </Suspense>
      <Suspense fallback={null}>
        <FloatingActions />
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
