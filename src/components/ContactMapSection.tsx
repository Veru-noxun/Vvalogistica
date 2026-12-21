"use client";

import { Building2, UserRound } from "lucide-react";

interface OrganigramaItem {
  id: number;
  name: string;
  initials: string;
  role: string;
}

const GENERAL_MANAGER: OrganigramaItem = {
  id: 1,
  name: "Mariana Rojas Salvatierra",
  initials: "MR",
  role: "Gerente General",
};

const DIRECT_REPORTS: OrganigramaItem[] = [
  {
    id: 2,
    name: "Valeria Cruz Mendoza",
    initials: "VC",
    role: "Ejecutiva de Operaciones Logísticas",
  },
  {
    id: 3,
    name: "Camila Flores Arce",
    initials: "CF",
    role: "Ejecutiva de Contabilidad",
  },
  {
    id: 4,
    name: "Diego Herrera Salinas",
    initials: "DH",
    role: "Ejecutivo Comercial y Marketing",
  },
];

const COMMERCIAL_ADVISOR: OrganigramaItem = {
  id: 5,
  name: "Lucía Méndez Rocha",
  initials: "LM",
  role: "Asesora Comercial",
};

function MemberCard({
  member,
  manager = false,
}: {
  member: OrganigramaItem;
  manager?: boolean;
}) {
  return (
    <article
      className={`w-full rounded-2xl border p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
        manager
          ? "max-w-md border-[#0E4770] bg-[#0E4770] text-white shadow-[#0E4770]/20"
          : "border-[#c5e2f0] bg-[#d9eef7] text-[#173b59]"
      }`}
    >
      <div
        className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
          manager
            ? "bg-white/15 text-white"
            : "bg-white text-[#0E4770] shadow-sm"
        }`}
      >
        {manager ? (
          <Building2 className="h-6 w-6" aria-hidden="true" />
        ) : (
          <span className="text-sm font-extrabold">{member.initials}</span>
        )}
      </div>
      <p
        className={`text-sm font-extrabold uppercase tracking-wide sm:text-base ${
          manager ? "text-white" : "text-[#173b59]"
        }`}
      >
        {member.name}
      </p>
      <p
        className={`mt-1 text-sm font-medium sm:text-base ${
          manager ? "text-blue-50" : "text-[#315c79]"
        }`}
      >
        {member.role}
      </p>
    </article>
  );
}

export function ContactMapSection() {
  return (
    <section
      id="organigrama"
      className="w-full overflow-hidden rounded-2xl bg-[#f8fafc] p-4 text-[#173b59] shadow-inner sm:p-8"
    >
      <header className="mb-8 text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-[#49799a] uppercase">
          VVA Logistics SRL
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-wide text-[#0E3558] uppercase sm:text-3xl">
          Organigrama Institucional
        </h2>
        <p className="mt-2 text-sm text-[#56758d]">
          Estructura organizacional
        </p>
      </header>

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center">
          <MemberCard member={GENERAL_MANAGER} manager />
          <div
            className="hidden h-8 w-0.5 bg-[#5c8dad] md:block"
            aria-hidden="true"
          />
        </div>

        <div className="relative grid gap-5 md:grid-cols-3 md:gap-6 md:before:absolute md:before:top-0 md:before:right-[16.666%] md:before:left-[16.666%] md:before:h-0.5 md:before:bg-[#5c8dad]">
          {DIRECT_REPORTS.map((member, index) => (
            <div
              key={member.id}
              className="relative flex flex-col items-center md:pt-8 md:before:absolute md:before:top-0 md:before:left-1/2 md:before:h-8 md:before:w-0.5 md:before:bg-[#5c8dad]"
            >
              <MemberCard member={member} />
              {index === DIRECT_REPORTS.length - 1 && (
                <>
                  <div
                    className="h-7 w-0.5 bg-[#5c8dad]"
                    aria-hidden="true"
                  />
                  <MemberCard member={COMMERCIAL_ADVISOR} />
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[#56758d]">
        <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
        Los nombres son ficticios; los cargos corresponden al organigrama
        institucional.
      </p>
    </section>
  );
}
