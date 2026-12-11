"use client";

import Link from "next/link";
import {
  Target,
  Eye,
  Globe2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, CLIENT_MEDIA_ITEMS } from "@/lib/site-config";

export function NosotrosView() {
  return (
    <section className="relative w-full py-12 sm:py-16">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        {/* Encabezado Principal */}
        <div className="mb-10 rounded-3xl border-t-4 border-[#9D4EDD] bg-[#000000]/88 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF8B00] bg-[#141518] px-4 py-1 text-xs font-bold tracking-wider text-[#FF8B00] uppercase">
              <Sparkles className="h-3.5 w-3.5"/>
              Sobre Nosotros · {SITE_CONFIG.brandName}
            </span>
          </div>

          <h1 className="font-serif-display text-3xl font-bold tracking-wide text-white uppercase drop-shadow-[0_2px_14px_rgba(176,38,255,0.65)] sm:text-5xl">
            {SITE_CONFIG.brandName}
          </h1>
          <p className="mt-2 text-base font-bold text-[#FF8B00] italic sm:text-xl">
            {SITE_CONFIG.tagline}
          </p>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-purple-100/90 sm:text-base">
            {SITE_CONFIG.companyIntro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="grid w-full gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#651884]/85 bg-[#000000]/92 p-6 shadow-[0_10px_30px_rgba(101,24,132,0.3)] backdrop-blur-md transition hover:border-[#FF8B00] sm:p-8">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#651884] to-[#B026FF] text-white">
              <Target className="h-6 w-6"/>
            </div>
            <h2 className="font-serif-display text-2xl font-bold text-white uppercase">
              Nuestra Misión
            </h2>
            <div className="mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-[#651884] to-[#FF8B00]" />
            <p className="mt-4 text-sm leading-relaxed text-purple-100/90 sm:text-base">
              {SITE_CONFIG.mission}
            </p>
          </div>

          <div className="rounded-3xl border border-[#FF8B00]/75 bg-[#000000]/92 p-6 shadow-[0_10px_30px_rgba(255,139,0,0.2)] backdrop-blur-md transition hover:border-[#B026FF] sm:p-8">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF8B00] to-[#B026FF] text-white">
              <Eye className="h-6 w-6"/>
            </div>
            <h2 className="font-serif-display text-2xl font-bold text-white uppercase">
              Nuestra Visión
            </h2>
            <div className="mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-[#FF8B00] to-[#651884]" />
            <p className="mt-4 text-sm leading-relaxed text-purple-100/90 sm:text-base">
              {SITE_CONFIG.vision}
            </p>
          </div>
        </div>

        {/* Cita / Respaldo Operativo */}
        <div className="mt-8 rounded-3xl border border-[#651884]/80 bg-gradient-to-r from-[#000000]/95 via-[#651884]/85 to-[#000000]/95 p-6 text-center shadow-lg backdrop-blur-md sm:p-8">
          <p className="font-serif-display text-xl font-bold text-white italic sm:text-2xl">
            {SITE_CONFIG.companyImageQuote}
          </p>
          <p className="mt-2 text-xs font-bold tracking-[0.16em] text-[#FF8B00] uppercase">
            {SITE_CONFIG.companyImageSubquote}
          </p>
        </div>

        {/* Cobertura Internacional y Por Qué Elegirnos */}
        <div className="mt-8 grid w-full gap-6 lg:grid-cols-12">
          {/* Cobertura */}
          <div className="rounded-3xl border border-[#651884]/80 bg-[#000000]/92 p-6 backdrop-blur-md sm:p-8 lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF8B00] bg-[#000000] text-[#FF8B00]">
                <Globe2 className="h-5 w-5"/>
              </div>
              <h3 className="font-serif-display text-xl font-bold text-white uppercase">
                Cobertura Internacional
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-purple-100/80 sm:text-sm">
              Operamos con una sólida red de agentes y aliados estratégicos en
              los principales mercados globales:
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {SITE_CONFIG.coverageMarkets.map((market) => (
                <div
                  key={market}
                  className="flex items-center gap-2 rounded-xl border border-[#651884]/70 bg-[#000000] px-3.5 py-2.5 text-xs font-bold text-white transition hover:border-[#FF8B00] sm:text-sm"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF8B00]" />
                  <span>{market}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Por qué elegirnos */}
          <div className="rounded-3xl border border-[#651884]/80 bg-[#000000]/92 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF8B00] bg-[#000000] text-[#FF8B00]">
                <ShieldCheck className="h-5 w-5"/>
              </div>
              <h3 className="font-serif-display text-xl font-bold text-white uppercase">
                ¿Por qué elegir VVA Logistics SRL?
              </h3>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SITE_CONFIG.whyChooseUs.map((reason) => (
                <div
                  key={reason}
                  className="flex items-start gap-2.5 rounded-xl border border-[#651884]/50 bg-[#000000] p-3 text-xs text-purple-100/90 transition hover:border-[#FF8B00] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8B00]"/>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Galería de Clientes y Operaciones */}
        <div className="mt-8 rounded-3xl border border-[#651884]/80 bg-[#000000]/92 p-6 backdrop-blur-md sm:p-8">
          <h3 className="font-serif-display mb-5 text-xl font-bold text-white uppercase sm:text-2xl">
            Operaciones y Clientes
          </h3>
          <div className="grid w-full gap-5 md:grid-cols-3">
            {CLIENT_MEDIA_ITEMS.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#651884]/70 bg-[#000000] transition hover:border-[#FF8B00]"
              >
                <div className="h-52 w-full overflow-hidden bg-black">
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      controls
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="p-4">
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="mt-1 text-xs text-purple-200/80">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Llamado a la acción */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#FF8B00]/70 bg-[#000000]/92 p-6 backdrop-blur-md sm:flex-row sm:p-8">
          <div>
            <h3 className="font-serif-display text-xl font-bold text-white">
              ¿Listo para coordinar tu próxima operación internacional?
            </h3>
            <p className="mt-1 text-xs text-purple-100/85 sm:text-sm">
              Nuestro equipo en La Paz está listo para asesorarte paso a paso.
            </p>
          </div>
          <Link className="neon-dual-glow inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#8A12C4] via-[#B026FF] to-[#FF8B00] px-7 py-3 text-sm font-bold text-white transition hover:scale-[1.03]" href="/#cotizar">
            Solicitar Cotización
          </Link>
        </div>
      </div>
    </section>
  );
}