"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

const FlejeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden>
    <rect x="2" y="9" width="18" height="4.5" rx="1" stroke="#009944" strokeWidth="1.6" />
    <line x1="6" y1="9" x2="6" y2="13.5" stroke="#009944" strokeWidth="1.1" />
    <line x1="11" y1="9" x2="11" y2="13.5" stroke="#009944" strokeWidth="1.1" />
    <line x1="16" y1="9" x2="16" y2="13.5" stroke="#009944" strokeWidth="1.1" />
  </svg>
);

const MaderaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden>
    <rect x="2" y="4" width="18" height="14" rx="2" stroke="#009944" strokeWidth="1.6" />
    <line x1="2" y1="8.5" x2="20" y2="8.5" stroke="#009944" strokeWidth="1.1" />
    <line x1="2" y1="13" x2="20" y2="13" stroke="#009944" strokeWidth="1.1" />
  </svg>
);

const GomaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden>
    <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.6" />
    <rect x="12" y="3" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.6" />
    <rect x="3" y="12" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.6" />
    <rect x="12" y="12" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.6" />
  </svg>
);

interface PillarCard {
  id: string;
  badge: string;
  image: string;
  imageAlt: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description?: string;
  specs: { label: string; value: string }[];
  ctaText: string;
}

const PILLAR_CARDS: PillarCard[] = [
  {
    id: "flejes",
    badge: "MAT-01 · 72 HRC",
    image: "/catalogo/flejes-acero.jpg",
    imageAlt: "Flejes de acero endurecido de corte, hendido y perforado",
    icon: <FlejeIcon />,
    title: "FLEJES DE ACERO ENDURECIDO",
    subtitle: "CORTE · HENDIDO · PERFORADO",
    specs: [
      { label: "TIPO DE CORTE", value: "Recto · Bisel · Microbisel" },
      { label: "ALTURA ESTÁNDAR", value: "23,8 mm" },
      { label: "FILO", value: "Endurecido · Doble filo (72 HRC)" },
      { label: "PERFIL", value: "Corte-Hendido · Ondulado" },
      { label: "MATERIAL", value: "Acero de alta resistencia" },
    ],
    ctaText: "Explorar perfiles de corte",
  },
  {
    id: "abedul",
    badge: "MAT-03 · FSC CERTIFIED",
    image: "/catalogo/madera-abedul.jpg",
    imageAlt: "Base de madera de abedul multicapa certificada FSC con ranuras láser",
    icon: <MaderaIcon />,
    title: "BASES DE MADERA DE ABEDUL",
    subtitle: "ABEDUL CERTIFICADO MULTICAPA",
    description:
      "Madera de abedul certificada FSC de alta densidad multicapa para máxima estabilidad dimensional, resistencia a la presión y ranurado láser CNC de ±0.03 mm.",
    specs: [
      { label: "GROSOR", value: "10 · 15 · 18 mm" },
      { label: "FORMATO", value: "700×1000 · 900×1200 mm" },
      { label: "CALIDAD", value: "Certificado FSC · Multicapa" },
      { label: "CAPAS", value: "5 · 7 · 9 capas" },
    ],
    ctaText: "Ver formatos y espesores",
  },
  {
    id: "gomas",
    badge: "MAT-02 · SHORE A",
    image: "/catalogo/gomas-expulsion.jpg",
    imageAlt: "Gomas y espumas técnicas de expulsión para troqueles planos",
    icon: <GomaIcon />,
    title: "GOMAS DE EXPULSIÓN TÉCNICA",
    subtitle: "RETAL Y ACOMPAÑAMIENTO DE FLEJE",
    description:
      "Gomas técnicas de recuperación rápida diseñadas para garantizar la expulsión limpia del retal y proteger el filo durante cada ciclo de troquelado plano.",
    specs: [
      { label: "FUNCIÓN", value: "Retal · Acompañamiento" },
      { label: "DUREZA", value: "40–70 Shore A" },
      { label: "PERFIL", value: "Rect. · Bisel · Especial" },
      { label: "ACABADO", value: "Rojo estándar · Negro premium" },
    ],
    ctaText: "Consultar durezas Shore A",
  },
];

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 border-b border-[#E5DEC9] last:border-b-0">
      <span className="text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#4F5853] font-semibold shrink-0">
        {label}
      </span>
      <span className="text-xs font-bold text-[#1D2220] text-right">
        {value}
      </span>
    </div>
  );
}

export default function BentoSection() {
  return (
    <section
      id="catalogo"
      className="bg-[#F4EFE6]"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Asymmetric 2-column header */}
        <motion.div
          {...fadeUp(0)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#E6F4EC] border border-[#009944]/20 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#0A873E] mb-4">
              <span className="w-3.5 h-[2px] bg-[#009944] rounded-full" />
              CATÁLOGO INDUSTRIAL
            </div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-[3.1rem] text-[#1D2220]">
              LOS TRES PILARES{" "}
              <span className="text-[#009944] block sm:inline">DEL TROQUEL</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-[#DED6C6] lg:pl-8">
            <p className="editorial-lead">
              Madera de abedul, flejes de acero endurecido y gomas de expulsión
              técnica. Cada componente, calibrado para responder a las
              exigencias de su línea de producción.
            </p>
          </div>
        </motion.div>

        {/* Three Studio Visual Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-12 items-stretch">
          {PILLAR_CARDS.map((card, i) => (
            <motion.a
              key={card.id}
              href="#productos"
              {...fadeUp(0.05 + i * 0.07)}
              className="group corporate-card overflow-hidden flex flex-col justify-between no-underline bg-[#FFFDF9]"
            >
              {/* Top Studio Visual + Floating Overlay Badges */}
              <div>
                <div className="relative w-full aspect-[16/10] bg-[#F7F4EE] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    priority={i === 0}
                  />
                  {/* Soft bottom gradient fade into card body */}
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FFFDF9] via-[#FFFDF9]/70 to-transparent"
                  />

                  {/* Top-left circular icon badge */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#E6F4EC]/95 border border-[#009944]/25 backdrop-blur-xs flex items-center justify-center shadow-sm">
                    {card.icon}
                  </div>

                  {/* Top-right technical code pill */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FFFDF9]/95 border border-[#DED6C6] backdrop-blur-xs font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#1D2220] shadow-xs">
                    {card.badge}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="px-6 sm:px-7 pt-2 pb-5">
                  <h3 className="text-lg sm:text-[1.18rem] font-extrabold uppercase tracking-[-0.015em] text-[#1D2220] mb-1 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] font-bold text-[#009944] mb-4">
                    {card.subtitle}
                  </p>

                  {card.description && (
                    <p className="text-[13px] text-[#4F5853] leading-[1.68] mb-5 text-pretty">
                      {card.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom Inset Spec Table + Action Footer */}
              <div className="px-6 sm:px-7 pb-6">
                <div className="rounded-2xl bg-[#F7F4EE] border border-[#DED6C6] overflow-hidden">
                  <div className="px-4 py-1.5">
                    {card.specs.map((spec) => (
                      <SpecRow key={spec.label} label={spec.label} value={spec.value} />
                    ))}
                  </div>
                  <div className="px-4 py-3 bg-[#EFE9DC]/65 border-t border-[#DED6C6] flex items-center justify-between text-xs font-bold text-[#0A873E] group-hover:bg-[#E6F4EC] transition-colors">
                    <span>{card.ctaText}</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Summary & Quick Contact B2B Strip */}
        <motion.div
          {...fadeUp(0.24)}
          className="elevated-panel p-7 sm:p-9 grid grid-cols-1 md:grid-cols-3 gap-7 items-center"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#009944]">
              Fabricación Integral · MOD-A / TC-01
            </span>
            <h3 className="text-xl font-extrabold uppercase text-[#1D2220]">
              SOLICITE SU PRESUPUESTO
            </h3>
            <p className="text-sm text-[#4F5853] leading-relaxed">
              Proyectos industriales B2B desde Alcalá la Real. Respuesta en menos
              de 24 horas laborables.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:border-x md:border-[#DED6C6] md:px-7">
            <div className="text-xs font-mono uppercase tracking-[0.12em] text-[#4F5853]">
              Atención Directa · Lun–Vie 08:00–18:00
            </div>
            <a
              href="tel:+34953597229"
              className="text-xl font-extrabold text-[#1D2220] hover:text-[#009944] transition-colors no-underline"
            >
              953 59 72 29
            </a>
            <a
              href="mailto:info@troquelescube.com"
              className="text-sm font-semibold text-[#4F5853] hover:text-[#009944] transition-colors no-underline"
            >
              info@troquelescube.com
            </a>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-extrabold uppercase text-[#1D2220]">
                P.I. LLANO MAZUELOS
              </div>
              <div className="text-xs text-[#4F5853] font-mono mt-0.5 leading-relaxed">
                Manzana I · Vial D · Parcela 6
                <br />
                23680 Alcalá la Real
              </div>
            </div>
            <a href="#contacto" className="btn-primary shrink-0">
              Contactar →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
