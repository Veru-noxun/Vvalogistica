"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { QuoteFormSection } from "@/components/QuoteFormSection";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const pathname = usePathname();
  const isNosotros = pathname === "/nosotros";
  const isServicios = pathname === "/servicios";
  const isCatalogo = pathname === "/catalogo";
  const isContacto = pathname === "/contacto";

  const navItems = [
    {
      label: "Inicio",
      href: "/#inicio",
      active: !isNosotros && !isServicios && !isCatalogo && !isContacto,
    },
    { label: "Nosotros", href: "/nosotros", active: isNosotros },
    { label: "Servicios", href: "/servicios", active: isServicios },
    {
      label: "Catálogo de Servicios",
      href: "/catalogo",
      active: isCatalogo,
    },
    { label: "Contacto", href: "/contacto", active: isContacto },
  ];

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

  const openQuoteModal = () => {
    setMobileOpen(false);
    setQuoteOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#651884]/80 bg-[#000000]/95 backdrop-blur-md">
        <div className="flex w-full items-center justify-between px-3 py-3 sm:px-6 lg:px-8">
          {/* Logo y Nombre */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-11 w-24 overflow-hidden rounded-xl border border-[#FF8B00]/70 bg-[#000000] shadow-md">
              <img
                src="/images/logo-clean.jpg"
                alt="Logo VVA Logistics SRL"
                className="h-full w-full object-contain p-1"
              />
            </div>
            <div>
              <p className="font-serif-display text-base font-bold text-white sm:text-lg">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-[9px] font-bold tracking-[0.14em] text-[#FF8B00] uppercase sm:text-[10px]">
                {SITE_CONFIG.brandSubtitle}
              </p>
            </div>
          </Link>

          {/* Navegación Desktop */}
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-semibold transition ${
                  item.active
                    ? "border-b-2 border-[#FF8B00] pb-1 text-[#FF8B00]"
                    : "text-white hover:text-[#FF8B00]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openQuoteModal}
              className="neon-dual-glow cursor-pointer rounded-full bg-gradient-to-r from-[#8A12C4] via-[#B026FF] to-[#FF8B00] px-5 py-2 text-sm font-bold text-white transition hover:scale-105"
            >
              Cotiza ahora
            </button>
          </nav>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className="inline-flex items-center justify-center rounded-xl border border-[#651884] bg-[#000000] p-2 text-white transition hover:border-[#FF8B00] hover:text-[#FF8B00] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Navegación Móvil */}
        {mobileOpen && (
          <div className="border-t border-[#651884]/70 bg-[#000000] px-4 py-4 md:hidden">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-semibold transition ${
                    item.active ? "text-[#FF8B00]" : "text-white hover:text-[#FF8B00]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={openQuoteModal}
                className="neon-dual-glow mt-2 inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#8A12C4] via-[#B026FF] to-[#FF8B00] px-5 py-2.5 text-sm font-bold text-white"
              >
                Cotiza ahora
              </button>
            </nav>
          </div>
        )}
      </header>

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
    </>
  );
}