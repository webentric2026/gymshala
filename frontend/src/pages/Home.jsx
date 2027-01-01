import { lazy, Suspense } from "react";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Programs from "../components/Programs";
import WhyChooseUs from "../components/WhyChooseUs";
import MembershipPlans from "../components/MembershipPlans";
import InteriorShowcase from "../components/InteriorShowcase";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";
import AOSOnMount from "../components/AOSOnMount";

// Below-the-fold video section: loaded lazily so its posters/video
// assets don't compete with the initial paint.
const GymInMotion = lazy(() => import("../components/GymInMotion"));

export default function Home() {
  return (
    <main className="min-h-screen bg-[#141414] font-sans antialiased">
      <Seo path="/" />
      <Navbar />
      <Hero />
      <InteriorShowcase />
      <Suspense fallback={null}>
        <AOSOnMount>
          <GymInMotion />
        </AOSOnMount>
      </Suspense>
      <Programs />
      <WhyChooseUs />
      <MembershipPlans />

      <Gallery />
      <Footer />
    </main>
  );
}
