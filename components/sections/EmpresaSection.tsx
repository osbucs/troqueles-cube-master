"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

const pillars = [
  {
    num: "01",
    title: "EQUIPO CUALIFICADO",
    description:
      "Profesionales especializados en troquelado plano con décadas de experiencia en la industria del packaging. Cada pedido es atendido con rigor técnico y compromiso con el cliente B2B.",
    detail: "Especialistas industriales",
  },
  {
    num: "02",
    title: "TECNOLOGÍA DE ÚLTIMA GENERACIÓN",
    description:
      "Maquinaria de corte láser de precisión y sistemas CAD/CAM para el diseño de plantillas. Trazado digital exacto para cada geometría, incluso las más complejas.",
    detail: "Corte láser · CAD/CAM",
  },
  {
    num: "03",
    title: "MATERIALES EXCELENTES FSC",
    description:
      "Abedul premium certificado FSC, flejes de acero endurecido de alta resistencia y gomas técnicas en todas las durezas. Solo los mejores materiales para la industria del cartón y etiquetado.",
    detail: "Abedul · Acero · Gomas",
  },
];

const kpis = [
  { value: "< 24 H", label: "RESPUESTA", desc: "Presupuesto técnico ágil para pedidos B2B." },
  { value: "48 H", label: "ENTREGA", desc: "Envío rápido protegido a toda la península." },
  { value: "100%", label: "NACIONAL", desc: "Fabricación íntegra en Alcalá la Real, Jaén." },
  { value: "FSC", label: "CERTIFICACIÓN", desc: "Abedul multicapa sostenible y trazable." },
];

export default function EmpresaSection() {
  return (
    <section
      id="empresa"
      className="bg-[#ECE5D8] border-y border-[#DED6C6]"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          {...fadeUp(0)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <div className="section-label">Nuestra Filosofía</div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-[3.1rem] text-[#1D2220]">
              COMPROMISO CORPORATIVO{" "}
              <span className="text-[#009944] block sm:inline">
                — TROQUELES CUBE
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-[#C9BFA9] lg:pl-8">
            <p className="editorial-lead">
              Llevamos la fabricación de troqueles planos al más alto nivel de
              precisión. Tres pilares fundamentales definen nuestro compromiso
              con cada cliente de la industria del packaging.
            </p>
          </div>
        </motion.div>

        {/* Mixed Bento Layout: Deep Forest Card (Left) + Elevated Ivory KPI Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Featured Deep Forest Card */}
          <motion.div
            {...fadeUp(0.06)}
            className="lg:col-span-7 rounded-3xl bg-[#0B2B1C] text-white p-8 sm:p-10 flex flex-col justify-between shadow-[0_28px_56px_-18px_rgba(11,43,28,0.45)] border border-white/10"
          >
            <div className="flex items-center justify-between gap-4 mb-8 pb-6 border-b border-white/15">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6EE7A0] font-bold block mb-1.5">
                  Filosofía Industrial
                </span>
                <h3 className="text-2xl font-extrabold uppercase text-white">
                  TRES PILARES DE FABRICACIÓN B2B
                </h3>
              </div>
              <span className="font-mono text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#103825] border border-white/15 text-[#6EE7A0]">
                TCube
              </span>
            </div>

            <div className="flex flex-col gap-5">
              {pillars.map((p) => (
                <div
                  key={p.num}
                  className="rounded-2xl bg-[#103825]/90 border border-white/12 p-6 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)] transition-all hover:border-[#009944]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#009944] text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm">
                        {p.num}
                      </span>
                      <h4 className="text-base sm:text-lg font-extrabold uppercase tracking-[-0.01em] text-white">
                        {p.title}
                      </h4>
                    </div>
                    <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/10 text-[#6EE7A0]">
                      {p.detail}
                    </span>
                  </div>
                  <p className="text-sm text-white/80 leading-[1.7] max-w-[58ch] text-pretty">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Elevated Ivory KPI Card */}
          <motion.div
            {...fadeUp(0.14)}
            className="lg:col-span-5 elevated-panel p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F4EC] border border-[#009944]/20 text-[#0A873E] font-mono text-[11px] font-bold uppercase tracking-[0.14em] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#009944]" />
                Indicadores Clave
              </div>

              <h3 className="text-2xl font-extrabold uppercase text-[#1D2220] mb-3">
                FABRICACIÓN 100% NACIONAL
              </h3>
              <p className="text-sm text-[#4F5853] leading-[1.7] mb-8 text-pretty">
                Polígono Industrial Llano Mazuelos · Alcalá la Real, Jaén ·
                España. Control íntegro de calidad, plazos garantizados y
                atención técnica directa.
              </p>

              {/* 2x2 Elevated KPI Sub-Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl bg-[#FAF7F1] border border-[#DED6C6] p-5 shadow-[0_8px_20px_-10px_rgba(29,34,32,0.12)] transition-transform hover:-translate-y-0.5"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#009944] font-display tracking-tight mb-1">
                      {kpi.value}
                    </div>
                    <div className="text-xs font-mono uppercase tracking-[0.14em] font-extrabold text-[#1D2220] mb-1.5">
                      {kpi.label}
                    </div>
                    <p className="text-xs text-[#4F5853] leading-relaxed">
                      {kpi.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EAE3D5] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#4F5853]">
                <span className="font-bold uppercase text-[#1D2220]">Tolerancia CNC:</span> ±0.03 mm
              </div>
              <a href="#contacto" className="btn-primary text-xs px-5 py-2.5">
                Solicitar Presupuesto →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
