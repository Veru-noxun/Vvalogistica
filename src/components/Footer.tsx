"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="animate-subtle-enter relative z-10 w-full border-t border-[#651884]/70 bg-gradient-to-r from-[#000000] via-[#651884] to-[#FF8B00] text-white">
      <div className="w-full px-3 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Marca y eslogan */}
          <div className="space-y-3">
            <div className="relative h-12 w-28 overflow-hidden rounded-xl border border-[#FF8B00]/65 bg-[#000000] shadow-md">
              <img
                src="/images/logo-clean.jpg"
                alt="Logo VVA Logistics SRL"
                className="h-full w-full object-contain p-1"
              />
            </div>
            <div>
              <p className="font-serif-display text-lg font-bold text-white">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-[10px] font-bold tracking-[0.14em] text-[#FF8B00] uppercase">
                {SITE_CONFIG.brandSubtitle}
              </p>
            </div>
            <p className="text-xs leading-relaxed text-purple-100/90">
              {SITE_CONFIG.brandName} · Servicios Logísticos y Comercio Exterior
            </p>
            <p className="text-xs italic text-purple-100/85">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Columna 2: Navegación */}
          <div>
            <h3 className="text-sm font-bold text-white">Navegación</h3>
            <ul className="mt-3 space-y-2 text-xs text-purple-100/90">
              <li>
                <Link
                  href="/#inicio"
                  className="transition hover:text-[#FF8B00]"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/nosotros"
                  className="transition hover:text-[#FF8B00]"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios"
                  className="transition hover:text-[#FF8B00]"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo"
                  className="transition hover:text-[#FF8B00]"
                >
                  Catálogo de Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/#cotizar"
                  className="transition hover:text-[#FF8B00]"
                >
                  Cotiza Ahora
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Servicios */}
          <div>
            <h3 className="text-sm font-bold text-white">Servicios</h3>
            <ul className="mt-3 space-y-2 text-xs text-purple-100/90">
              <li>
                <Link
                  href="/servicios"
                  className="transition hover:text-[#FF8B00]"
                >
                  a. Transporte y Courier
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios"
                  className="transition hover:text-[#FF8B00]"
                >
                  b. Compras y Agente en Chile
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios"
                  className="transition hover:text-[#FF8B00]"
                >
                  c. Gestión Aduanera y Seguro
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h3 className="text-sm font-bold text-white">
              Contacto · {SITE_CONFIG.brandName}
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-purple-100/95">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>{SITE_CONFIG.contact.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-white" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="transition hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              {SITE_CONFIG.contact.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-white" />
                  <a
                    href={`tel:${phone}`}
                    className="transition hover:underline"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Línea divisoria y barra inferior */}
        <div className="mt-8 flex w-full flex-col items-center justify-between gap-2 border-t border-white/25 pt-5 text-xs text-purple-100/90 sm:flex-row">
          <p>© 2026 {SITE_CONFIG.legalName}. Todos los derechos reservados.</p>
          <p>{SITE_CONFIG.legalName} · La Paz, Bolivia</p>
        </div>
      </div>
    </footer>
  );
}