"use client";

import { useState } from "react";
import {
  Ship,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Scale,
  Clock,
  Lock,
  Award,
} from "lucide-react";
import {
  SERVICE_CARDS,
  REGIME_TABS,
  PROCESS_STEPS,
  QUALITY_PILLARS,
  type ServiceCardItem,
} from "@/lib/site-config";

function renderServiceIcon(icon: ServiceCardItem["icon"]) {
  switch (icon) {
    case "ship":
      return <Ship className="h-5 w-5 text-white" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5 text-white" />;
    case "file":
      return <FileText className="h-5 w-5 text-white" />;
  }
}

function renderPillarIcon(icon: (typeof QUALITY_PILLARS)[number]["icon"]) {
  switch (icon) {
    case "scale":
      return <Scale className="h-4 w-4 text-[#FF8B00]" />;
    case "clock":
      return <Clock className="h-4 w-4 text-[#FF8B00]" />;
    case "lock":
      return <Lock className="h-4 w-4 text-[#FF8B00]" />;
    case "award":
      return <Award className="h-4 w-4 text-[#FF8B00]" />;
  }
}

export function ServicesSection({ isHome = false }: { isHome?: boolean }) {
  const [activeTabId, setActiveTabId] = useState(REGIME_TABS[0].id);
  const activeTab =
    REGIME_TABS.find((t) => t.id === activeTabId) ?? REGIME_TABS[0];

  return (
    <section id="servicios" className="relative w-full py-16 sm:py-20">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        {isHome && (
          <div className="animate-subtle-enter mb-12 text-center">
            <div className="inline-block rounded-3xl border border-[#651884] bg-[#000000]/92 px-8 py-4 shadow-[0_10px_35px_rgba(101,24,132,0.55)] backdrop-blur-md sm:px-12 sm:py-5">
              <p className="font-serif-display text-lg font-bold tracking-wide text-white sm:text-2xl lg:text-3xl">
                Servicios personalizados para empresas, emprendedores y
                particulares en cada etapa del proceso logístico.
              </p>
            </div>
          </div>
        )}

        {/* 3 Main Service Cards */}
        <div className="animate-subtle-enter grid w-full gap-6 md:grid-cols-3">
          {SERVICE_CARDS.map((card, idx) => (
            <div
              key={card.id}
              className="group relative overflow-hidden rounded-2xl border border-[#651884]/80 bg-[#000000]/92 p-6 shadow-[0_6px_28px_rgba(101,24,132,0.3)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#FF8B00] hover:shadow-[0_0_26px_rgba(176,38,255,0.3)]"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 ${
                  idx === 1
                    ? "bg-gradient-to-r from-[#FF8B00] via-[#FF9E1B] to-[#651884]"
                    : "bg-gradient-to-r from-[#651884] via-[#B026FF] to-[#FF8B00]"
                }`}
              />
              <div className="neon-purple-glow mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#651884] to-[#B026FF] transition-transform duration-300 group-hover:scale-105">
                {renderServiceIcon(card.icon)}
              </div>

              <h3 className="mb-4 text-lg font-bold text-white">
                {card.title}
              </h3>

              <ul className="space-y-2.5">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-purple-100/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8B00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Interactive Tabbed Detail Panel */}
        <div className="animate-subtle-enter mt-8 w-full rounded-2xl border border-[#651884]/80 bg-[#000000]/92 p-6 shadow-md backdrop-blur-md sm:p-7">
          <div className="mb-5 flex flex-wrap gap-2.5">
            {REGIME_TABS.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    isSelected
                      ? "neon-dual-glow bg-gradient-to-r from-[#651884] via-[#B026FF] to-[#FF8B00] text-white"
                      : "border border-[#651884] bg-[#000000] text-purple-100 hover:border-[#FF8B00] hover:text-[#FF8B00]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <h3 className="text-lg font-bold text-white sm:text-xl">
                {activeTab.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-purple-100/85">
                {activeTab.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end">
              {activeTab.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#651884] bg-[#000000] px-3 py-1.5 text-xs font-semibold text-[#FF8B00]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Operational Steps */}
        <div className="animate-subtle-enter mt-6 grid w-full gap-5 md:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#651884]/70 bg-[#000000]/92 p-5 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#FF8B00]"
            >
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#FF8B00] uppercase">
                {item.step} · {item.phase}
              </span>
              <h4 className="mt-1.5 text-base font-bold text-white">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-purple-100/80 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 4-Pillar Brand Banner Bar */}
        <div className="animate-subtle-enter bg-brand-bar mt-6 grid w-full grid-cols-2 gap-4 rounded-2xl px-6 py-4 text-white shadow-md sm:grid-cols-4">
          {QUALITY_PILLARS.map((pillar) => (
            <div
              key={pillar.label}
              className="flex items-center justify-center gap-2 text-xs font-semibold sm:text-sm"
            >
              {renderPillarIcon(pillar.icon)}
              <span>{pillar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}