"use client";

import { useState, useEffect } from "react";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  ExternalLink,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { QuoteFormSection } from "@/components/QuoteFormSection";

export function UbicacionSection() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const lat = SITE_CONFIG.contact.mapCoords.lat;
  const lng = SITE_CONFIG.contact.mapCoords.lng;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.015}%2C${lat - 0.01}%2C${lng + 0.015}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
  const addressQuery = encodeURIComponent(SITE_CONFIG.contact.address);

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
    <section id="ubicacion" className="relative w-full pt-4 pb-16">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <h2 className="font-serif-display inline-block rounded-2xl border border-[#651884]/85 bg-[#000000]/85 px-7 py-2.5 text-2xl font-bold tracking-wide text-white uppercase shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-md drop-shadow-[0_2px_10px_rgba(176,38,255,0.6)] sm:text-4xl">
            Nos Ubicamos
          </h2>
        </div>

        <div className="animate-subtle-enter grid w-full items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#651884]/80 bg-[#000000]/94 p-6 shadow-md backdrop-blur-md sm:p-7 lg:col-span-4">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#651884] bg-[#000000] text-[#FF8B00]">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                    Razón Social
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    {SITE_CONFIG.brandShort}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#651884] bg-[#000000] text-[#FF8B00]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                    Dirección y Coordenadas
                  </p>
                  <a
                    href={SITE_CONFIG.contact.googleMapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-sm text-purple-100/90 hover:text-[#FF8B00]"
                  >
                    {SITE_CONFIG.contact.address}
                  </a>
                  <p className="mt-1 text-xs text-purple-200/75">
                    Coordenadas: {lat}, {lng}
                  </p>
                  <div className="mt-1 flex gap-3 text-xs font-semibold">
                    <a
                      href={SITE_CONFIG.contact.googleMapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#FF8B00] hover:underline"
                    >
                      Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${addressQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-200 hover:text-[#FF8B00]"
                    >
                      Ver dirección
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#651884] bg-[#000000] text-[#FF8B00]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                    Teléfono / WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm text-purple-100/90">
                    {SITE_CONFIG.contact.phones.join(" / ")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#651884] bg-[#000000] text-[#FF8B00]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="mt-0.5 block text-sm font-medium text-white hover:text-[#FF8B00]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#651884] bg-[#000000] text-[#FF8B00]">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                    Información de contacto
                  </p>
                  <a
                    href={SITE_CONFIG.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-sm font-medium text-white hover:text-[#FF8B00]"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="neon-dual-glow mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#651884] via-[#B026FF] to-[#FF8B00] px-6 py-3 text-sm font-bold text-white transition hover:scale-[1.02]"
            >
              Cotiza un Servicio
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#651884]/80 bg-[#000000] shadow-md lg:col-span-8">
            <iframe
              title="Ubicación de VVA Logistics SRL - Av. Las Delicias Nro. 1000, Zona Villa Fátima, La Paz"
              src={mapUrl}
              className="h-[340px] w-full border-0 lg:h-full lg:min-h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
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