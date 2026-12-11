import type { Metadata } from "next";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "VVA Logistics SRL | Freight Forwarding y Comercio Exterior",
  description:
    "Especialistas en Freight Forwarding, logística internacional y gestión de operaciones de comercio exterior en La Paz, Bolivia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="relative min-h-screen overflow-x-hidden bg-black text-white antialiased selection:bg-[#651884] selection:text-[#FF8B00]"
      >
        {/* FONDO GLOBAL ÚNICO A PANTALLA COMPLETA */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden"
        >
          <img
            src="https://logisber.com/contenido/subidas/2019/12/empresa-logistica-internacional.png"
            alt="Empresa de logística internacional"
            className="h-full w-full object-cover object-center opacity-100"
          />
          {/* CAPA LIGERA DE DIFUMINADO SOLO SOBRE LA IMAGEN DE FONDO */}
          <div className="absolute inset-0 bg-[#26272B]/25 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}