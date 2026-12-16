"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

const trabajos = [
  {
    id: "circular",
    ref: "N45811",
    titulo: "Troquel Colgador de Botella",
    subtitulo: "Multicavidad de alta productividad",
    desc: "Troquel plano multicavidad de alto rendimiento con 32 figuras distribuidas en un formato optimizado. Fabricado sobre base de abedul de alta resistencia y equipado con flejes de acero templado de alta precisión. Especialmente diseñado para la producción en masa de colgadores de botellas con ventana circular concéntrica y hendidos de pliegue perfectos.",
    img: "/troqueles/troquel-circular.png",
    tags: ["32 Cavidades", "Colgadores", "Ventana Circular", "Madera Abedul"],
  },
  {
    id: "display",
    ref: "N45804",
    titulo: "Troquel Display Ventana",
    subtitulo: "Caja con ventana oval",
    desc: "Troquel para caja de display con ventanas ovaladas y geometría compleja de solapas. Gomas de expulsión en patrón denso de 2×3 repeticiones. Flejes de corte y hendido combinados.",
    img: "/troqueles/troquel-display.png",
    tags: ["Caja display", "Ventana oval", "Gomas + Flejes"],
  },
  {
    id: "packaging",
    ref: "OTK-358",
    titulo: "Troquel en Producción",
    subtitulo: "Packaging multi-repetición",
    desc: "Troquel de alta densidad con flejes de acero formando patrón complejo de packaging. Se muestra junto al cartón troquelado resultante, evidenciando la precisión del corte.",
    img: "/troqueles/troquel-packaging.png",
    tags: ["Producción", "Alta densidad", "Flejes acero"],
  },
  {
    id: "carpeta",
    ref: "N45938",
    titulo: "Carpeta Córdoba Ecuestre",
    subtitulo: "Formato Folder",
    desc: "Troquel de alta precisión para carpeta con solapa. Gomas de expulsión perimetrales y flejes de acero en esquinas reforzadas.",
    img: "/troqueles/troquel-carpeta.png",
    tags: ["Gomas + Flejes", "Carpetas", "Solapas"],
  },
  {
    id: "flejes",
    ref: "N45937",
    titulo: "Troquel Industrial Flejes",
    subtitulo: "Alta sección",
    desc: "Flejes de acero de gran altura para corte profundo en cartón grueso. Geometría rectangular con divisor central. Sin gomas — máxima velocidad.",
    img: "/troqueles/troquel-flejes.png",
    tags: ["Sólo flejes", "Cartón grueso", "Industrial"],
  },
  {
    id: "bandeja",
    ref: "N45925",
    titulo: "Troquel Bandeja",
    subtitulo: "Triple repetición",
    desc: "Troquel para bandeja con asas hendidas. Tres repeticiones por pliego con esquinas redondeadas y ranuras laterales de agarre.",
    img: "/troqueles/troquel-bandeja.png",
    tags: ["Bandeja", "Ranuras", "3×repetición"],
  },
];

export default function GaleriaSection() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedJob = trabajos.find((t) => t.id === selected);

  return (
    <section
      id="galeria"
      className="bg-[#F8FAF9] border-t border-[#E2E8E5]"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          {...fadeUp(0)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <div className="section-label" id="portfolio">
              Portfolio de Trabajos
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold text-[#222524] leading-[1.08] tracking-[-0.03em]">
              Troqueles <span className="text-[#009944]">fabricados</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#5A635E] leading-relaxed">
              Cada pieza, fabricada a medida. Precisión industrial desde el
              primer milímetro hasta la entrega. Haz clic en cualquier trabajo
              para ver su ficha técnica.
            </p>
          </div>
        </motion.div>

        {/* Clean White Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trabajos.map((t, i) => {
            const isSelected = selected === t.id;
            return (
              <motion.button
                type="button"
                key={t.id}
                {...fadeUp(i * 0.05)}
                onClick={() => setSelected(isSelected ? null : t.id)}
                className={`group text-left rounded-2xl bg-white border overflow-hidden transition-all duration-300 cursor-pointer flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                  isSelected
                    ? "border-[#009944] ring-2 ring-[#009944]/20"
                    : "border-[#E2E8E5]"
                }`}
              >
                {/* Image Header */}
                <div className="relative w-full aspect-[4/3] bg-[#F4F7F6] overflow-hidden">
                  <Image
                    src={t.img}
                    alt={t.titulo}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={i < 2}
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                  <div className="absolute top-3.5 left-3.5 rounded-full bg-white/95 border border-[#E2E8E5] px-3 py-1 font-mono text-[11px] font-bold text-[#222524] shadow-xs">
                    {t.ref}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#009944] font-semibold mb-1">
                      {t.subtitulo}
                    </div>
                    <h3 className="text-lg font-bold text-[#222524] mb-3">
                      {t.titulo}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {t.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#E8F5EE] text-[#0A873E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8E5] flex items-center justify-between text-xs font-semibold text-[#5A635E] group-hover:text-[#009944] transition-colors">
                    <span>{isSelected ? "Ocultar detalle" : "Ver detalle técnico"}</span>
                    <span aria-hidden>{isSelected ? "−" : "→"}</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Expanded Detail Panel */}
        <AnimatePresence>
          {selected && selectedJob && (
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 rounded-3xl bg-white border-2 border-[#009944]/40 p-7 sm:p-10 shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#009944] font-bold mb-2">
                    {selectedJob.ref} · Detalle de producto
                  </div>
                  <h3 className="text-2xl font-bold text-[#222524] mb-3">
                    {selectedJob.titulo}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed mb-5">
                    {selectedJob.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1 rounded-full bg-[#E8F5EE] text-[#0A873E] font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <a href="#contacto" className="btn-primary">
                    Solicitar similar →
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Cerrar detalle"
                    className="btn-outline px-4"
                  >
                    Cerrar ✕
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          {...fadeUp(0.2)}
          className="mt-10 rounded-3xl bg-white border border-[#E2E8E5] p-7 sm:p-9 flex flex-wrap items-center justify-between gap-6 shadow-xs"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#009944] font-bold mb-1">
              ¿Tienes un proyecto?
            </div>
            <p className="text-lg font-bold text-[#222524]">
              Fabricamos cualquier troquel a medida — envíanos tu diseño
            </p>
          </div>
          <a href="#contacto" className="btn-primary" id="galeria-cta">
            Solicitar presupuesto →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
