"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { QuoteFormSection } from "@/components/QuoteFormSection";

const HERO_HIGHLIGHTS = [
  {
    label: "COBERTURA",
    value: "China · EE. UU. · Chile · Europa",
    image:
      "https://media.istockphoto.com/id/142986451/es/foto/estados-unidos-europa-y-china-interacci%C3%B3n.jpg?s=1024x1024&w=is&k=20&c=d2orvR5aCEFWuwGM3VgqRfUfGjZ8JEwxRyscsi-t9Qg=",
  },
  {
    label: "MODALIDADES",
    value: "Carga · Courier · Reexpedición",
    image:
      "https://www.larepublica.net/media-library/mercancias.png?id=67473465&width=1200&height=1200&coordinates=286%2C0%2C286%2C0",
  },
  {
    label: "SEDE CENTRAL",
    value: "La Paz · VVA Logistics SRL",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxSeDL9fwXij98LwxxEA6pojcnQ6bMf3fCcSoGbM0ULq8AXKzh5RmdmxoP&s=10",
  },
];

export function HeroSection() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    if (!quoteOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuoteOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [quoteOpen]);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[720px] w-full flex-col justify-start pt-0 pb-14 sm:min-h-[780px] lg:pb-20"
    >
      {/* Bloque principal pegado directamente al Navbar */}
      <div className="relative z-10 w-full border-b border-[#9D4EDD]/40 border-t-4 border-t-[#9D4EDD] bg-[#26272B]/55 py-8 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xs sm:py-10 lg:py-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="neon-orange-glow mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF8B00] bg-[#141518]/85 px-4 py-1.5 text-xs font-bold tracking-wide text-[#FF8B00] sm:text-sm">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#FF8B00]" />
            {SITE_CONFIG.heroBadge}
          </div>

          <h1 className="font-serif-display text-4xl leading-[1.08] font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] sm:text-6xl lg:text-[68px]">
            {SITE_CONFIG.brandName}
          </h1>

          <p className="mt-3 text-xl font-bold text-[#FF8B00] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-2xl lg:text-3xl">
            Conectando mercados internacionales, entregando resultados.
          </p>

          <p className="mt-4 w-full text-base leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-lg lg:text-xl">
            {SITE_CONFIG.heroDescription}
          </p>

          {/* Botones principales */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="neon-dual-glow inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#8A12C4] via-[#B026FF] to-[#FF8B00] px-7 py-3.5 text-sm font-bold text-white transition hover:scale-[1.03] sm:text-base"
            >
              Solicitar cotización
            </button>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-full border border-[#FF8B00]/80 bg-[#141518]/80 px-6 py-3.5 text-sm font-semibold text-[#FF8B00] transition hover:bg-[#FF8B00]/20 sm:text-base"
            >
              Ir a contacto
            </Link>
          </div>
        </div>
      </div>

      {/* 3 tarjetas horizontales con altura amplia para que se note completa cada imagen */}
      <div className="animate-subtle-enter relative z-10 mt-6 w-full px-3 sm:px-6 lg:px-8">
        <div className="grid w-full gap-5 sm:grid-cols-3">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className="group flex w-full flex-col overflow-hidden rounded-3xl border border-[#651884]/85 bg-[#000000]/92 shadow-[0_10px_35px_rgba(101,24,132,0.38)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#FF8B00]"
            >
              <div className="h-64 w-full overflow-hidden sm:h-72">
                <img
                  src={item.image}
                  alt={item.value}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                    idx === 1 ? "object-[50%_35%]" : "object-center"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col justify-center px-5 py-4">
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#FF8B00] uppercase">
                  {item.label}
                </p>
                <p className="mt-1.5 text-base font-bold text-white sm:text-lg">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2 tarjetas inferiores ocupando todo el ancho con efecto sutil */}
      <div className="animate-subtle-enter relative z-10 mt-6 w-full px-3 sm:px-6 lg:px-8">
        <div className="grid w-full gap-5 sm:grid-cols-2">
          <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#651884]/85 bg-[#000000]/92 shadow-[0_10px_35px_rgba(101,24,132,0.38)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#FF8B00]">
            <div className="h-48 w-full overflow-hidden">
              <img
                src="/images/air-freight.jpg"
                alt="Operación y courier VVA Logistics SRL"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#FF8B00] uppercase">
                  OPERACIÓN
                </span>
                <h2 className="mt-1.5 text-lg leading-snug font-bold text-white">
                  Carga internacional y courier DHL, UPS y FedEx
                </h2>
              </div>
              <p className="mt-3 text-xs text-purple-200/80">
                Seguimiento origen-destino
              </p>
            </div>
          </div>

          <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#FF8B00]/70 bg-[#000000]/92 shadow-[0_10px_35px_rgba(255,139,0,0.22)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#B026FF]">
            <div className="h-48 w-full overflow-hidden">
              <img
                src="/images/maritime-port.jpg"
                alt="Transporte multimodal y reexpedición VVA Logistics SRL"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#FF8B00] uppercase">
                  TRANSPORTE Y CHILE
                </span>
                <h2 className="mt-1.5 text-lg leading-snug font-bold text-white">
                  Multimodal marítimo, aéreo, terrestre y reexpedición
                </h2>
              </div>
              <p className="mt-3 text-xs text-purple-200/80">
                Agente de compras y aduanas
              </p>
            </div>
          </div>
        </div>
      </div>

      {quoteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#651884] bg-[#000000]/95 shadow-[0_12px_45px_rgba(101,24,132,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuoteOpen(false)}
              aria-label="Cerrar cotización"
              className="sticky top-4 z-20 float-right mr-4 mt-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FF8B00] bg-[#000000] text-white transition hover:bg-[#FF8B00] hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="[&>section]:py-6 [&>section]:sm:py-8">
              <QuoteFormSection />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
