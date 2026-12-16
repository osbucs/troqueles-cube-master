"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

const FlejeInsertSVG = () => (
  <svg
    width="132"
    height="54"
    viewBox="0 0 132 54"
    fill="none"
    aria-hidden
    className="block mb-5"
  >
    {/* Wood base — birch tone */}
    <rect
      x="0"
      y="15"
      width="120"
      height="24"
      rx="4"
      fill="rgba(196, 154, 108, 0.22)"
      stroke="#C49A6C"
      strokeWidth="1"
    />
    <line x1="0" y1="21" x2="120" y2="21" stroke="rgba(196, 154, 108, 0.4)" strokeWidth="0.6" />
    <line x1="0" y1="27" x2="120" y2="27" stroke="rgba(196, 154, 108, 0.4)" strokeWidth="0.6" />
    <line x1="0" y1="33" x2="120" y2="33" stroke="rgba(196, 154, 108, 0.4)" strokeWidth="0.6" />

    {/* Laser-cut slot */}
    <rect x="18" y="23" width="84" height="8" rx="1" fill="#222524" stroke="#009944" strokeWidth="0.7" />

    {/* Animated steel rule */}
    <g style={{ animation: "fleje-slide 2.8s cubic-bezier(0.16,1,0.3,1) infinite" }}>
      <rect x="56" y="24" width="68" height="6" fill="#94A3B8" stroke="#475569" strokeWidth="0.8" />
      {[0, 8, 16, 24, 32, 40, 48, 56].map((x) => (
        <line key={x} x1={58 + x} y1="24" x2={58 + x} y2="21" stroke="#475569" strokeWidth="0.9" />
      ))}
      <rect x="56" y="24" width="68" height="1.2" fill="#FFFFFF" />
    </g>

    <line x1="102" y1="18" x2="102" y2="36" stroke="#009944" strokeWidth="1" strokeDasharray="2 2" />
    <text x="105" y="19" fontSize="6" fill="#0A873E" fontFamily="monospace" fontWeight="700">
      STOP
    </text>
  </svg>
);

const FlejeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
    <rect x="2" y="9" width="18" height="4.5" rx="1" stroke="#009944" strokeWidth="1.5" />
    <line x1="6" y1="9" x2="6" y2="13.5" stroke="#009944" strokeWidth="1" />
    <line x1="11" y1="9" x2="11" y2="13.5" stroke="#009944" strokeWidth="1" />
    <line x1="16" y1="9" x2="16" y2="13.5" stroke="#009944" strokeWidth="1" />
  </svg>
);

const MaderaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
    <rect x="2" y="4" width="18" height="14" rx="2" stroke="#009944" strokeWidth="1.5" />
    <line x1="2" y1="8.5" x2="20" y2="8.5" stroke="#C49A6C" strokeWidth="1.2" />
    <line x1="2" y1="13" x2="20" y2="13" stroke="#C49A6C" strokeWidth="1.2" />
  </svg>
);

const GomaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
    <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.5" />
    <rect x="12" y="3" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.5" />
    <rect x="3" y="12" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.5" />
    <rect x="12" y="12" width="7" height="7" rx="1.5" stroke="#009944" strokeWidth="1.5" />
  </svg>
);

const ArrowCircle = () => (
  <span className="w-10 h-10 rounded-full bg-white border border-[#E2E8E5] group-hover:bg-[#009944] group-hover:border-[#009944] group-hover:text-white text-[#222524] flex items-center justify-center transition-colors shrink-0">
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <path
        d="M3 7.5h9M8 4l3.5 3.5L8 11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 border-b border-[#E2E8E5] last:border-b-0">
      <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#5A635E]">
        {label}
      </span>
      <span className="text-xs font-semibold text-[#222524] text-right">
        {value}
      </span>
    </div>
  );
}

export default function BentoSection() {
  return (
    <section
      id="catalogo"
      className="bg-white"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Asymmetric 2-column header */}
        <motion.div
          {...fadeUp(0)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <div className="section-label">Catálogo Industrial</div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold text-[#222524] leading-[1.08] tracking-[-0.03em]">
              Los tres pilares del troquel
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#5A635E] leading-relaxed">
              Madera de abedul, flejes de acero endurecido y gomas de expulsión
              técnica. Cada componente, calibrado para su industria.
            </p>
          </div>
        </motion.div>

        {/* Three modular cards in #F4F7F6 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Pillar 1: Flejes de Acero Endurecido */}
          <motion.a
            href="#productos"
            {...fadeUp(0.05)}
            className="group corporate-card p-8 flex flex-col justify-between no-underline"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] flex items-center justify-center">
                  <FlejeIcon />
                </div>
                <span className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-white border border-[#E2E8E5] text-[#0A873E]">
                  MAT-01 · 72 HRC
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#222524] mb-1.5">
                Flejes de Acero Endurecido
              </h3>
              <p className="text-sm font-medium text-[#009944] mb-5">
                Corte. Hendido. Perforado.
              </p>

              <FlejeInsertSVG />

              <div className="mb-6">
                <SpecRow label="Tipo de corte" value="Recto · Bisel · Microbisel" />
                <SpecRow label="Altura std." value="23.8 mm" />
                <SpecRow label="Filo" value="Endurecido · Doble filo (72 HRC)" />
                <SpecRow label="Perfil" value="Corte-Hendido · Ondulado" />
                <SpecRow label="Material" value="Acero alta resistencia" />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8E5] flex items-center justify-between gap-4">
              <span className="text-xs text-[#5A635E] font-medium">
                Gran variedad de dientes según calidad del cartón
              </span>
              <ArrowCircle />
            </div>
          </motion.a>

          {/* Pillar 2: Bases de Madera de Abedul */}
          <motion.a
            href="#productos"
            {...fadeUp(0.12)}
            className="group corporate-card p-8 flex flex-col justify-between no-underline"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] flex items-center justify-center">
                  <MaderaIcon />
                </div>
                <span className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-white border border-[#E2E8E5] text-[#0A873E]">
                  MAT-03 · FSC
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#222524] mb-1.5">
                Bases de Madera de Abedul
              </h3>
              <p className="text-sm font-medium text-[#009944] mb-5">
                Abedul Certificado Multicapa
              </p>

              <p className="text-sm text-[#5A635E] leading-relaxed mb-6">
                Madera de abedul certificada FSC de alta densidad multicapa para
                máxima estabilidad dimensional, resistencia a la presión y
                ranurado láser CNC de ±0.03 mm.
              </p>

              <div className="mb-6">
                <SpecRow label="Grosor" value="10 · 15 · 18 mm" />
                <SpecRow label="Formato" value="700×1000 · 900×1200 mm" />
                <SpecRow label="Calidad" value="Certificado FSC · Multicapa" />
                <SpecRow label="Capas" value="5 · 7 · 9 capas" />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8E5] flex items-center justify-between gap-4">
              <span className="text-xs text-[#5A635E] font-medium">
                Estabilidad térmica y durabilidad continua
              </span>
              <ArrowCircle />
            </div>
          </motion.a>

          {/* Pillar 3: Gomas de Expulsión Técnica */}
          <motion.a
            href="#productos"
            {...fadeUp(0.18)}
            className="group corporate-card p-8 flex flex-col justify-between no-underline"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] flex items-center justify-center">
                  <GomaIcon />
                </div>
                <span className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-white border border-[#E2E8E5] text-[#0A873E]">
                  MAT-02 · SHORE A
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#222524] mb-1.5">
                Gomas de Expulsión Técnica
              </h3>
              <p className="text-sm font-medium text-[#009944] mb-5">
                Retal y Acompañamiento de Fleje
              </p>

              <p className="text-sm text-[#5A635E] leading-relaxed mb-6">
                Gomas técnicas de recuperación rápida diseñadas para garantizar
                la expulsión limpia del retal y proteger el filo durante cada
                ciclo de troquelado plano.
              </p>

              <div className="mb-6">
                <SpecRow label="Función" value="Retal · Acompañamiento" />
                <SpecRow label="Dureza" value="40–70 Shore A" />
                <SpecRow label="Perfil" value="Rect. · Bisel · Especial" />
                <SpecRow label="Acabado" value="Rojo std. · Negro premium" />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8E5] flex items-center justify-between gap-4">
              <span className="text-xs text-[#5A635E] font-medium">
                Limpieza perfecta en tirajes de alta cadencia
              </span>
              <ArrowCircle />
            </div>
          </motion.a>
        </div>

        {/* Summary & Quick Contact B2B Strip */}
        <motion.div
          {...fadeUp(0.24)}
          className="rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#009944]">
              Fabricación Integral · MOD-A / TC-01
            </span>
            <h3 className="text-xl font-bold text-[#222524]">
              Solicite su presupuesto
            </h3>
            <p className="text-sm text-[#5A635E]">
              Proyectos industriales B2B desde Alcalá la Real. Respuesta en menos de 24 h.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:border-x md:border-[#E2E8E5] md:px-6">
            <div className="text-xs font-mono uppercase tracking-[0.12em] text-[#5A635E]">
              Atención Directa · Lun–Vie 08:00–18:00
            </div>
            <a
              href="tel:+34953597229"
              className="text-lg font-bold text-[#222524] hover:text-[#009944] transition-colors"
            >
              953 59 72 29
            </a>
            <a
              href="mailto:info@troquelescube.com"
              className="text-sm font-medium text-[#5A635E] hover:text-[#009944] transition-colors"
            >
              info@troquelescube.com
            </a>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-[#222524]">
                P.I. Llano Mazuelos
              </div>
              <div className="text-xs text-[#5A635E] font-mono mt-0.5">
                Manzana I · Vial D · Parcela 6 · 23680 Alcalá la Real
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
