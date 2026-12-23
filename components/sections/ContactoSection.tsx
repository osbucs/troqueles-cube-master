"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const CorporateMap = dynamic(() => import("@/components/CorporateMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[460px] sm:h-[520px] lg:h-[560px] rounded-3xl border border-[#DED6C6] bg-[#F4F7F6] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <span
          className="w-8 h-8 rounded-full border-2 border-[#009944]/25 border-t-[#009944]"
          style={{ animation: "spin-slow 1s linear infinite" }}
        />
        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#4F5853]">
          Cargando mapa interactivo...
        </span>
      </div>
    </div>
  ),
});

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path
      d="M3.5 3.5h4l1.5 4.2-2.4 1.6a11.5 11.5 0 004.1 4.1l1.6-2.4 4.2 1.5v4a1.2 1.2 0 01-1.2 1.2C7.3 17.7 2.3 12.7 2.3 4.7a1.2 1.2 0 011.2-1.2z"
      stroke="#009944"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="#009944" strokeWidth="1.5" />
    <path d="M2.5 6.5l7.5 5 7.5-5" stroke="#009944" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path
      d="M10 2a6 6 0 016 6c0 4.2-6 10-6 10S4 12.2 4 8a6 6 0 016-6z"
      stroke="#009944"
      strokeWidth="1.5"
    />
    <circle cx="10" cy="8" r="2.2" stroke="#009944" strokeWidth="1.5" />
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <circle cx="10" cy="10" r="7.5" stroke="#009944" strokeWidth="1.5" />
    <path d="M10 5.5v4.5l3 2.5" stroke="#009944" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ContactoSection() {
  const [form, setForm] = useState({
    empresa: "",
    nombre: "",
    telefono: "",
    email: "",
    descripcion: "",
    cantidad: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
  };

  return (
    <section
      id="contacto"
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
            <div className="section-label">Contacto B2B</div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-[3.1rem] text-[#1D2220]">
              SOLICITE SU <span className="text-[#009944]">PRESUPUESTO</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-[#C9BFA9] lg:pl-8">
            <p className="editorial-lead">
              Respondemos en menos de 24 horas laborables. Para pedidos
              urgentes, contáctenos directamente por teléfono.
            </p>
          </div>
        </motion.div>

        {/* Main 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Form Card */}
          <motion.div
            {...fadeUp(0.06)}
            className="lg:col-span-7 elevated-panel p-7 sm:p-10"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="h-full flex flex-col items-start justify-center gap-5 py-8"
              >
                <div className="w-14 h-14 rounded-full bg-[#E8F5EE] border-2 border-[#009944] flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12l5 5L19 7" stroke="#009944" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold uppercase text-[#1D2220] mb-2">
                    MENSAJE ENVIADO
                  </h3>
                  <p className="text-base text-[#4F5853] leading-relaxed">
                    Le responderemos en menos de 24 h laborables. Para urgencias
                    llámenos al{" "}
                    <a
                      href="tel:+34953597229"
                      className="text-[#009944] font-semibold no-underline hover:underline"
                    >
                      953 59 72 29
                    </a>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({
                      empresa: "",
                      nombre: "",
                      telefono: "",
                      email: "",
                      descripcion: "",
                      cantidad: "",
                    });
                  }}
                  className="btn-outline"
                >
                  Nuevo mensaje
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="empresa" className="form-label">
                      Empresa *
                    </label>
                    <input
                      id="empresa"
                      name="empresa"
                      type="text"
                      required
                      value={form.empresa}
                      onChange={handleChange}
                      placeholder="Nombre de su empresa"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="nombre" className="form-label">
                      Contacto
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Nombre y apellidos"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="form-label">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="empresa@dominio.com"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefono" className="form-label">
                      Teléfono
                    </label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="+34 000 000 000"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cantidad" className="form-label">
                    Cantidad estimada
                  </label>
                  <select
                    id="cantidad"
                    name="cantidad"
                    value={form.cantidad}
                    onChange={handleChange}
                    className="form-input cursor-pointer"
                  >
                    <option value="" disabled>
                      Seleccionar volumen
                    </option>
                    <option value="1-10">1 – 10 unidades</option>
                    <option value="11-50">11 – 50 unidades</option>
                    <option value="51-200">51 – 200 unidades</option>
                    <option value="+200">Más de 200 unidades</option>
                    <option value="consultar">Consultar</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="descripcion" className="form-label">
                    Descripción del pedido *
                  </label>
                  <textarea
                    id="descripcion"
                    name="descripcion"
                    required
                    value={form.descripcion}
                    onChange={handleChange}
                    placeholder="Describa el tipo de troquel, materiales, medidas, aplicación..."
                    className="form-input form-textarea"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    id="form-submit"
                    disabled={loading}
                    className="btn-primary disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <span
                          className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                          style={{ animation: "spin-slow 1s linear infinite" }}
                        />
                        Enviando…
                      </>
                    ) : (
                      "Enviar solicitud →"
                    )}
                  </button>

                  <p className="text-xs text-[#4F5853]">
                    Sus datos se usan únicamente para responder a su consulta.
                  </p>
                </div>
              </form>
            )}
          </motion.div>

          {/* Direct Contact Info Cards */}
          <motion.div
            {...fadeUp(0.12)}
            className="lg:col-span-5 rounded-3xl bg-[#FAF7F1] border border-[#DED6C6] p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-[0_20px_44px_-18px_rgba(29,34,32,0.14),0_6px_18px_-6px_rgba(29,34,32,0.07)]"
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#009944] font-bold mb-5">
                Datos de contacto directo
              </div>

              <div className="flex flex-col gap-3.5">
                {[
                  {
                    icon: <PhoneIcon />,
                    label: "Teléfono / Fax",
                    value: "953 59 72 29",
                    href: "tel:+34953597229",
                    sub: "Lun–Vie · 08:00 – 18:00",
                  },
                  {
                    icon: <MailIcon />,
                    label: "Email",
                    value: "info@troquelescube.com",
                    href: "mailto:info@troquelescube.com",
                    sub: "Respuesta < 24 h laborables",
                  },
                  {
                    icon: <PinIcon />,
                    label: "Dirección",
                    value: "P.I. Llano Mazuelos, Manzana I, Vial D, Parcela 6",
                    href: "https://maps.google.com/?q=Poligono+Industrial+Llano+Mazuelos+Alcala+la+Real",
                    sub: "23680 Alcalá la Real, Jaén · España",
                    external: true,
                  },
                  {
                    icon: <ClockIcon />,
                    label: "Horario",
                    value: "Lun – Vie: 08:00 – 18:00",
                    href: null,
                    sub: "Sábados con cita previa",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-[#FFFDF9] border border-[#DED6C6] p-4 flex items-center gap-4 shadow-[0_8px_18px_-10px_rgba(29,34,32,0.12)] transition-all hover:border-[#009944]/45 hover:-translate-y-0.5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#E6F4EC] flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4F5853] font-bold mb-0.5">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="text-sm font-bold text-[#1D2220] hover:text-[#009944] transition-colors block break-words no-underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-sm font-bold text-[#1D2220]">
                          {item.value}
                        </div>
                      )}
                      {item.sub && (
                        <div className="text-xs text-[#4F5853] mt-0.5">
                          {item.sub}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#E6F4EC] border border-[#009944]/25 p-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-extrabold uppercase text-[#0A873E] mb-0.5">
                  SEDE INDUSTRIAL VERIFICADA
                </div>
                <div className="text-xs font-mono text-[#4F5853]">
                  37.44934° N · 3.88025° O · Alcalá la Real
                </div>
              </div>
              <a
                href="#mapa-ubicacion"
                className="w-9 h-9 rounded-full bg-[#009944] text-white flex items-center justify-center shrink-0 shadow-sm no-underline hover:bg-[#0A873E] transition-colors"
                aria-label="Ir al mapa interactivo"
              >
                ↓
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Interactive Corporate Map */}
        <motion.div
          id="mapa-ubicacion"
          {...fadeUp(0.18)}
          className="mt-10"
        >
          <CorporateMap />
        </motion.div>
      </div>
    </section>
  );
}
