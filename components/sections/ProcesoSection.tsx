"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    phase: "Diseño",
    title: "DISEÑO & ARCHIVO DIGITAL",
    desc: "Recibimos el archivo técnico del cliente (PDF, AI, DXF) o diseñamos la geometría desde cero con nuestro equipo CAD/CAM.",
    detail: "CAD/CAM · DXF · PDF",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M3 14.5V17h2.5L15 7.5 12.5 5 3 14.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M11.5 6l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02",
    phase: "Fabricación",
    title: "CORTE LÁSER CNC",
    desc: "Ranuras de precisión en la base de abedul premium mediante maquinaria CNC controlada por ordenador. Tolerancia ±0.03 mm.",
    detail: "Abedul FSC · Láser CNC",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M10 2v7M6 12l4 4 4-4M3 17h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "03",
    phase: "Ensamblaje",
    title: "FLEJES Y GOMAS",
    desc: "Inserción manual de flejes de acero endurecido y pegado de gomas técnicas de expulsión. Control de calidad en cada unidad.",
    detail: "Acero · Goma Shore A",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 8h6M7 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "04",
    phase: "Entrega",
    title: "CONTROL & TRANSPORTE",
    desc: "Verificación dimensional final y embalaje protegido para transporte. Entrega en 48 h a toda la península.",
    detail: "48 h · Toda España",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M2 5h10v8H2V5zM12 8h3.5l2.5 2.5V13h-6V8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="5.5" cy="14.5" r="1.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="14.5" cy="14.5" r="1.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
];

export default function ProcesoSection() {
  return (
    <section
      id="proceso"
      className="bg-[#F4EFE6] border-t border-[#DED6C6]"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <div className="section-label">Proceso de Fabricación</div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-[3.1rem] text-[#1D2220]">
              DEL DISEÑO A <span className="text-[#009944]">LA ENTREGA</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-[#DED6C6] lg:pl-8">
            <p className="editorial-lead">
              Cuatro etapas que garantizan que cada troquel llega a su destino
              con la precisión, calidad y puntualidad que su línea de
              producción necesita.
            </p>
          </div>
        </motion.div>

        {/* Clean Horizontal Timeline */}
        <div className="relative">
          {/* Horizontal connector line behind icons on desktop */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-[2px] bg-[#DED6C6]"
          >
            <div className="h-full w-full bg-gradient-to-r from-[#009944] via-[#009944] to-[#0A873E] opacity-75" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="corporate-card p-7 flex flex-col justify-between"
              >
                <div>
                  {/* Circular Green Icon + Step Number */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-[#009944] text-white flex items-center justify-center shadow-[0_10px_20px_-6px_rgba(0,153,68,0.5)] ring-4 ring-[#FFFDF9]">
                      {step.icon}
                    </div>
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#E6F4EC] text-[#0A873E]">
                      {step.num} · {step.phase}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold uppercase text-[#1D2220] mb-3 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#4F5853] leading-[1.7] mb-6 text-pretty">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE3D5] flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0A873E]">
                    {step.detail}
                  </span>
                  {i < steps.length - 1 && (
                    <span className="text-[#009944] font-bold hidden lg:inline" aria-hidden>
                      →
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 rounded-3xl bg-[#0B2B1C] text-white p-7 sm:p-10 flex flex-wrap items-center justify-between gap-6 shadow-[0_28px_56px_-18px_rgba(11,43,28,0.45)] border border-white/10"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase text-white mb-1.5">
              ¿LISTO PARA SU PRÓXIMO PEDIDO?
            </h3>
            <p className="text-sm text-white/80">
              Entrega estándar en 48 h · Respuesta en menos de 24 h
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#contacto" className="btn-primary" id="proceso-cta">
              Solicitar presupuesto →
            </a>
            <a href="tel:+34953597229" className="btn-outline btn-outline--light">
              953 59 72 29
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
