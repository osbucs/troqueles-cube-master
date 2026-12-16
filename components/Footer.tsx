"use client";

import Image from "next/image";

function SpainMapSVG() {
  return (
    <svg
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[190px] h-auto block"
      aria-label="Mapa de España — Alcalá la Real, Jaén"
    >
      <path
        d="M 60 10 L 90 8 L 120 12 L 150 8 L 180 14 L 210 10 L 235 18 L 248 30 L 252 48 L 258 62 L 255 78 L 248 90 L 252 105 L 248 120 L 238 135 L 225 148 L 210 158 L 195 168 L 178 175 L 160 180 L 142 182 L 125 180 L 110 174 L 95 165 L 78 155 L 62 142 L 48 128 L 38 115 L 30 100 L 28 85 L 32 70 L 38 56 L 42 42 L 48 28 L 60 10 Z"
        stroke="#CCD6D1"
        strokeWidth="1.5"
        fill="#FFFFFF"
        strokeLinejoin="round"
      />
      <path
        d="M 60 10 L 48 28 L 42 42 L 38 56 L 32 70 L 28 85 L 30 100 L 38 115 L 48 128 L 62 142 L 72 136 L 68 120 L 64 105 L 60 88 L 56 72 L 54 56 L 58 40 L 60 24 Z"
        stroke="#E2E8E5"
        strokeWidth="1"
        fill="#F8FAF9"
      />

      <circle cx="148" cy="134" r="11" fill="rgba(0,153,68,0.14)" />
      <circle cx="148" cy="134" r="6" fill="rgba(0,153,68,0.25)" />
      <circle cx="148" cy="134" r="3.2" fill="#009944" />

      <text
        x="157"
        y="132"
        fontSize="7"
        fontWeight="700"
        fill="#0A873E"
        fontFamily="'Space Mono', monospace"
        letterSpacing="0.06em"
      >
        Alcalá la Real
      </text>
      <text
        x="157"
        y="141"
        fontSize="5.5"
        fill="#5A635E"
        fontFamily="'Space Mono', monospace"
        letterSpacing="0.05em"
      >
        Jaén · España
      </text>
    </svg>
  );
}

const FOOTER_LINKS = {
  Navegación: [
    { label: "Inicio", href: "#inicio" },
    { label: "Catálogo", href: "#catalogo" },
    { label: "Empresa", href: "#empresa" },
    { label: "Productos", href: "#productos" },
    { label: "Galería", href: "#galeria" },
    { label: "Proceso", href: "#proceso" },
    { label: "Contacto", href: "#contacto" },
  ],
  Productos: [
    { label: "Flejes de Acero", href: "#productos" },
    { label: "Gomas Técnicas", href: "#productos" },
    { label: "Bases de Abedul", href: "#productos" },
    { label: "Solicitar muestra", href: "#contacto" },
  ],
  Empresa: [
    { label: "Nuestra filosofía", href: "#empresa" },
    { label: "Tecnología CNC", href: "#innovacion" },
    { label: "Proceso fabricación", href: "#proceso" },
    { label: "Presupuesto", href: "#contacto" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F4F7F6] border-t border-[#E2E8E5] relative">
      {/* Top corporate green accent line */}
      <div
        aria-hidden
        className="h-[3px] w-full bg-gradient-to-r from-[#0B2B1C] via-[#009944] to-[#0A873E]"
      />

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E2E8E5]">
          {/* Brand column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <a href="#inicio" className="inline-block w-fit">
              <Image
                src="/logotroqueles.png"
                alt="Troqueles Cube S.L.L."
                width={200}
                height={64}
                className="h-11 w-auto object-contain"
              />
            </a>

            <p className="text-sm text-[#5A635E] leading-relaxed max-w-sm">
              Especialistas en la fabricación de troqueles planos de alta
              precisión para la industria del packaging, imprentas y
              etiqueteras.
            </p>

            <div className="flex flex-col gap-2 text-sm">
              <a
                href="tel:+34953597229"
                className="inline-flex items-center gap-2.5 font-mono font-semibold text-[#222524] hover:text-[#009944] transition-colors no-underline w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-[#009944]" />
                953 59 72 29
              </a>
              <a
                href="mailto:info@troquelescube.com"
                className="inline-flex items-center gap-2.5 font-mono font-medium text-[#5A635E] hover:text-[#009944] transition-colors no-underline w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-[#009944]" />
                info@troquelescube.com
              </a>
            </div>

            <div className="pt-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A635E] font-semibold mb-2">
                Fabricación 100% Nacional
              </div>
              <SpainMapSVG />
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(FOOTER_LINKS).map(([group, links]) => (
              <div key={group}>
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#0A873E] font-bold mb-5">
                  {group}
                </div>
                <ul className="list-none flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-[#5A635E] hover:text-[#009944] transition-colors no-underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-wrap items-center justify-between gap-4 text-xs text-[#5A635E]">
          <div className="font-mono">
            © {year} Troqueles Cube S.L.L. · Todos los derechos reservados
          </div>

          <div className="hidden sm:flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5A635E]">
            <span>Troquelado Plano</span>
            <span>·</span>
            <span>Packaging Industrial</span>
            <span>·</span>
            <span>B2B España</span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#222524] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#009944]" />
            P.I. Llano Mazuelos · Alcalá la Real
          </div>
        </div>
      </div>
    </footer>
  );
}
