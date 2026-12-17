"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const TroquelScene = dynamic(() => import("@/components/TroquelScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <div
          className="w-9 h-9 rounded-full border-2 border-[#009944]/20 border-t-[#009944] mx-auto mb-3"
          style={{ animation: "spin-slow 1.1s linear infinite" }}
        />
        <p className="text-[#5A635E] text-[11px] tracking-[0.2em] uppercase font-mono">
          Cargando vista explosionada 3D
        </p>
      </div>
    </div>
  ),
});

const HERO_METRICS = [
  { value: "±0.03 mm", label: "Tolerancia" },
  { value: "48 h", label: "Entrega" },
  { value: "100% Nacional", label: "Fabricación" },
];

const LAYER_STAGES = [
  { id: 0, target: 0, label: "01 Base Madera", zLabel: "Z = 0" },
  { id: 1, target: 0.45, label: "02 Flejes Acero", zLabel: "Z = +150" },
  { id: 2, target: 0.78, label: "03 Gomas Expulsión", zLabel: "Z = +300" },
  { id: 3, target: 1, label: "04 Ensamblado", zLabel: "Compacto" },
];

export default function HeroSection() {
  // 0 = Exploded view inicial, 1 = Troquel totalmente ensamblado (Capa 4)
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [exportCount, setExportCount] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const animRafRef = useRef<number | null>(null);

  // Scrollytelling: al hacer scroll por el Hero, las capas descienden secuencialmente
  useEffect(() => {
    const onScroll = () => {
      if (isPlaying) return;
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrolledPast = Math.max(0, -rect.top);
      const nextProgress = Math.min(1, scrolledPast / 420);
      setProgress(nextProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
    };
  }, []);

  // Botón Play / Ensamblar (o Explosionar si ya está en 1)
  const handleTogglePlay = useCallback(() => {
    if (animRafRef.current) cancelAnimationFrame(animRafRef.current);

    setIsPlaying(true);

    const startVal = progress >= 0.96 ? 1 : progress;
    const endVal = progress >= 0.96 ? 0 : 1;
    const duration = 2600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setProgress(startVal + (endVal - startVal) * eased);

      if (t < 1) {
        animRafRef.current = requestAnimationFrame(tick);
      } else {
        setIsPlaying(false);
      }
    };

    animRafRef.current = requestAnimationFrame(tick);
  }, [progress]);

  const handleStageSelect = (target: number) => {
    if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
    setIsPlaying(false);
    setProgress(target);
  };

  // Determinar capa activa para el indicador visual
  const activeStageIndex =
    progress >= 0.95 ? 3 : progress >= 0.52 ? 2 : progress >= 0.12 ? 1 : 0;

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden bg-[#0B2B1C] text-white pt-24 pb-14 lg:pt-28 lg:pb-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 80% 25%, rgba(0, 153, 68, 0.24) 0%, rgba(16, 56, 37, 0.35) 42%, rgba(11, 43, 28, 1) 80%)",
      }}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#103825] border border-white/15 text-[#6EE7A0] font-mono text-[11px] font-bold tracking-[0.16em] uppercase mb-6">
              <span
                className="w-2 h-2 rounded-full bg-[#009944]"
                style={{ animation: "pulse-green 2.4s infinite" }}
              />
              TROQUELES CUBE S.L.L. — ALCALÁ LA REAL
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-[-0.025em] leading-[1.01] text-white mb-5 drop-shadow-sm">
              PRECISIÓN EN{" "}
              <span className="text-[#6EE7A0] block sm:inline">TROQUELADO PLANO</span>
            </h1>

            <p className="text-base text-white/85 leading-[1.75] max-w-[46ch] mb-8 text-pretty">
              Cubrimos toda la etapa de fabricación, desde el diseño y pedido
              hasta el transporte. Especialistas en la industria del cartón,
              imprentas y etiqueteras.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#contacto"
                id="hero-cta-primary"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FAF7F1] text-[#0B2B1C] hover:bg-[#E6F4EC] font-bold uppercase tracking-[0.04em] text-xs px-7 py-3.5 transition-all shadow-[0_14px_28px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <span>Solicitar Presupuesto</span>
                <span aria-hidden>→</span>
              </a>
              <a
                href="#catalogo"
                id="hero-cta-secondary"
                className="btn-outline btn-outline--light w-full sm:w-auto"
              >
                Ver Catálogo
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-mono text-white/70">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7A0]" />
                Abedul Certificado FSC
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7A0]" />
                Láser CO₂ 400 W CNC
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7A0]" />
                Servicio B2B
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Exploded-View 3D Studio Viewport */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/25 bg-[#FFFDF9] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.55)] overflow-hidden text-[#1D2220]">
              {/* Viewport Header */}
              <div className="px-5 py-3.5 bg-[#FAF7F1] border-b border-[#DED6C6] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#009944]" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#222524]">
                    Vista Explosionada 3D · 4 Capas
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#009944] hover:bg-[#0A873E] text-white font-mono text-[11px] font-bold px-4 py-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <span>
                      {isPlaying
                        ? "Ensamblando..."
                        : progress >= 0.96
                        ? "↺ Explosionar"
                        : "▶ Play / Ensamblar"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExportCount((c) => c + 1)}
                    title="Descargar modelo glTF (.glb)"
                    className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-[#E8F5EE] border border-[#E2E8E5] text-[#222524] font-mono text-[10px] font-semibold px-3 py-1.5 transition-colors cursor-pointer"
                  >
                    ↓ GLB
                  </button>
                </div>
              </div>

              {/* Neutral Studio 3D Canvas (matching reference studio grid) */}
              <div
                className="relative h-[360px] sm:h-[420px] lg:h-[440px] w-full bg-[#F4EFE6]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(11,43,28,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(11,43,28,0.05) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              >
                <TroquelScene progress={progress} exportTrigger={exportCount} />

                {/* Floating Layer Elevation Readout */}
                <div className="pointer-events-none absolute top-3.5 left-4 flex flex-col gap-1">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#E2E8E5] px-3 py-1 font-mono text-[10px] font-bold text-[#0A873E] shadow-xs">
                    {progress >= 0.96
                      ? "CAPA 4 · TROQUEL ENSAMBLADO"
                      : "EXPLODED VIEW · SCROLL O PLAY"}
                  </span>
                </div>

                {/* Camera Orbit Hint */}
                <div className="pointer-events-none absolute bottom-3 right-4 hidden sm:block rounded-full bg-white/90 border border-[#E2E8E5] px-3 py-1 font-mono text-[10px] text-[#5A635E]">
                  Rotar: Arrastrar · Zoom: Rueda · Mover: Shift+Arrastrar
                </div>
              </div>

              {/* Interactive Layer Stepper + Scrubber */}
              <div className="px-5 py-3.5 bg-[#FAF7F1] border-t border-[#DED6C6] flex flex-col gap-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LAYER_STAGES.map((stage, idx) => {
                    const isActive = activeStageIndex === idx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleStageSelect(stage.target)}
                        className={`text-left px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                          isActive
                            ? "bg-[#E8F5EE] border-[#009944] text-[#0B2B1C]"
                            : "bg-white border-[#E2E8E5] text-[#5A635E] hover:border-[#009944]/40"
                        }`}
                      >
                        <div className="font-mono text-[10px] font-bold truncate">
                          {stage.label}
                        </div>
                        <div className="font-mono text-[9px] text-[#0A873E] mt-0.5">
                          {stage.zLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5A635E] shrink-0">
                    Ensamblaje
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={progress}
                    aria-label="Control de ensamblaje del troquel"
                    onChange={(e) => {
                      if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
                      setIsPlaying(false);
                      setProgress(parseFloat(e.target.value));
                    }}
                    className="w-full accent-[#009944] cursor-pointer h-1.5"
                  />
                  <span className="font-mono text-[11px] font-bold text-[#0A873E] w-10 text-right shrink-0">
                    {Math.round(progress * 100)}%
                  </span>
                </div>
              </div>

              {/* 3 Key Metrics at the base */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/12 bg-[#0B2B1C] text-white border-t border-[#E2E8E5]">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="px-5 py-3.5 text-center sm:text-left">
                    <div className="text-lg font-bold text-white tracking-tight font-display">
                      {metric.value}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#6EE7A0] mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
