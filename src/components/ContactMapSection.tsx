"use client";

import { useState } from "react";
import { Phone, Mail, UserCircle2 } from "lucide-react";

interface ContactoOrganigramaItem {
  id: number;
  photo: string;
  role: string;
  phone: string;
  email: string;
}

const CONTACTOS_FICTICIOS: ContactoOrganigramaItem[] = [
  {
    id: 1,
    photo: "/images/team/miembro-1.jpg",
    role: "Gerencia General",
    phone: "70011001",
    email: "gerencia.ficticio1@vva-logistics.com",
  },
  {
    id: 2,
    photo: "/images/team/miembro-2.jpg",
    role: "Jefatura de Operaciones",
    phone: "70011002",
    email: "operaciones.ficticio2@vva-logistics.com",
  },
  {
    id: 3,
    photo: "/images/team/miembro-3.jpg",
    role: "Coordinación de Comercio Exterior y Aduanas",
    phone: "70011003",
    email: "aduanas.ficticio3@vva-logistics.com",
  },
  {
    id: 4,
    photo: "/images/team/miembro-4.jpg",
    role: "Agente de Compras y Carga (Chile / Exterior)",
    phone: "70011004",
    email: "compras.ficticio4@vva-logistics.com",
  },
  {
    id: 5,
    photo: "/images/team/miembro-5.jpg",
    role: "Atención al Cliente y Seguimiento de Carga",
    phone: "70011005",
    email: "seguimiento.ficticio5@vva-logistics.com",
  },
  {
    id: 6,
    photo: "/images/team/miembro-6.jpg",
    role: "Administración, Pagos y Seguros",
    phone: "70011006",
    email: "administracion.ficticio6@vva-logistics.com",
  },
];

export function ContactMapSection() {
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  return (
    <section id="contacto" className="relative w-full pt-4 pb-16">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        {/* 1 a 6: (FOTO - CARGO - CELULAR - CORREO) */}
        <div className="animate-subtle-enter w-full rounded-2xl border border-[#651884]/80 bg-[#000000]/92 p-6 backdrop-blur-md sm:p-8">
          <h3 className="font-serif-display mb-5 text-xl font-bold text-white uppercase">
            Organigrama de la Empresa
          </h3>
          <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACTOS_FICTICIOS.map((member) => {
              const hasError = Boolean(imgErrors[member.id]);
              return (
                <div
                  key={member.id}
                  className="flex items-center gap-4 rounded-2xl border border-[#651884]/70 bg-[#000000] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#FF8B00]"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#FF8B00] bg-[#000000]">
                    {hasError ? (
                      <UserCircle2 className="h-9 w-9 text-[#FF8B00]" />
                    ) : (
                      <img
                        src={member.photo}
                        alt={member.role}
                        onError={() =>
                          setImgErrors((prev) => ({
                            ...prev,
                            [member.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold tracking-wider text-[#FF8B00] uppercase">
                      {member.id}.
                    </span>
                    <p className="truncate text-sm font-bold text-white">
                      {member.role}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-purple-100/85">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF8B00]" />
                      <span className="truncate">{member.phone}</span>
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-purple-100/85">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF8B00]" />
                      <span className="truncate">{member.email}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}