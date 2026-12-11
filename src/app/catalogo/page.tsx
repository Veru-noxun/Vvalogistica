import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CATALOG_SERVICES } from "@/lib/site-config";

export default function CatalogoPage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <div className="animate-subtle-enter w-full py-10 sm:py-14">
        <div className="w-full px-3 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 rounded-full border border-[#651884] bg-[#000000]/90 px-4 py-1.5 text-xs font-semibold text-purple-100 backdrop-blur-md transition hover:border-[#FF8B00] hover:text-[#FF8B00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver a Servicios
            </Link>
          </div>

          {/* Contenedor completo del Catálogo de Servicios */}
          <div className="w-full rounded-2xl border border-[#651884]/80 bg-[#000000]/92 p-6 shadow-[0_10px_35px_rgba(101,24,132,0.3)] backdrop-blur-md sm:p-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full border border-[#FF8B00] bg-[#000000] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                  Portafolio Integral
                </span>
                <h1 className="font-serif-display mt-3 text-3xl font-bold text-white uppercase sm:text-4xl">
                  Catálogo de Servicios
                </h1>
              </div>
              <p className="max-w-xl text-xs text-purple-100/85 sm:text-sm">
                Soluciones especializadas de transporte internacional, courier,
                compras en el exterior, reexpedición y gestión aduanera.
              </p>
            </div>

            <div className="grid w-full gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CATALOG_SERVICES.map((srv) => (
                <article
                  key={srv.number}
                  className="rounded-2xl border border-[#651884]/70 bg-[#000000] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#FF8B00]"
                >
                  <span className="inline-block rounded-full border border-[#FF8B00]/60 bg-[#000000] px-2.5 py-0.5 text-[11px] font-bold text-[#FF8B00]">
                    {srv.number}
                  </span>
                  <h2 className="mt-2.5 text-sm font-bold text-white uppercase">
                    {srv.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-purple-100/80">
                    {srv.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-[#651884]/50 pt-3">
                    {srv.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs text-purple-100/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8B00]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}