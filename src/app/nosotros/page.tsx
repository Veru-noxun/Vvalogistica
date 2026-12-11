import { Navbar } from "@/components/Navbar";
import { NosotrosView } from "@/components/NosotrosView";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function NosotrosPage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <div className="animate-subtle-enter w-full">
        <NosotrosView />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}