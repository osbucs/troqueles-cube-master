"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#empresa", label: "Empresa" },
  { href: "#productos", label: "Productos" },
  { href: "#galeria", label: "Galería" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = NAV_LINKS.map((l) => document.querySelector(l.href));
      let current = "#inicio";
      sections.forEach((el) => {
        if (el && el.getBoundingClientRect().top <= 120) {
          current = `#${el.id}`;
        }
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLink = useCallback((href: string) => {
    setMenuOpen(false);
    setActive(href);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F1]/95 backdrop-blur-md border-b border-[#DED6C6] shadow-[0_10px_28px_-12px_rgba(11,43,28,0.18)]"
            : "bg-[#FAF7F1]/98 border-b border-[#DED6C6]"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={() => handleLink("#inicio")}
            className="flex items-center shrink-0"
            aria-label="Troqueles Cube — Inicio"
          >
            <Image
              src="/logotroqueles.png"
              alt="Troqueles Cube S.L.L."
              width={168}
              height={52}
              priority
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop centered links */}
          <div className="hidden lg:flex items-center justify-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLink(link.href)}
                  className={`relative px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.06em] rounded-full transition-colors ${
                    isActive
                      ? "text-[#009944] bg-[#E6F4EC] shadow-xs"
                      : "text-[#4F5853] hover:text-[#1D2220] hover:bg-[#ECE5D8]/70"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contacto"
              onClick={() => handleLink("#contacto")}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#009944] hover:bg-[#0A873E] text-white text-[12px] font-bold uppercase tracking-[0.05em] px-5 py-2.5 transition-all shadow-md hover:shadow-lg"
            >
              <span>Solicitar Presupuesto</span>
              <span aria-hidden>→</span>
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full border border-[#DED6C6] bg-[#F4EFE6] gap-1.5 cursor-pointer shadow-xs"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block w-5 h-[1.5px] bg-[#222524] transition-all duration-300 origin-center"
                  style={{
                    opacity: menuOpen && i === 1 ? 0 : 1,
                    transform: menuOpen
                      ? i === 0
                        ? "rotate(45deg) translate(4px, 4px)"
                        : i === 2
                        ? "rotate(-45deg) translate(4px, -4px)"
                        : "none"
                      : "none",
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#FAF7F1]/98 backdrop-blur-lg pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => {
                const isActive = active === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLink(link.href)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: i * 0.04 }}
                    className={`flex items-center justify-between px-5 py-3.5 rounded-2xl text-lg font-semibold transition-colors ${
                      isActive
                        ? "bg-[#E8F5EE] text-[#009944]"
                        : "text-[#222524] hover:bg-[#F4F7F6]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-sm opacity-60">→</span>
                  </motion.a>
                );
              })}

              <a
                href="#contacto"
                onClick={() => handleLink("#contacto")}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#009944] text-white font-semibold py-3.5 px-6 text-base"
              >
                Solicitar Presupuesto →
              </a>
            </div>

            <div className="pt-6 border-t border-[#E2E8E5] flex flex-col gap-2 text-sm text-[#5A635E] font-mono">
              <a href="tel:+34953597229" className="hover:text-[#009944]">
                953 59 72 29
              </a>
              <a href="mailto:info@troquelescube.com" className="hover:text-[#009944]">
                info@troquelescube.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
