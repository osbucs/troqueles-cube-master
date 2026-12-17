"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

type FilterMode = "normal" | "green" | "contrast";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline py-3 border-b border-white/10 last:border-b-0 gap-4">
      <span className="text-[11px] tracking-[0.16em] uppercase text-white/60 font-mono shrink-0">
        {label}
      </span>
      <span className="text-xs font-semibold text-white text-right">
        {value}
      </span>
    </div>
  );
}

const techs = [
  {
    code: "TEC-01",
    title: "Corte Láser CNC",
    desc: "Ranuras de precisión milimétrica en la base de abedul mediante control numérico computarizado.",
    tag: "Tolerancia ±0.03 mm",
  },
  {
    code: "TEC-02",
    title: "Diseño CAD/CAM",
    desc: "Creación digital de la geometría exacta del troquel, adaptada a cada especificación de packaging.",
    tag: "Software industrial",
  },
  {
    code: "TEC-03",
    title: "Flejes Endurecidos",
    desc: "Inserción manual de flejes de acero templado para garantizar durabilidad y filo constante.",
    tag: "Acero 72 HRC",
  },
  {
    code: "TEC-04",
    title: "Gomas Técnicas",
    desc: "Pegado de gomas de expulsión en todas las medidas, diseñadas para limpieza perfecta del corte.",
    tag: "40–70 Shore A",
  },
];

export default function InnovacionSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [filterMode, setFilterMode] = useState<FilterMode>("green");
  const [coords, setCoords] = useState({ x: 120.45, y: 340.12 });
  const [logs, setLogs] = useState<string[]>([
    "SYS: Inicializando secuencia CNC Láser...",
    "SYS: Conexión con cabezal CUBE_CNC_L01 establecida.",
    "SYS: Calibración óptica completada (±0.03 mm).",
    "SYS: Láser CO₂ 400W listo y en espera.",
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextX = Number((Math.random() * 800 + 100).toFixed(2));
      const nextY = Number((Math.random() * 600 + 50).toFixed(2));
      setCoords({ x: nextX, y: nextY });

      const timestamp = new Date().toLocaleTimeString("es-ES", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const rand = Math.random();
      let message = "";
      if (rand < 0.55) {
        const gcodeNum = Math.random() > 0.5 ? "G01" : "G02";
        const feed = Math.random() > 0.5 ? "F1500" : "F1200";
        message = `${gcodeNum} X${nextX.toFixed(2)} Y${nextY.toFixed(2)} Z18.00 ${feed}`;
      } else if (rand < 0.70) {
        const temp = (23 + Math.random() * 3).toFixed(1);
        message = `SYS: Temp óptica ${temp}°C | Espejos estables`;
      } else if (rand < 0.85) {
        const bar = (11.5 + Math.random() * 1.5).toFixed(1);
        message = `SYS: Gas de asistencia (N2) a ${bar} bar - OK`;
      } else {
        const speed = (13 + Math.random() * 2).toFixed(1);
        message = `SYS: Velocidad de corte ajustada a ${speed} m/min`;
      }

      setLogs((prev) => [...prev.slice(-4), `[${timestamp}] ${message}`]);
    }, 1400);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay may be prevented by browser policy
      });
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section
      id="innovacion"
      className="bg-[#0E2419] text-white relative overflow-hidden"
      style={{ padding: "var(--section-pad) 0" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <motion.div {...fadeUp(0)} className="lg:col-span-7">
            <div className="section-label section-label--light">
              Tecnología e Innovación CNC
            </div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-[3.1rem] text-white">
              PROCESO TÉCNICO{" "}
              <span className="text-[#6EE7A0] block sm:inline">
                DE ÚLTIMA GENERACIÓN
              </span>
            </h2>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="lg:col-span-5 flex flex-col items-start gap-5 lg:border-l lg:border-white/15 lg:pl-8">
            <p className="text-base text-white/80 leading-[1.72] max-w-[48ch] text-pretty">
              Cada troquel nace de un proceso estrictamente controlado. Desde el
              archivo digital hasta el ensamblaje manual de flejes y gomas, cada
              etapa garantiza la precisión que la industria del packaging exige.
            </p>
            <a
              href="#contacto"
              className="btn-outline btn-outline--light text-xs px-5 py-2.5"
            >
              Consultar especificaciones →
            </a>
          </motion.div>
        </div>

        {/* Widescreen Diagnostic Panel */}
        <motion.div
          {...fadeUp(0.16)}
          className="rounded-3xl overflow-hidden border border-white/15 bg-[#0B1D14] grid grid-cols-1 lg:grid-cols-12 mb-10 shadow-2xl"
        >
          {/* Left: Video + Diagnostic Terminal */}
          <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-white/12">
            {/* Video Container */}
            <div className="relative w-full aspect-video bg-[#07140E] overflow-hidden border-b border-white/12">
              <video
                ref={videoRef}
                src="/video_laser.mp4"
                loop
                muted
                autoPlay
                playsInline
                className="w-full h-full object-cover transition-all duration-300"
                style={{
                  filter:
                    filterMode === "green"
                      ? "hue-rotate(95deg) saturate(1.6) contrast(1.25) brightness(0.92)"
                      : filterMode === "contrast"
                      ? "contrast(1.6) brightness(1.05) grayscale(0.2)"
                      : "contrast(1.08) brightness(0.95)",
                }}
              />

              {/* Subtle grid overlay */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-75"
                style={{
                  background:
                    "radial-gradient(circle, transparent 45%, rgba(11, 29, 20, 0.78) 98%)",
                }}
              />

              {/* Top-left Live Status */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-[#0B1D14]/85 border border-white/15 px-3.5 py-1.5 backdrop-blur-sm">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? "bg-[#009944]" : "bg-white/40"
                  }`}
                  style={{
                    animation: isPlaying ? "pulse-green 1.6s infinite" : "none",
                  }}
                />
                <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-white">
                  {isPlaying ? "MONITOREO CNC LÁSER" : "CNC PAUSADO"}
                </span>
              </div>

              {/* Top-right Ref */}
              <div className="absolute top-4 right-4 z-10 rounded-full bg-[#0B1D14]/85 border border-white/15 px-3.5 py-1.5 backdrop-blur-sm font-mono text-[10px] text-[#6EE7A0]">
                SYS.REF: CUBE_CNC_L01
              </div>

              {/* Bottom-left Coordinates */}
              <div className="absolute bottom-4 left-4 z-10 rounded-xl bg-[#0B1D14]/85 border border-[#009944]/40 px-3.5 py-2 backdrop-blur-sm font-mono text-[11px] text-[#6EE7A0]">
                X: {coords.x.toFixed(2)} | Y: {coords.y.toFixed(2)} | Z: 18.00 mm
              </div>

              {/* Bottom-right Power */}
              <div className="hidden sm:flex absolute bottom-4 right-4 z-10 items-center gap-3 rounded-xl bg-[#0B1D14]/85 border border-white/15 px-3.5 py-2 backdrop-blur-sm font-mono text-[10px] text-white/85">
                <span>POTENCIA: 100%</span>
                <div className="w-14 h-1.5 bg-white/15 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-[#009944] rounded-full" />
                </div>
              </div>

              {/* Play / Pause Button */}
              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pausar vídeo CNC" : "Reproducir vídeo CNC"}
                className="absolute inset-0 z-10 flex items-center justify-center bg-transparent border-0 cursor-pointer"
              >
                {!isPlaying && (
                  <div className="w-16 h-16 rounded-full bg-[#0B2B1C]/90 border border-[#6EE7A0]/60 flex items-center justify-center shadow-lg">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#6EE7A0">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                )}
              </button>
            </div>

            {/* Diagnostic Terminal Console */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#009944]" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6EE7A0]">
                      Terminal de Diagnóstico CNC
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-white/50">
                    STATUS: ACTIVE_FEED
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 font-mono text-[11px] leading-relaxed">
                  {logs.map((log, index) => {
                    const isSystem = log.includes("SYS:");
                    return (
                      <div
                        key={`${index}-${log}`}
                        className="truncate transition-opacity duration-300"
                        style={{
                          color: isSystem ? "rgba(255,255,255,0.78)" : "#6EE7A0",
                          opacity: index === logs.length - 1 ? 1 : 0.45 + index * 0.12,
                        }}
                      >
                        {log}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-dashed border-white/15">
                {[
                  { label: "GAS_ASSIST", val: "12.4 BAR", status: "OK" },
                  { label: "TEMP_OPT", val: "24.2 °C", status: "STABLE" },
                  { label: "EXTRACTOR", val: "100%", status: "MAX" },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="font-mono text-[9px] tracking-[0.12em] text-white/50">
                      {stat.label}
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-semibold text-white">
                        {stat.val}
                      </span>
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#009944]/25 text-[#6EE7A0]">
                        {stat.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Telemetry & Filter Controls */}
          <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-8 bg-[#103825]/45">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6EE7A0] font-bold block mb-3">
                Módulo de Operación CNC
              </span>
              <h3 className="text-2xl font-extrabold uppercase text-white leading-snug mb-4">
                CORTE POR LÁSER DE ALTA VELOCIDAD
              </h3>
              <p className="text-sm text-white/80 leading-[1.72] mb-6 text-pretty">
                Monitoreo en tiempo real del proceso de corte CNC láser sobre
                madera de abedul de 18 mm. Este sistema asegura ranuras
                microscópicas perfectas para que los flejes de acero queden firme
                e inamoviblemente embutidos, garantizando la repetibilidad en
                tirajes masivos.
              </p>

              <div className="border-t border-white/10">
                <SpecRow label="Potencia del Láser" value="400 W (CO₂ Sellado)" />
                <SpecRow label="Tolerancia Radial" value="±0.03 mm" />
                <SpecRow label="Profundidad de Ranura" value="Calibrada a 18 mm" />
                <SpecRow label="Velocidad Máxima" value="15 m/min" />
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 font-semibold mb-3">
                Filtros de Visualización
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "green", label: "Termo-Láser" },
                    { id: "contrast", label: "Contraste" },
                    { id: "normal", label: "Cámara Real" },
                  ] as const
                ).map((f) => {
                  const active = filterMode === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => setFilterMode(f.id)}
                      className={`px-3 py-2.5 rounded-xl font-mono text-[11px] font-semibold transition-all cursor-pointer border ${
                        active
                          ? "bg-[#009944] border-[#009944] text-white shadow-sm"
                          : "bg-white/5 border-white/15 text-white/70 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Technology 4-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.code}
              {...fadeUp(i * 0.06)}
              className="rounded-2xl border border-white/15 bg-[#103825]/80 p-6 flex flex-col justify-between shadow-[0_18px_36px_-14px_rgba(0,0,0,0.45)] transition-all hover:border-[#009944] hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#6EE7A0]">
                    {tech.code}
                  </span>
                  <span className="font-display text-2xl font-bold text-white/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold uppercase text-white mb-2.5">
                  {tech.title}
                </h3>
                <p className="text-sm text-white/75 leading-[1.68] mb-5 text-pretty">
                  {tech.desc}
                </p>
              </div>
              <span className="inline-flex self-start font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full bg-[#009944]/20 border border-[#009944]/40 text-[#6EE7A0]">
                {tech.tag}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom data strip — unified ±0.03 mm tolerance */}
        <motion.div
          {...fadeUp(0.24)}
          className="rounded-2xl border border-white/12 bg-[#0B1D14] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10"
        >
          {[
            { val: "±0.03 mm", label: "Tolerancia de corte" },
            { val: "1360×", label: "Formato máximo (mm)" },
            { val: "3 capas", label: "Proceso de calidad" },
            { val: "ISO", label: "Materiales certificados" },
          ].map((item) => (
            <div key={item.label} className="p-6 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight mb-1">
                {item.val}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6EE7A0]">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
