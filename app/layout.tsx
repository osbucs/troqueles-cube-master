import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
  preload: true,
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono-var",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Troqueles Cube S.L.L. | Precisión en Troquelado Plano — Alcalá la Real",
  description:
    "Especialistas en fabricación de troqueles planos de alta precisión para la industria del cartón, imprentas y etiqueteras. Flejes de acero, gomas de expulsión y bases de abedul premium. Polígono Industrial Llano Mazuelos, Alcalá la Real.",
  keywords:
    "troqueles planos, troquelado industrial, flejes de corte, gomas expulsión, madera abedul, troquelado packaging, Alcalá la Real, industria cartón",
  authors: [{ name: "Troqueles Cube S.L.L." }],
  robots: "index, follow",
  openGraph: {
    title: "Troqueles Cube S.L.L. — Precisión en Troquelado Plano",
    description:
      "Fabricación integral de troqueles planos para la industria del packaging. Desde el diseño hasta el transporte.",
    type: "website",
    locale: "es_ES",
    siteName: "Troqueles Cube",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexSans.variable}`}
    >
      <body className="bg-[#F4EFE6] text-[#1D2220] antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
