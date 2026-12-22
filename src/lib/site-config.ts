export interface ServiceCardItem {
  id: string;
  title: string;
  icon: "ship" | "shield" | "file";
  items: string[];
}

export interface CatalogServiceItem {
  number: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface RegimeTab {
  id: string;
  label: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export interface OrgMember {
  id: number;
  photo: string;
  role: string;
  phone: string;
  email: string;
}

export interface ClientMediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  title: string;
  caption: string;
}

export const SITE_CONFIG = {
  brandName: "VVA Logistics SRL",
  brandShort: "VVA Logistics SRL",
  brandSubtitle: "FREIGHT FORWARDING - AGENTE DE CARGA INTERNACIONAL",
  legalName: "VVA Logistics SRL",
  tagline: '"Eficientes para gente exigente"',
  heroBadge: "VVA Logistics SRL · Freight Forwarding · Logística Internacional",
  heroTitle: "VVA Logistics SRL — Comercio Exterior Sin Fronteras",
  heroDescription:
    "En VVA Logistics SRL somos especialistas en Freight Forwarding, logística internacional y gestión de operaciones de comercio exterior. Soluciones integrales para empresas, emprendedores y particulares desde la búsqueda de proveedores hasta la entrega en destino.",
  heroPills: [
    "Transporte Internacional de Carga",
    "Courier y Compras en el Exterior",
    "Agente en Chile y Reexpedición",
    "Gestión Aduanera y Seguro",
  ],
  companyIntro: [
    "En VVA Logistics SRL somos especialistas en Freight Forwarding, logística internacional y gestión de operaciones de comercio exterior. Ofrecemos soluciones integrales para empresas, emprendedores y particulares, facilitando sus operaciones de importación y transporte de mercancías desde diferentes mercados internacionales.",
    "Nuestro compromiso es brindar servicios personalizados que permitan optimizar costos, reducir tiempos y simplificar cada etapa del proceso logístico, desde la búsqueda de proveedores y adquisición de productos hasta el transporte y entrega de la mercancía en destino.",
  ],
  mission:
    "Ser el socio logístico preferido de nuestros clientes, construyendo relaciones de lealtad duraderas basadas en la excelencia operativa y la confiabilidad inquebrantable en cada eslabón de la cadena de suministro.",
  vision:
    "Ser reconocidos para el año 2031 como el agente de carga referente en La Paz, Bolivia, distinguidos por nuestro compromiso, lealtad, integridad y el trato humano hacia nuestros clientes y aliados.",
  companyImageQuote: '"Compromiso, lealtad y precisión en cada operación"',
  companyImageSubquote: "RESPALDO OPERATIVO Y HUMANO · VVA Logistics SRL",
  coverageMarkets: [
    "China",
    "Estados Unidos",
    "Panamá",
    "Chile",
    "Europa",
    "Otros destinos internacionales",
  ],
  whyChooseUs: [
    "Soluciones integrales de comercio exterior",
    "Gestión de compras y búsqueda de proveedores",
    "Coordinación de pagos internacionales",
    "Diferentes alternativas de transporte internacional",
    "Manejo de paquetes pequeños y carga comercial",
    "Asesoramiento en procesos aduaneros",
    "Gestión de seguros de carga",
    "Atención personalizada",
    "Red de agentes y colaboradores internacionales",
    "Compromiso con la eficiencia, seguridad y transparencia",
  ],
  contact: {
    address: "Av. Las Delicias Nro. 1000 Zona Villa Fátima, La Paz, Bolivia",
    shortAddress: "Av. Las Delicias Nro. 1000, Villa Fátima, La Paz",
    phones: ["77248350"],
    whatsappNumber: "59177248350",
    email: "pricing@vva-logistics.com",
    facebookUrl:
      "https://www.facebook.com/profile.php?id=100095599119707&locale=es_LA",
    googleMapsShareUrl: "https://maps.app.goo.gl/W1TWBb75a1k8a8hk7",
    schedule: "Lunes a Viernes: 08:30 - 18:30 · Sábados: 09:00 - 12:30",
    mapCoords: {
      lat: -16.4936,
      lng: -68.1206,
    },
  },
} as const;

export const CLIENT_MEDIA_ITEMS: ClientMediaItem[] = [
  {
    id: "cliente-1",
    type: "image",
    src: "/images/clients/cliente-1.jpg",
    title: "Operación de Carga Comercial · VVA Logistics SRL",
    caption: "Foto de cliente / operación logística",
  },
  {
    id: "cliente-2",
    type: "image",
    src: "/images/clients/cliente-2.jpg",
    title: "Consolidación y Entrega · VVA Logistics SRL",
    caption: "Foto de cliente / carga en destino",
  },
  {
    id: "cliente-3",
    type: "video",
    src: "https://drive.google.com/file/d/1ZFpXN1Q5MudiJrOtSl94GQ50qUe5J8ZO/view?usp=sharing",
    title: "Video de Cliente · VVA Logistics SRL",
    caption: "Video de cliente / seguimiento",
  },
];

export const ORG_CHART_MEMBERS: OrgMember[] = [
  {
    id: 1,
    photo: "/images/team/miembro-1.jpg",
    role: "Cargo 1",
    phone: "Celular 1",
    email: "correo1@vva-logistics.com",
  },
  {
    id: 2,
    photo: "/images/team/miembro-2.jpg",
    role: "Cargo 2",
    phone: "Celular 2",
    email: "correo2@vva-logistics.com",
  },
  {
    id: 3,
    photo: "/images/team/miembro-3.jpg",
    role: "Cargo 3",
    phone: "Celular 3",
    email: "correo3@vva-logistics.com",
  },
  {
    id: 4,
    photo: "/images/team/miembro-4.jpg",
    role: "Cargo 4",
    phone: "Celular 4",
    email: "correo4@vva-logistics.com",
  },
  {
    id: 5,
    photo: "/images/team/miembro-5.jpg",
    role: "Cargo 5",
    phone: "Celular 5",
    email: "correo5@vva-logistics.com",
  },
  {
    id: 6,
    photo: "/images/team/miembro-6.jpg",
    role: "Cargo 6",
    phone: "Celular 6",
    email: "correo6@vva-logistics.com",
  },
];

export const CATALOG_SERVICES: CatalogServiceItem[] = [
  {
    number: "01",
    title: "TRANSPORTE INTERNACIONAL DE CARGA",
    summary:
      "Gestionamos y coordinamos operaciones de transporte internacional mediante diferentes modalidades, adaptándonos a las características y necesidades de cada mercancía.",
    bullets: [
      "Transporte marítimo internacional",
      "Transporte aéreo internacional",
      "Transporte terrestre internacional",
      "Coordinación de carga internacional",
      "Consolidación y desconsolidación de mercancías",
      "Seguimiento y monitoreo de carga",
      "Almacenamiento de mercancías",
      "Logística integral puerta a puerta, según las características de cada operación",
    ],
  },
  {
    number: "02",
    title: "SERVICIOS DE COURIER Y PAQUETERÍA INTERNACIONAL",
    summary:
      "Ofrecemos soluciones para el manejo y transporte de paquetes pequeños y mercancías mediante operadores internacionales de Courier como DHL, UPS y FedEx.",
    bullets: [
      "Gestión de envíos provenientes de Estados Unidos, Panamá y Europa",
      "Transporte de compras personales, productos comerciales, paquetes y mercancías de pequeñas dimensiones",
    ],
  },
  {
    number: "03",
    title: "COMPRAS INTERNACIONALES Y BÚSQUEDA DE PROVEEDORES",
    summary:
      "Facilitamos las operaciones de adquisición de productos en mercados internacionales, brindando asistencia durante el proceso de compra.",
    bullets: [
      "Búsqueda y localización de proveedores internacionales",
      "Identificación de productos y alternativas comerciales",
      "Gestión de compras internacionales",
      "Compras mediante plataformas como Amazon, Ebay y AliExpress",
      "Coordinación de adquisiciones en mercados internacionales",
      "Gestión y coordinación de pagos a proveedores",
      "Asistencia en el proceso de adquisición y envío de mercancías",
    ],
  },
  {
    number: "04",
    title: "AGENTE DE COMPRAS Y CARGA EN CHILE",
    summary:
      "Contamos con un agente de compras y carga en Chile, mediante el cual facilitamos la adquisición de productos y mercancías para nuestros clientes.",
    bullets: [
      "Búsqueda de proveedores en Chile",
      "Gestión de compras y adquisiciones",
      "Coordinación de pagos a proveedores",
      "Recepción y manejo de mercancías",
      "Coordinación de transporte internacional",
      "Servicio de reexpedición de mercancías desde Chile hacia Bolivia",
    ],
  },
  {
    number: "05",
    title: "SERVICIO DE REEXPEDICIÓN INTERNACIONAL",
    summary:
      "Ofrecemos soluciones de reexpedición de mercancías, coordinando la recepción, manejo y traslado de productos desde diferentes puntos de origen hacia Bolivia.",
    bullets: [
      "Especial atención a las operaciones provenientes de Chile",
      "Gestión logística y documental correspondiente para el ingreso de mercancías al país",
    ],
  },
  {
    number: "06",
    title: "GESTIÓN ADUANERA Y ASESORAMIENTO EN COMERCIO EXTERIOR",
    summary:
      "Brindamos asesoramiento y acompañamiento en los procesos relacionados con las operaciones de importación y comercio exterior.",
    bullets: [
      "Asesoramiento en trámites aduaneros",
      "Orientación sobre documentación de importación",
      "Gestión y coordinación de certificados",
      "Asesoramiento sobre autorizaciones previas",
      "Orientación sobre requisitos para el ingreso de mercancías",
      "Coordinación documental para operaciones de comercio exterior",
    ],
  },
  {
    number: "07",
    title: "SEGURO DE CARGA INTERNACIONAL",
    summary:
      "Ofrecemos alternativas de seguro de carga internacional para brindar mayor protección a las mercancías durante su transporte.",
    bullets: [
      "Coordinación de cobertura según características de la mercancía",
      "Adaptación al recorrido y condiciones de cada operación",
    ],
  },
  {
    number: "08",
    title: "CONSOLIDACIÓN Y DESCONSOLIDACIÓN DE CARGA",
    summary:
      "Ofrecemos servicios de consolidación y desconsolidación de mercancías para optimizar las operaciones de transporte internacional.",
    bullets: [
      "Consolidación de carga: agrupación de mercancías de diferentes clientes para gestionar su transporte de manera conjunta",
      "Desconsolidación de carga: separación y distribución de las mercancías una vez que llegan a destino",
      "Optimización de tiempos y costos para distintos volúmenes de carga",
    ],
  },
  {
    number: "09",
    title: "ALMACENAMIENTO Y MANEJO DE MERCANCÍAS",
    summary:
      "Coordinamos servicios de recepción, almacenamiento y manejo de mercancías, de acuerdo con los requerimientos de cada operación y las características de los productos.",
    bullets: [
      "Recepción y control de mercancías",
      "Almacenamiento adaptado al tipo de producto",
      "Manejo seguro en cada etapa del flujo logístico",
    ],
  },
  {
    number: "10",
    title: "SEGUIMIENTO Y MONITOREO DE ENVÍOS",
    summary:
      "Realizamos el seguimiento de las operaciones logísticas, proporcionando información sobre el estado y recorrido de las mercancías desde su origen hasta su destino.",
    bullets: [
      "Visibilidad continua desde origen hasta destino",
      "Reportes oportunos del estado de la carga",
    ],
  },
  {
    number: "11",
    title: "ASESORAMIENTO LOGÍSTICO PERSONALIZADO",
    summary:
      "Brindamos asesoramiento personalizado a empresas, emprendedores y particulares, identificando sus necesidades y proponiendo alternativas logísticas adaptadas a sus requerimientos y presupuesto.",
    bullets: [
      "Diagnóstico a medida para empresas, emprendedores y particulares",
      "Alternativas logísticas ajustadas a tiempos y presupuesto",
    ],
  },
];

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: "transporte",
    title: "Transporte, Courier y Compras",
    icon: "ship",
    items: [
      "Marítimo, aéreo, terrestre y puerta a puerta",
      "Courier internacional (DHL, UPS, FedEx)",
      "Compras en Amazon, eBay, AliExpress y exterior",
      "Agente de compras y carga en Chile + reexpedición",
    ],
  },
  {
    id: "aduanas",
    title: "Gestión Aduanera y Seguro",
    icon: "shield",
    items: [
      "Asesoramiento en trámites y documentación",
      "Certificados, autorizaciones previas y requisitos",
      "Seguro de carga internacional",
      "Consolidación, desconsolidación y almacenaje",
    ],
  },
  {
    id: "seguimiento",
    title: "Monitoreo y Asesoría Integral",
    icon: "file",
    items: [
      "Seguimiento y monitoreo de envíos origen-destino",
      "Asesoramiento logístico personalizado",
      "Coordinación de pagos a proveedores",
      "Cobertura en China, EE. UU., Panamá, Chile y Europa",
    ],
  },
];

export const REGIME_TABS: RegimeTab[] = [
  {
    id: "carga-courier",
    label: "Carga y Courier",
    title: "Transporte Internacional, Courier y Reexpedición",
    description:
      "Coordinamos carga marítima, aérea, terrestre y puerta a puerta, envíos vía DHL, UPS y FedEx (desde EE. UU., Panamá y Europa) y reexpedición internacional con especial atención desde Chile hacia Bolivia.",
    tags: [
      "Marítimo / Aéreo / Terrestre",
      "DHL · UPS · FedEx",
      "Agente y Carga en Chile",
      "Reexpedición a Bolivia",
    ],
  },
  {
    id: "compras-pagos",
    label: "Compras y Proveedores",
    title: "Búsqueda de Proveedores, Compras y Pagos",
    description:
      "Te acompañamos en la localización de proveedores internacionales, adquisición en plataformas como Amazon, eBay y AliExpress, coordinación de pagos a proveedores y consolidación o desconsolidación de carga.",
    tags: [
      "Búsqueda de Proveedores",
      "Amazon · eBay · AliExpress",
      "Coordinación de Pagos",
      "Consolidación y Almacenaje",
    ],
  },
  {
    id: "aduanas-seguro",
    label: "Aduanas y Seguro",
    title: "Gestión Aduanera, Seguro de Carga y Monitoreo",
    description:
      "Brindamos asesoría en trámites aduaneros, documentación de importación, certificados y autorizaciones previas, junto con seguro de carga internacional y seguimiento continuo hasta destino.",
    tags: [
      "Gestión Aduanera",
      "Autorizaciones y Certificados",
      "Seguro de Carga",
      "Monitoreo de Envíos",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "PASO 01",
    phase: "DIAGNÓSTICO Y COMPRAS",
    title: "Búsqueda, Cotización y Documentación",
    description:
      "Definimos proveedores, modalidad, seguro y requisitos documentales o aduaneros según tu operación.",
  },
  {
    step: "PASO 02",
    phase: "EJECUCIÓN Y TRÁNSITO",
    title: "Transporte, Consolidación y Gestión",
    description:
      "Coordinamos pagos, embarque, reexpedición o courier y trámites con monitoreo constante.",
  },
  {
    step: "PASO 03",
    phase: "ENTREGA EN DESTINO",
    title: "Almacenaje, Despacho y Entrega",
    description:
      "Acompañamos la llegada, desconsolidación y entrega final con respaldo operativo y trato humano.",
  },
];

export const QUALITY_PILLARS = [
  { label: "Eficiencia y Rapidez", icon: "scale" as const },
  { label: "Oportunidad y Seguimiento", icon: "clock" as const },
  { label: "Seguridad y Confianza", icon: "lock" as const },
  { label: "Transparencia y Trato Humano", icon: "award" as const },
];