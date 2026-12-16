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
    title: "Equipo Cualificado",
    description:
      "Profesionales especializados en troquelado plano con décadas de experiencia en la industria del packaging. Cada pedido es atendido con rigor técnico y compromiso con el cliente B2B.",
    detail: "Especialistas industriales",
  },
  {
    num: "02",
    title: "Tecnología de Última Generación",
    description:
      "Maquinaria de corte láser de precisión y sistemas CAD/CAM para el diseño de plantillas. Trazado digital exacto para cada geometría, incluso las más complejas.",
    detail: "Corte láser · CAD/CAM",
  },
  {
    num: "03",
    title: "Materiales Excelentes FSC",
    description:
      "Abedul premium certificado FSC, flejes de acero endurecido de alta resistencia y gomas técnicas en todas las durezas. Solo los mejores materiales para la industria del cartón y etiquetado.",
    detail: "Abedul · Acero · Gomas",
  },
];

const kpis = [
  { value: "< 24 h", label: "Respuesta", desc: "Presupuesto técnico ágil para pedidos B2B" },
  { value: "48 h", label: "Entrega", desc: "Envío rápido protegido a toda la península" },
  { value: "100%", label: "Nacional", desc: "Fabricación íntegra en Alcalá la Real, Jaén" },
  { value: "FSC", label: "Certificación", desc: "Abedul multicapa sostenible y trazable" },
];

export default function EmpresaSection() {
  return (
    <section
      id="empresa"
      className="bg-[#F8FAF9] border-y border-[#E2E8E5]"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          {...fadeUp(0)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <div className="section-label">Nuestra Filosofía</div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold text-[#222524] leading-[1.08] tracking-[-0.03em]">
              Compromiso Corporativo{" "}
              <span className="font-normal text-[#5A635E] block sm:inline">
                — por qué Troqueles Cube
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#5A635E] leading-relaxed">
              Llevamos la fabricación de troqueles planos al más alto nivel de
              precisión. Tres pilares definen nuestro compromiso con cada
              cliente de la industria del packaging.
            </p>
          </div>
        </motion.div>

        {/* Mixed Bento Layout: Deep Forest Card (Left) + White KPI Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Featured Deep Forest Card */}
          <motion.div
            {...fadeUp(0.06)}
            className="lg:col-span-7 rounded-3xl bg-[#0B2B1C] text-white p-8 sm:p-10 flex flex-col justify-between shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 mb-8 pb-6 border-b border-white/15">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6EE7A0] font-bold block mb-1">
                  Filosofía Industrial
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Tres pilares de fabricación B2B
                </h3>
              </div>
              <span className="font-mono text-xs px-3 py-1.5 rounded-full bg-[#103825] border border-white/15 text-[#6EE7A0]">
                TCube
              </span>
            </div>

            <div className="flex flex-col gap-6">
              {pillars.map((p) => (
                <div
                  key={p.num}
                  className="rounded-2xl bg-[#103825]/80 border border-white/10 p-6 transition-colors hover:border-[#009944]/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#009944] text-white font-mono text-xs font-bold flex items-center justify-center">
                        {p.num}
                      </span>
                      <h4 className="text-lg font-bold text-white">
                        {p.title}
                      </h4>
                    </div>
                    <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/10 text-[#6EE7A0]">
                      {p.detail}
                    </span>
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right White KPI Card */}
          <motion.div
            {...fadeUp(0.14)}
            className="lg:col-span-5 rounded-3xl bg-white border border-[#E2E8E5] p-8 sm:p-10 flex flex-col justify-between shadow-sm"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#0A873E] font-mono text-[11px] font-bold uppercase tracking-[0.14em] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#009944]" />
                Indicadores Clave
              </div>

              <h3 className="text-2xl font-bold text-[#222524] mb-3">
                Fabricación 100% nacional
              </h3>
              <p className="text-sm text-[#5A635E] leading-relaxed mb-8">
                Polígono Industrial Llano Mazuelos · Alcalá la Real, Jaén · España.
                Control íntegro de calidad, plazos garantizados y atención directa.
              </p>

              {/* 2x2 KPI Grid — real values from initial load */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl bg-[#F4F7F6] border border-[#E2E8E5] p-5"
                  >
                    <div className="text-2xl sm:text-3xl font-bold text-[#009944] font-display tracking-tight mb-1">
                      {kpi.value}
                    </div>
                    <div className="text-xs font-mono uppercase tracking-[0.14em] font-bold text-[#222524] mb-1.5">
                      {kpi.label}
                    </div>
                    <p className="text-xs text-[#5A635E] leading-relaxed">
                      {kpi.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E8E5] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#5A635E]">
                <span className="font-semibold text-[#222524]">Tolerancia CNC:</span> ±0.03 mm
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
