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
    titulo: "TROQUEL COLGADOR DE BOTELLA",
    subtitulo: "Multicavidad de alta productividad",
    desc: "Troquel plano multicavidad de alto rendimiento con 32 figuras distribuidas en un formato optimizado. Fabricado sobre base de abedul de alta resistencia y equipado con flejes de acero templado de alta precisión. Especialmente diseñado para la producción en masa de colgadores de botellas con ventana circular concéntrica y hendidos de pliegue perfectos.",
    img: "/troqueles/troquel-circular.png",
    tags: ["32 Cavidades", "Colgadores", "Ventana Circular", "Madera Abedul"],
  },
  {
    id: "display",
    ref: "N45804",
    titulo: "TROQUEL DISPLAY VENTANA",
    subtitulo: "Caja con ventana oval",
    desc: "Troquel para caja de display con ventanas ovaladas y geometría compleja de solapas. Gomas de expulsión en patrón denso de 2×3 repeticiones. Flejes de corte y hendido combinados.",
    img: "/troqueles/troquel-display.png",
    tags: ["Caja display", "Ventana oval", "Gomas + Flejes"],
  },
  {
    id: "packaging",
    ref: "OTK-358",
    titulo: "TROQUEL EN PRODUCCIÓN",
    subtitulo: "Packaging multi-repetición",
    desc: "Troquel de alta densidad con flejes de acero formando patrón complejo de packaging. Se muestra junto al cartón troquelado resultante, evidenciando la precisión del corte.",
    img: "/troqueles/troquel-packaging.png",
    tags: ["Producción", "Alta densidad", "Flejes acero"],
  },
  {
    id: "carpeta",
    ref: "N45938",
    titulo: "CARPETA CÓRDOBA ECUESTRE",
    subtitulo: "Formato Folder",
    desc: "Troquel de alta precisión para carpeta con solapa. Gomas de expulsión perimetrales y flejes de acero en esquinas reforzadas.",
    img: "/troqueles/troquel-carpeta.png",
    tags: ["Gomas + Flejes", "Carpetas", "Solapas"],
  },
  {
    id: "flejes",
    ref: "N45937",
    titulo: "TROQUEL INDUSTRIAL FLEJES",
    subtitulo: "Alta sección",
    desc: "Flejes de acero de gran altura para corte profundo en cartón grueso. Geometría rectangular con divisor central. Sin gomas — máxima velocidad.",
    img: "/troqueles/troquel-flejes.png",
    tags: ["Sólo flejes", "Cartón grueso", "Industrial"],
  },
  {
    id: "bandeja",
    ref: "N45925",
    titulo: "TROQUEL BANDEJA",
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
      className="bg-[#ECE5D8] border-t border-[#DED6C6]"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          {...fadeUp(0)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <div className="section-label" id="portfolio">
              Portfolio de Trabajos
            </div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-[3.1rem] text-[#1D2220]">
              TROQUELES <span className="text-[#009944]">FABRICADOS</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-[#C9BFA9] lg:pl-8">
            <p className="editorial-lead">
              Cada pieza, fabricada a medida. Precisión industrial desde el
              primer milímetro hasta la entrega. Haz clic en cualquier trabajo
              para ver su ficha técnica.
            </p>
          </div>
        </motion.div>

        {/* Elevated Ivory Cards on Warm Cream Canvas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {trabajos.map((t, i) => {
            const isSelected = selected === t.id;
            return (
              <motion.button
                type="button"
                key={t.id}
                {...fadeUp(i * 0.05)}
                onClick={() => setSelected(isSelected ? null : t.id)}
                className={`group text-left rounded-3xl bg-[#FFFDF9] border overflow-hidden transition-all duration-300 cursor-pointer flex flex-col shadow-[0_18px_40px_-16px_rgba(29,34,32,0.16),0_6px_14px_-6px_rgba(29,34,32,0.08)] hover:shadow-[0_28px_56px_-16px_rgba(11,43,28,0.24)] hover:-translate-y-1.5 ${
                  isSelected
                    ? "border-[#009944] ring-2 ring-[#009944]/25"
                    : "border-[#DED6C6]"
                }`}
              >
                {/* Image Header */}
                <div className="relative w-full aspect-[4/3] bg-[#FAF7F1] overflow-hidden border-b border-[#EAE3D5]">
                  <Image
                    src={t.img}
                    alt={t.titulo}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={i < 2}
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                  <div className="absolute top-3.5 left-3.5 rounded-full bg-[#FFFDF9]/95 border border-[#DED6C6] px-3 py-1 font-mono text-[11px] font-bold text-[#1D2220] shadow-sm">
                    {t.ref}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#009944] font-bold mb-1.5">
                      {t.subtitulo}
                    </div>
                    <h3 className="text-lg font-extrabold uppercase tracking-[-0.01em] text-[#1D2220] mb-3 leading-snug">
                      {t.titulo}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {t.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#E6F4EC] text-[#0A873E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-[#EAE3D5] flex items-center justify-between text-xs font-bold uppercase tracking-[0.06em] text-[#4F5853] group-hover:text-[#009944] transition-colors">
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
              className="mt-7 rounded-3xl bg-[#FFFDF9] border-2 border-[#009944]/45 p-7 sm:p-10 shadow-[0_24px_48px_-14px_rgba(11,43,28,0.22)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#009944] font-bold mb-2">
                    {selectedJob.ref} · Detalle de producto
                  </div>
                  <h3 className="text-2xl font-extrabold uppercase text-[#1D2220] mb-3">
                    {selectedJob.titulo}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4F5853] leading-[1.72] max-w-[60ch] mb-5 text-pretty">
                    {selectedJob.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1 rounded-full bg-[#E6F4EC] text-[#0A873E] font-bold"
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
          className="mt-10 elevated-panel p-7 sm:p-9 flex flex-wrap items-center justify-between gap-6"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#009944] font-bold mb-1">
              ¿Tienes un proyecto?
            </div>
            <p className="text-lg font-extrabold uppercase text-[#1D2220]">
              FABRICAMOS CUALQUIER TROQUEL A MEDIDA — ENVÍANOS TU DISEÑO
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
