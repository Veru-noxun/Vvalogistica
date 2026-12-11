import { Navbar } from "@/components/Navbar";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function CotizacionPage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <div className="animate-subtle-enter w-full pt-6">
        <QuoteFormSection />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}