import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { UbicacionSection } from "@/components/UbicacionSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <HeroSection />
      <ServicesSection isHome />
      <AboutSection />
      <UbicacionSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}