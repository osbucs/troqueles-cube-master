"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const SteelRuleModel = dynamic(() => import("@/components/models/SteelRuleModel"), {
  ssr: false,
  loading: () => <ModelLoader />,
});
const RubberModel = dynamic(() => import("@/components/models/RubberModel"), {
  ssr: false,
  loading: () => <ModelLoader />,
});
const WoodBaseModel = dynamic(() => import("@/components/models/WoodBaseModel"), {
  ssr: false,
  loading: () => <ModelLoader />,
});

function ModelLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div
        className="w-8 h-8 rounded-full border-2 border-[#009944]/20 border-t-[#009944]"
        style={{ animation: "spin-slow 1.1s linear infinite" }}
      />
    </div>
  );
}

const FlejeTabIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <rect x="1" y="6" width="14" height="4" stroke="currentColor" strokeWidth="1.2" />
    {[4, 8, 12].map((x) => (
      <line key={x} x1={x} y1="6" x2={x} y2="10" stroke="currentColor" strokeWidth="0.8" />
    ))}
  </svg>
);

const GomaTabIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <rect x="9" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <rect x="1.5" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <rect x="9" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const MaderaTabIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
    {[6, 8.5, 11].map((y) => (
      <line key={y} x1="1.5" y1={y} x2="14.5" y2={y} stroke="currentColor" strokeWidth="0.6" />
    ))}
  </svg>
);

const materials = [
  {
    id: "flejes",
    code: "MAT-01",
    label: "Flejes de Acero",
    icon: <FlejeTabIcon />,
    model: <SteelRuleModel />,
    headline: "Corte de Precisión Milimétrica",
    description:
      "Corte, Hendido, Perforado, Corte-Hendido, en todas las alturas y gruesos. Gran variedad de dientes según la calidad del cartón y con filos endurecidos para larga vida útil.",
    accentColor: "#64748B",
    specs: [
      { label: "Tipo", values: ["Corte", "Hendido", "Perforado", "Corte-Hendido"] },
      { label: "Material", values: ["Acero endurecido alta resistencia"] },
      { label: "Perfil", values: ["Recto", "Bisel 2 filos", "Microbisel", "Ondulado"] },
      { label: "Altura", values: ["Standard 23.8 mm", "Lowcut", "Personalizada"] },
    ],
  },
  {
    id: "gomas",
    code: "MAT-02",
    label: "Gomas Técnicas",
    icon: <GomaTabIcon />,
    model: <RubberModel />,
    headline: "Expulsión y Acompañamiento",
    description:
      "De expulsión de retal y acompañamiento de fleje, en todas las medidas, calidades y diseños. Garantizan limpieza perfecta del corte en cada ciclo de troquelado.",
    accentColor: "#C82608",
    specs: [
      { label: "Función", values: ["Expulsión de retal", "Acompañamiento de fleje"] },
      { label: "Dureza", values: ["40 Shore A", "50 Shore A", "60 Shore A", "70 Shore A"] },
      { label: "Perfil", values: ["Rectangular", "Bisel", "Redondo", "Especial"] },
      { label: "Color", values: ["Rojo estándar", "Negro premium", "Personalizado"] },
    ],
  },
  {
    id: "maderas",
    code: "MAT-03",
    label: "Bases de Abedul",
    icon: <MaderaTabIcon />,
    model: <WoodBaseModel />,
    headline: "Bases de Abedul Premium",
    description:
      "Madera de abedul certificada FSC en distintas medidas y calidades. Alta densidad multicapa para máxima resistencia a la presión y durabilidad en producción continua.",
    accentColor: "#C49A6C",
    specs: [
      { label: "Material", values: ["Abedul certificado FSC", "Chopo alta densidad"] },
      { label: "Grosor", values: ["10 mm", "15 mm", "18 mm", "Personalizado"] },
      { label: "Formato", values: ["700×1000 mm", "900×1200 mm", "A medida"] },
      { label: "Capas", values: ["5 capas", "7 capas", "9 capas"] },
    ],
  },
];

export default function ProductosSection() {
  const [active, setActive] = useState(0);
  const mat = materials[active];

  return (
    <section
      id="productos"
      className="bg-white"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10"
        >
          <div className="lg:col-span-7">
            <div className="section-label" id="materiales">
              Gama de Productos
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold text-[#222524] leading-[1.08] tracking-[-0.03em]">
              Nuestros <span className="text-[#009944]">Productos</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#5A635E] leading-relaxed">
              Trabajamos los troqueles planos dirigidos a la industria del
              cartón, imprentas, etiqueteras y afines. Cada componente, de máxima
              calidad.
            </p>
          </div>
        </motion.div>

        {/* Clean Green Pill Tabs */}
        <div className="products-tabs flex items-center gap-3 overflow-x-auto pb-2 mb-10">
          {materials.map((m, i) => {
            const isSelected = active === i;
            return (
              <button
                key={m.id}
                id={`tab-${m.id}`}
                onClick={() => setActive(i)}
                className={`inline-flex items-center gap-3 px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#009944] border-[#009944] text-white shadow-sm"
                    : "bg-[#F4F7F6] border-[#E2E8E5] text-[#5A635E] hover:text-[#222524] hover:border-[#009944]/40"
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#0A873E] border border-[#E2E8E5]"
                  }`}
                >
                  {m.code}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Product Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mat.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: 3D Viewport + Overview */}
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-3xl border border-[#E2E8E5] bg-gradient-to-br from-[#F4F7F6] to-[#E8F5EE]/50 overflow-hidden mb-6">
                <div className="absolute top-4 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#E2E8E5] px-3 py-1 font-mono text-[10px] font-bold text-[#0A873E]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: mat.accentColor }}
                  />
                  {mat.code} · VISTA 3D
                </div>

                <div className="absolute inset-0">{mat.model}</div>
              </div>

              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#E8F5EE] text-[#0A873E] font-mono text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
                {mat.icon}
                <span>
                  {mat.code} / {mat.label}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#222524] mb-3">
                {mat.headline}
              </h3>

              <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed mb-6">
                {mat.description}
              </p>

              <a href="#contacto" className="btn-primary" id={`cta-${mat.id}`}>
                Solicitar muestra →
              </a>
            </div>

            {/* Right: Clean Technical Spec Sheet */}
            <div className="lg:col-span-6 rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-7 sm:p-9">
              <div className="flex items-center justify-between gap-4 pb-5 mb-4 border-b border-[#E2E8E5]">
                <div className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#222524]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#009944]" />
                  Ficha Técnica — {mat.code}
                </div>
                <span className="font-mono text-[11px] text-[#0A873E] bg-[#E8F5EE] px-3 py-1 rounded-full font-semibold">
                  {mat.label}
                </span>
              </div>

              <div className="divide-y divide-[#E2E8E5]">
                {mat.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start"
                  >
                    <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A635E] pt-1 font-semibold">
                      {spec.label}
                    </span>
                    <div className="sm:col-span-9 flex flex-wrap gap-2">
                      {spec.values.map((v) => (
                        <span
                          key={v}
                          className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-[#E2E8E5] text-[#222524]"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E8E5] flex items-center justify-between gap-4 flex-wrap">
                <span className="text-xs text-[#5A635E]">
                  Calibrado bajo tolerancia <strong className="text-[#222524]">±0.03 mm</strong>
                </span>
                <a
                  href="#contacto"
                  className="text-xs font-mono uppercase tracking-[0.12em] font-bold text-[#009944] hover:text-[#0A873E] no-underline"
                >
                  Consultar disponibilidad →
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
