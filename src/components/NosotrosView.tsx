"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Target,
  Eye,
  Globe2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Network,
  ChevronDown,
  Mail,
  Phone,
  User,
  Copy,
  Check,
  X,
} from "lucide-react";
import { SITE_CONFIG, CLIENT_MEDIA_ITEMS } from "@/lib/site-config";

interface OrgMember {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  photoSrc?: string;
}

const ORG_GERENCIA: OrgMember = {
  id: "operaciones",
  name: "PAMELA JHENNYFER SIÑANI POMA",
  role: "Ejecutiva de Operaciones logisticos",
  email: "pamela.s.operaciones@vvalogisticssrl.com",
  phone: "+591 77227850",
  photoSrc:
    "https://drive.google.com/thumbnail?id=1ixyxd3KuCI_-2C8vzIYzBExLQQzClj2C&sz=w1000",
};

const ORG_EJECUTIVOS: OrgMember[] = [
  {
    id: "contabilidad",
    name: "Noelia Villalba Velasquez",
    role: "Ejecutiva de contabilidad",
    email: "nvillalba.comercial@vvalogisticssrl.com",
    phone: "+591 72061512",
    photoSrc:
      "https://drive.google.com/thumbnail?id=1-EI8X0CXNX1KO1UJ8V7Orc460YsAn6Km&sz=w1000",
  },
  {
    id: "comercial-marketing",
    name: "JOSE ANTONIO CLAURE UGARTE",
    role: "Ejecutivo Comercial y Marketing",
    email: "aclaure.comercial@vvalogisticssrl.com",
    phone: "+591 77240290",
    photoSrc:
      "https://drive.google.com/thumbnail?id=1WWorGFMfHe_LKXK0r6s0tVfpmVcqwKDl&sz=w1000",
  },
  {
    id: "asesora-comercial",
    name: "CIELO KAREN MAMANI LENIZ",
    role: "Asesora Comercial",
    email: "cmamani.comercial@vvalogisticssrl.com",
    phone: "+591 72065068",
    photoSrc:
      "https://drive.google.com/thumbnail?id=1F2sdwZ0GeSGzId8K9tnHTH_Cov6IG-0w&sz=w1000",
  },
];

function OrgCard({
  member,
  featured = false,
  onSelect,
}: {
  member: OrgMember;
  featured?: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`group flex cursor-pointer flex-col items-center rounded-2xl border bg-[#050507] p-5 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:border-[#FF8B00] hover:shadow-[0_0_28px_rgba(255,139,0,0.3)] ${
        featured
          ? "w-full max-w-sm border-[#FF8B00] shadow-[0_0_24px_rgba(255,139,0,0.22)]"
          : "w-full border-[#651884]/85"
      }`}
    >
      <div className="mb-3 flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#9D4EDD] bg-[#141518] transition-transform duration-300 group-hover:scale-105">
        {member.photoSrc ? (
          <img
            src={member.photoSrc}
            alt={member.name}
            className="h-full w-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1 text-purple-200/75">
            <User className="h-8 w-8 text-[#FF8B00]" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Espacio Foto
            </span>
          </div>
        )}
      </div>

      <p className="font-serif-display text-sm font-bold text-white uppercase sm:text-base">
        {member.name}
      </p>
      <p className="mt-1 text-xs font-semibold text-[#FF8B00] sm:text-sm">
        {member.role}
      </p>
      <p className="mt-2.5 inline-flex items-center justify-center gap-1.5 break-all text-xs text-purple-100/90">
        <Mail className="h-3.5 w-3.5 shrink-0 text-[#B026FF]" />
        <span>{member.email}</span>
      </p>
      <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs text-purple-100/90">
        <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF8B00]" />
        <span>{member.phone}</span>
      </p>
    </div>
  );
}

function OrgMemberModal({
  member,
  onClose,
}: {
  member: OrgMember;
  onClose: () => void;
}) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1600);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl border-2 border-[#FF8B00] bg-[#08080e] p-4 text-center shadow-[0_0_50px_rgba(176,38,255,0.45)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 rounded-full border border-white/15 bg-[#141518] p-2 text-purple-200 transition hover:border-[#FF8B00] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mx-auto mb-4 h-40 w-40 overflow-hidden rounded-3xl border-2 border-[#9D4EDD] bg-[#141518] shadow-[0_0_24px_rgba(157,78,221,0.35)] sm:h-48 sm:w-48">
          {member.photoSrc ? (
            <img
              src={member.photoSrc}
              alt={member.name}
              className="h-full w-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-purple-200/75">
              <User className="h-12 w-12 text-[#FF8B00]" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Espacio Foto
              </span>
            </div>
          )}
        </div>

        <h4 className="font-serif-display text-lg font-bold text-white uppercase sm:text-xl">
          {member.name}
        </h4>
        <p className="mt-1 text-sm font-semibold text-[#FF8B00]">
          {member.role}
        </p>

        <div className="mt-6 space-y-3 text-left text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#651884]/70 bg-[#111119] p-3">
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-purple-200/60">
                Correo
              </span>
              <a
                href={`mailto:${member.email}`}
                className="block truncate text-white hover:text-[#FF8B00]"
              >
                {member.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(member.email, "email")}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#651884] bg-[#181822] px-2.5 py-1.5 text-xs text-white transition hover:border-[#FF8B00]"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#FF8B00]" />
                  Copiar
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#651884]/70 bg-[#111119] p-3">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-purple-200/60">
                Teléfono
              </span>
              <a
                href={`tel:${member.phone.replace(/\s+/g, "")}`}
                className="text-white hover:text-[#FF8B00]"
              >
                {member.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(member.phone, "phone")}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#651884] bg-[#181822] px-2.5 py-1.5 text-xs text-white transition hover:border-[#FF8B00]"
            >
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#FF8B00]" />
                  Copiar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NosotrosView() {
  const [isOrgChartOpen, setIsOrgChartOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<OrgMember | null>(null);

  return (
    <section className="relative w-full py-12 sm:py-16">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        {/* Encabezado Principal */}
        <div className="mb-10 rounded-3xl border-t-4 border-[#9D4EDD] bg-[#000000]/88 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF8B00] bg-[#141518] px-4 py-1 text-xs font-bold tracking-wider text-[#FF8B00] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Sobre Nosotros · {SITE_CONFIG.brandName}
            </span>
          </div>

          <h1 className="font-serif-display text-2xl font-bold tracking-wide text-white uppercase drop-shadow-[0_2px_14px_rgba(176,38,255,0.65)] sm:text-5xl">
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

          <div className="mt-7 flex flex-wrap items-stretch justify-center gap-5">
            <div className="inline-flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#651884]/85 bg-[#08080b] transition hover:border-[#FF8B00]">
              <img
                src="https://drive.google.com/thumbnail?id=1oOnTcWr6dHsAdEX9rLkYDXEslVKnYUPo&sz=w1600"
                alt="Nuestros Creadores"
                className="block h-56 w-full object-contain sm:h-80"
                referrerPolicy="no-referrer"
              />
              <div className="border-t border-[#651884]/40 px-5 py-3.5 text-center">
                <p className="font-serif-display text-base font-bold text-white uppercase">
                  Nuestros Creadores
                </p>
              </div>
            </div>

            <div className="inline-flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#651884]/85 bg-[#08080b] transition hover:border-[#FF8B00]">
              <img
                src="https://drive.google.com/thumbnail?id=1zecUSoQjJPvkspFzY0VUn9q9on81HVFd&sz=w1600"
                alt="Nuestro Equipo"
                className="block h-56 w-full object-contain sm:h-80"
                referrerPolicy="no-referrer"
              />
              <div className="border-t border-[#651884]/40 px-5 py-3.5 text-center">
                <p className="font-serif-display text-base font-bold text-white uppercase">
                  Nuestro Equipo
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="grid w-full gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#651884]/85 bg-[#000000]/92 p-6 shadow-[0_10px_30px_rgba(101,24,132,0.3)] backdrop-blur-md transition hover:border-[#FF8B00] sm:p-8">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#651884] to-[#B026FF] text-white">
              <Target className="h-6 w-6" />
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
              <Eye className="h-6 w-6" />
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

        <div className="relative z-20 mt-8 rounded-3xl border border-[#651884]/80 bg-[#000000]/92 p-6 text-center backdrop-blur-md sm:p-8">
          <button
            type="button"
            aria-expanded={isOrgChartOpen}
            aria-controls="organigrama-institucional"
            onClick={() => setIsOrgChartOpen((open) => !open)}
            className="neon-dual-glow inline-flex min-h-11 max-w-full flex-wrap items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8A12C4] via-[#B026FF] to-[#FF8B00] px-4 py-3 text-xs font-bold tracking-wide text-white transition hover:scale-[1.03] sm:px-7 sm:text-base"
          >
            <Network className="h-4 w-4" />
            ORGANIGRAMA INSTITUCIONAL
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isOrgChartOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOrgChartOpen && (
            <div
              id="organigrama-institucional"
              className="mt-7 rounded-2xl border border-[#651884]/80 bg-[#08080b] p-5 text-left sm:p-7"
            >
              <div className="mb-6 text-center">
                <p className="text-xs font-bold tracking-[0.18em] text-[#FF8B00] uppercase">
                  VVA LOGISTICS SRL
                </p>
                <h3 className="font-serif-display mt-1 text-xl font-bold text-white uppercase sm:text-2xl">
                  Organigrama Institucional
                </h3>
              </div>

              {/* Nivel 1: Gerencia General */}
              <div className="flex flex-col items-center">
                <OrgCard
                  member={ORG_GERENCIA}
                  featured
                  onSelect={() => setSelectedMember(ORG_GERENCIA)}
                />
                <div className="h-7 w-0.5 bg-gradient-to-b from-[#FF8B00] to-[#9D4EDD]" />
              </div>

              {/* Nivel 2: Ejecutivos */}
              <div className="grid gap-5 md:grid-cols-3">
                {ORG_EJECUTIVOS.map((member) => (
                  <OrgCard
                    key={member.id}
                    member={member}
                    onSelect={() => setSelectedMember(member)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal flotante que sobresale encima de todo */}
        {selectedMember && (
          <OrgMemberModal
            member={selectedMember}
            onClose={() => setSelectedMember(null)}
          />
        )}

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
                <Globe2 className="h-5 w-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-white uppercase">
                Cobertura Internacional
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-purple-100/80 sm:text-sm">
              Operamos con una sólida red de agentes y aliados estratégicos en
              los principales mercados globales:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SITE_CONFIG.coverageMarkets.map((market) => (
                <div
                  key={market}
                  className="flex min-w-0 items-center gap-2 rounded-xl border border-[#651884]/70 bg-[#000000] px-3.5 py-2.5 text-xs font-bold text-white transition hover:border-[#FF8B00] sm:text-sm"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF8B00]" />
                  <span className="min-w-0 break-words">{market}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Por qué elegirnos */}
          <div className="rounded-3xl border border-[#651884]/80 bg-[#000000]/92 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF8B00] bg-[#000000] text-[#FF8B00]">
                <ShieldCheck className="h-5 w-5" />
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
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8B00]" />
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
            {CLIENT_MEDIA_ITEMS.map((item) => {
              const driveVideoMatch =
                item.type === "video"
                  ? item.src.match(
                      /^https:\/\/drive\.google\.com\/file\/d\/([^/]+)/
                    )
                  : null;

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#651884]/70 bg-[#000000] transition hover:border-[#FF8B00]"
                >
                  <div className="aspect-video w-full overflow-hidden bg-black">
                    {item.type === "video" ? (
                      driveVideoMatch ? (
                        <iframe
                          src={`https://drive.google.com/file/d/${driveVideoMatch[1]}/preview`}
                          title={item.title}
                          className="h-full w-full border-0"
                          allow="autoplay"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          src={item.src}
                          controls
                          className="h-full w-full object-cover"
                        />
                      )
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
              );
            })}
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
          <Link
            className="neon-dual-glow inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#8A12C4] via-[#B026FF] to-[#FF8B00] px-7 py-3 text-sm font-bold text-white transition hover:scale-[1.03]"
            href="/#cotizar"
          >
            Solicitar Cotización
          </Link>
        </div>
      </div>
    </section>
  );
}
