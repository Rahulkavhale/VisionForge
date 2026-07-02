import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Solutions from "@/components/Solutions";
import HowItWorks from "@/components/HowItWorks";
import Technology from "@/components/Technology";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-base-900">
      <Navbar />
      <Hero />
      <TrustBar />
      <Solutions />
      <HowItWorks />
      <Technology />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
