import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Programs from "../components/Programs";
import WhyChooseUs from "../components/WhyChooseUs";
import MembershipPlans from "../components/MembershipPlans";
import InteriorShowcase from "../components/InteriorShowcase";
import GymInMotion from "../components/GymInMotion";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#141414] font-sans antialiased">
      <Seo path="/" />
      <Navbar />
      <Hero />
      <InteriorShowcase />
      <GymInMotion />
      <Programs />
      <WhyChooseUs />
      <MembershipPlans />

      <Gallery />
      <Footer />
    </main>
  );
}
