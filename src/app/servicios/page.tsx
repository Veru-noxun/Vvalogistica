import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function ServiciosPage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <div className="animate-subtle-enter w-full">
        <div className="w-full px-3 pt-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#651884] bg-[#000000]/90 px-4 py-1.5 text-xs font-semibold text-purple-100 backdrop-blur-md transition hover:border-[#FF8B00] hover:text-[#FF8B00]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al Inicio
          </Link>
        </div>
        <ServicesSection />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}