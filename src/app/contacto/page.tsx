import { Navbar } from "@/components/Navbar";
import { ContactMapSection } from "@/components/ContactMapSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function ContactoPage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <div className="animate-subtle-enter w-full pt-6">
        <ContactMapSection />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}