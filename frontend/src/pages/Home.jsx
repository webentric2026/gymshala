import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Programs from "../components/Programs";
import WhyChooseUs from "../components/WhyChooseUs";
import MembershipPlans from "../components/MembershipPlans";
import InteriorShowcase from "../components/InteriorShowcase";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060606] font-sans antialiased">
      <Navbar />
      <Hero />
      <InteriorShowcase />
      <Programs />
      <WhyChooseUs />
      <MembershipPlans />

      <Gallery />
      <Footer />
    </main>
  );
}
