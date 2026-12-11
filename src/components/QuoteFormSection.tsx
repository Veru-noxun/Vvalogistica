"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function QuoteFormSection() {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState(
    "Transporte Internacional de Carga"
  );
  const [transportMode, setTransportMode] = useState("Marítimo");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !details.trim()) return;

    const whatsappNumber = (
      SITE_CONFIG.contact?.phones?.[0] || "59177246350"
    ).replace(/\D/g, "");

    const message = [
      `*Nueva Solicitud de Cotización - ${SITE_CONFIG.brandName || "VVA Logistics SRL"}*`,
      `• *Nombre:* ${fullName}`,
      company ? `• *Empresa:* ${company}` : null,
      `• *Correo:* ${email}`,
      phone ? `• *Teléfono:* ${phone}` : null,
      `• *Servicio:* ${serviceType}`,
      `• *Modalidad:* ${transportMode}`,
      `• *Detalle:* ${details}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="cotizar" className="relative w-full py-12 sm:py-16">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 text-center">
          <h2 className="font-serif-display text-3xl font-bold tracking-wide text-white uppercase sm:text-4xl">
            Cotiza tu Despacho
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs text-purple-100/85 sm:text-sm">
            Completa los datos de tu carga o servicio requerido y nuestro equipo
            te responderá a la brevedad con la mejor tarifa y ruta logística.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#651884]/85 border-t-4 border-t-[#FF8B00] bg-[#000000]/95 p-6 shadow-[0_14px_45px_rgba(101,24,132,0.4)] backdrop-blur-md sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                Nombre Completo *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ej. Carlos Mendoza"
                className="w-full rounded-xl border border-[#651884]/80 bg-[#0A0A0C] px-4 py-3 text-sm text-white placeholder-purple-200/40 outline-none transition focus:border-[#FF8B00]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                Empresa / Razón Social
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ej. Importadora Andina S.R.L."
                className="w-full rounded-xl border border-[#651884]/80 bg-[#0A0A0C] px-4 py-3 text-sm text-white placeholder-purple-200/40 outline-none transition focus:border-[#FF8B00]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                Correo Electrónico *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pricing@vva-logistics.com"
                className="w-full rounded-xl border border-[#651884]/80 bg-[#0A0A0C] px-4 py-3 text-sm text-white placeholder-purple-200/40 outline-none transition focus:border-[#FF8B00]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                Teléfono / WhatsApp
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="77246350"
                className="w-full rounded-xl border border-[#651884]/80 bg-[#0A0A0C] px-4 py-3 text-sm text-white placeholder-purple-200/40 outline-none transition focus:border-[#FF8B00]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                Tipo de Servicio Logístico
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full rounded-xl border border-[#651884]/80 bg-[#0A0A0C] px-4 py-3 text-sm text-white outline-none transition focus:border-[#FF8B00]"
              >
                <option value="Transporte Internacional de Carga">
                  Transporte Internacional de Carga
                </option>
                <option value="Courier Internacional (DHL, UPS, FedEx)">
                  Courier Internacional (DHL, UPS, FedEx)
                </option>
                <option value="Agente de Compras en el Exterior">
                  Agente de Compras en el Exterior
                </option>
                <option value="Reexpedición desde Chile (Iquique / Arica)">
                  Reexpedición desde Chile (Iquique / Arica)
                </option>
                <option value="Gestión y Asesoría Aduanera">
                  Gestión y Asesoría Aduanera
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                Modalidad de Transporte
              </label>
              <select
                value={transportMode}
                onChange={(e) => setTransportMode(e.target.value)}
                className="w-full rounded-xl border border-[#651884]/80 bg-[#0A0A0C] px-4 py-3 text-sm text-white outline-none transition focus:border-[#FF8B00]"
              >
                <option value="Marítimo">Marítimo</option>
                <option value="Aéreo">Aéreo</option>
                <option value="Terrestre">Terrestre</option>
                <option value="Multimodal">Multimodal</option>
                <option value="Courier Express">Courier Express</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-[11px] font-bold tracking-wider text-[#FF8B00] uppercase">
                Detalle de la Mercancía / Consulta *
              </label>
              <textarea
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe el tipo de mercancía, origen/destino, peso o volumen estimado y cualquier requerimiento especial..."
                className="w-full rounded-xl border border-[#651884]/80 bg-[#0A0A0C] px-4 py-3 text-sm text-white placeholder-purple-200/40 outline-none transition focus:border-[#FF8B00]"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#651884]/50 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-purple-200/75">
              * Campos obligatorios · Atención confidencial bajo normativa
              logística y aduanera.
            </p>

            <button
              type="submit"
              className="neon-dual-glow inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#8A12C4] via-[#B026FF] to-[#FF8B00] px-7 py-3 text-sm font-bold text-white transition hover:scale-[1.03]"
            >
              <Send className="h-4 w-4" />
              Enviar Solicitud de Cotización
            </button>
          </div>

          {submitted && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#FF8B00]/60 bg-[#651884]/25 px-4 py-3 text-xs font-medium text-white">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF8B00]" />
              <span>
                ¡Solicitud lista! Se abrió WhatsApp con los datos de tu
                cotización para atención directa.
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default QuoteFormSection;