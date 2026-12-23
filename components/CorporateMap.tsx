"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

// P.I. Llano Mazuelos, Manzana I, Vial D, Parcela 6, 23680 Alcalá la Real, Jaén
const CUBE_COORDS: [number, number] = [-3.88025, 37.44934];
const GOOGLE_MAPS_DIR_URL =
  "https://www.google.com/maps/dir/?api=1&destination=37.44934,-3.88025";
const OPENFREEMAP_STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

function applyCorporateMapStyle(map: maplibregl.Map) {
  const style = map.getStyle();
  if (!style?.layers) return;

  for (const layer of style.layers) {
    const id = layer.id.toLowerCase();

    try {
      if (layer.type === "background") {
        map.setPaintProperty(layer.id, "background-color", "#F4F7F6");
      } else if (layer.type === "fill") {
        if (id.includes("water")) {
          map.setPaintProperty(layer.id, "fill-color", "#D6E6DF");
        } else if (
          id.includes("park") ||
          id.includes("grass") ||
          id.includes("wood") ||
          id.includes("green") ||
          id.includes("forest")
        ) {
          map.setPaintProperty(layer.id, "fill-color", "#E8F5EE");
        } else if (id.includes("building")) {
          map.setPaintProperty(layer.id, "fill-color", "#FFFFFF");
          map.setPaintProperty(layer.id, "fill-opacity", 0.92);
        } else if (id.includes("industrial") || id.includes("landuse")) {
          map.setPaintProperty(layer.id, "fill-color", "#EDF2EF");
        }
      } else if (layer.type === "line") {
        if (id.includes("water")) {
          map.setPaintProperty(layer.id, "line-color", "#C8DBD3");
        } else if (
          id.includes("motorway") ||
          id.includes("trunk") ||
          id.includes("primary")
        ) {
          map.setPaintProperty(layer.id, "line-color", "#2C4438");
          map.setPaintProperty(layer.id, "line-opacity", 0.72);
        } else if (
          id.includes("road") ||
          id.includes("street") ||
          id.includes("secondary") ||
          id.includes("tertiary") ||
          id.includes("minor") ||
          id.includes("path")
        ) {
          map.setPaintProperty(layer.id, "line-color", "#DCE5E0");
        } else if (id.includes("boundary") || id.includes("admin")) {
          map.setPaintProperty(layer.id, "line-color", "#C2D0C9");
        }
      } else if (layer.type === "symbol") {
        if (id.includes("water")) {
          map.setPaintProperty(layer.id, "text-color", "#5A6E65");
        } else {
          map.setPaintProperty(layer.id, "text-color", "#222524");
          map.setPaintProperty(layer.id, "text-halo-color", "#FFFFFF");
          map.setPaintProperty(layer.id, "text-halo-width", 1.2);
        }
      }
    } catch {
      // Skip unsupported paint properties for specific vector sub-layers
    }
  }
}

export default function CorporateMap() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markerInnerRef = useRef<HTMLButtonElement | null>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [cardOpen, setCardOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  // Detect viewport entry for bounce-drop animation
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Trigger marker bounce animation class when in view
  useEffect(() => {
    if (isInView && markerInnerRef.current) {
      markerInnerRef.current.classList.add("marker-bounce-active");
    }
  }, [isInView]);

  // Initialize MapLibre GL JS client-side
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

    const map = new maplibregl.Map({
      container,
      style: OPENFREEMAP_STYLE_URL,
      center: CUBE_COORDS,
      zoom: 15.2,
      minZoom: 10,
      maxZoom: 18,
      attributionControl: false,
      cooperativeGestures: false,
    });

    mapInstanceRef.current = map;

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right"
    );

    map.addControl(
      new maplibregl.AttributionControl({
        compact: false,
        customAttribution:
          '© <a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
      }),
      "bottom-right"
    );

    // Custom circular corporate marker
    const markerEl = document.createElement("div");
    markerEl.className = "relative flex items-center justify-center";

    const pulseRing = document.createElement("span");
    pulseRing.className =
      "absolute w-16 h-16 rounded-full bg-[#009944]/20 pointer-events-none";
    pulseRing.style.animation = "pulse-green 2.4s infinite";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "Troqueles Cube S.L.L. — Ver ficha de ubicación");
    btn.className =
      "relative z-10 w-14 h-14 rounded-full bg-white border-[3px] border-[#009944] shadow-[0_12px_28px_-6px_rgba(11,43,28,0.45)] flex items-center justify-center p-1.5 cursor-pointer transition-transform hover:scale-105 opacity-0";

    const img = document.createElement("img");
    img.src = "/logotroqueles.png";
    img.alt = "Troqueles Cube S.L.L.";
    img.className = "w-full h-full object-contain pointer-events-none";

    btn.appendChild(img);
    markerEl.appendChild(pulseRing);
    markerEl.appendChild(btn);

    markerInnerRef.current = btn;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setCardOpen((prev) => !prev);
      map.flyTo({
        center: CUBE_COORDS,
        zoom: Math.max(map.getZoom(), 15.4),
        duration: 650,
      });
    });

    new maplibregl.Marker({ element: markerEl, anchor: "center" })
      .setLngLat(CUBE_COORDS)
      .addTo(map);

    map.on("style.load", () => {
      applyCorporateMapStyle(map);
    });

    map.on("load", () => {
      setIsLoaded(true);
      if (markerInnerRef.current) {
        markerInnerRef.current.classList.add("marker-bounce-active");
      }
    });

    map.on("error", () => {
      setHasError(true);
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full h-[460px] sm:h-[520px] lg:h-[560px] rounded-3xl overflow-hidden border border-[#DED6C6] bg-[#F4F7F6] shadow-[0_24px_52px_-18px_rgba(29,34,32,0.18)]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(11,43,28,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(11,43,28,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* MapLibre Canvas Container */}
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Clean Loading / Fallback Banner if tiles are still loading */}
      {!isLoaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#F4F7F6]/85 backdrop-blur-[2px]">
          <div className="flex flex-col items-center gap-3 px-6 py-4 rounded-2xl bg-[#FFFDF9] border border-[#DED6C6] shadow-sm">
            <span
              className="w-7 h-7 rounded-full border-2 border-[#009944]/25 border-t-[#009944]"
              style={{ animation: "spin-slow 1s linear infinite" }}
            />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1D2220]">
              {hasError
                ? "Mapa en modo de respaldo · Alcalá la Real"
                : "Cargando mapa corporativo..."}
            </span>
          </div>
        </div>
      )}

      {/* Top-Left Location Pill */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setCardOpen(true);
            mapInstanceRef.current?.flyTo({
              center: CUBE_COORDS,
              zoom: 15.4,
              duration: 700,
            });
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF9]/95 border border-[#DED6C6] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1D2220] shadow-md hover:border-[#009944] transition-colors cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#009944]" />
          <span>P.I. Llano Mazuelos · Alcalá la Real</span>
        </button>

        {!cardOpen && (
          <button
            type="button"
            onClick={() => setCardOpen(true)}
            className="rounded-full bg-[#009944] hover:bg-[#0A873E] text-white font-mono text-[11px] font-bold uppercase tracking-[0.08em] px-4 py-2 shadow-md transition-colors cursor-pointer"
          >
            Ver ficha +
          </button>
        )}
      </div>

      {/* Corporate Floating Card */}
      {cardOpen && (
        <div className="absolute left-4 right-4 sm:right-auto sm:w-[370px] bottom-14 sm:bottom-5 z-20 rounded-2xl bg-[#FFFDF9]/95 backdrop-blur-md border border-[#DED6C6] p-5 sm:p-6 shadow-[0_24px_48px_-14px_rgba(11,43,28,0.28)]">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#009944] mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#009944]" />
                Sede Central · Planta Industrial
              </span>
              <h3 className="text-lg font-extrabold uppercase text-[#1D2220] leading-tight">
                TROQUELES CUBE S.L.L.
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setCardOpen(false)}
              aria-label="Cerrar tarjeta de ubicación"
              className="w-8 h-8 rounded-full bg-[#F4EFE6] hover:bg-[#E6F4EC] border border-[#DED6C6] text-[#1D2220] flex items-center justify-center text-xs font-bold cursor-pointer shrink-0 transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2.5 text-xs text-[#4F5853] border-y border-[#EAE3D5] py-3.5 mb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E7671] font-bold block">
                Dirección
              </span>
              <span className="font-semibold text-[#1D2220]">
                P.I. Llano Mazuelos, Manzana I, Vial D, Parcela 6, 23680 Alcalá la Real, Jaén
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E7671] font-bold block">
                  Horario
                </span>
                <span className="font-semibold text-[#1D2220] block">
                  Lun–Vie · 08:00–18:00
                </span>
                <span className="text-[11px] text-[#4F5853]">
                  Sábados con cita previa
                </span>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E7671] font-bold block">
                  Teléfono
                </span>
                <a
                  href="tel:+34953597229"
                  className="font-bold text-[#0A873E] hover:text-[#009944] text-sm no-underline"
                >
                  953 59 72 29
                </a>
              </div>
            </div>
          </div>

          <a
            href={GOOGLE_MAPS_DIR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#009944] hover:bg-[#0A873E] text-white font-bold uppercase tracking-[0.05em] text-xs px-5 py-2.5 transition-all shadow-sm no-underline"
          >
            <span>Cómo llegar en Google Maps</span>
            <span aria-hidden>→</span>
          </a>
        </div>
      )}
    </div>
  );
}
