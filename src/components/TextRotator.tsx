"use client";

import { useEffect, useState } from "react";

/**
 * Franja rotativa de mensajes de texto (Home).
 * Para agregar mensajes, añade objetos al arreglo `mensajes`.
 * `href` es opcional: si no se define, el CTA se muestra como texto sin enlace.
 */
type Mensaje = {
  categoria: string;
  titulo: string;
  texto: string;
  cta: string;
  href?: string;
  complemento: string;
  fondo: string;
};

const mensajes: Mensaje[] = [
  {
    categoria: "Green Fiber · Hogar",
    titulo: "Cuidar tu hogar también es cuidar de ti.",
    texto: "Descubre pequeños cambios que hacen más agradable cada espacio.",
    cta: "Conoce Green Fiber",
    // href: pendiente — conectar cuando exista la sección GREEN FIBER HOGAR
    complemento: "Cuidado · Confort · Bienestar",
    fondo: "#087D63",
  },
];

const INTERVALO_MS = 6000;

export default function TextRotator() {
  const [actual, setActual] = useState(0);
  const [visible, setVisible] = useState(true);
  const [pausado, setPausado] = useState(false);
  const total = mensajes.length;

  useEffect(() => {
    if (total < 2 || pausado) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setInterval(() => {
      if (reduce) {
        setActual((i) => (i + 1) % total);
        return;
      }
      setVisible(false);
      setTimeout(() => {
        setActual((i) => (i + 1) % total);
        setVisible(true);
      }, 400);
    }, INTERVALO_MS);
    return () => clearInterval(t);
  }, [total, pausado]);

  const m = mensajes[actual];

  const ctaClase =
    "inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-white border-b border-white/40 pb-0.5";

  return (
    <section
      aria-label="Mensajes destacados"
      aria-roledescription="carrusel"
      className="w-full transition-colors duration-700"
      style={{ backgroundColor: m.fondo }}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div
        aria-live="polite"
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7 transition-all duration-500 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-10 text-center md:text-left">
          {/* Texto principal */}
          <div className="min-w-0">
            <p className="text-white/70 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] mb-1.5">
              {m.categoria}
            </p>
            <h2 className="font-display font-bold text-white text-xl sm:text-2xl lg:text-[1.7rem] leading-snug">
              {m.titulo}
            </h2>
            <p className="text-white/85 text-sm sm:text-[0.95rem] mt-1 leading-relaxed">
              {m.texto}
            </p>
          </div>

          {/* CTA y complemento */}
          <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
            {m.href ? (
              <a href={m.href} className={`${ctaClase} hover:border-white transition-colors`}>
                {m.cta} <span aria-hidden="true">→</span>
              </a>
            ) : (
              <span className={ctaClase}>
                {m.cta} <span aria-hidden="true">→</span>
              </span>
            )}
            <p className="text-white/60 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.3em]">
              {m.complemento}
            </p>
          </div>
        </div>

        {/* Indicadores: solo aparecen cuando hay más de un mensaje */}
        {total > 1 && (
          <div className="flex justify-center gap-1.5 mt-4">
            {mensajes.map((_, i) => (
              <button
                key={i}
                onClick={() => setActual(i)}
                aria-label={`Mensaje ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === actual ? "w-5 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
