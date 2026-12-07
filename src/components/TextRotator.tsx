"use client";

import { useEffect, useState } from "react";

/**
 * Franja rotativa de mensajes de texto (Home).
 * - Para agregar o quitar mensajes, edita el arreglo `mensajes`.
 * - `href` es opcional: si no se define, el CTA se muestra como texto sin enlace.
 * - Todos los mensajes se apilan en la misma celda, así la franja toma la altura
 *   del mensaje más largo y no provoca saltos al cambiar.
 */
type Mensaje = {
  categoria: string;
  titulo: string;
  texto: string;
  cta: string;
  href?: string;
  complemento: string;
  fondo: string;
  color: string;
};

const mensajes: Mensaje[] = [
  {
    categoria: "Green Fiber · Hogar",
    titulo: "Cuidar tu hogar también es cuidar de ti.",
    texto: "Descubre pequeños cambios que hacen más agradable cada espacio.",
    cta: "Conoce Green Fiber",
    href: "/green-fiber/hogar",
    complemento: "Cuidado · Confort · Bienestar",
    fondo: "#087D63",
    color: "#FFFFFF",
  },
  {
    categoria: "Green Fiber · Oficina",
    titulo: "Los espacios de trabajo también merecen cuidado.",
    texto: "Pequeños detalles que hacen la diferencia.",
    cta: "Descubre las alternativas",
    complemento: "Orden · Cuidado · Bienestar",
    fondo: "#20B9C8",
    color: "#FFFFFF",
  },
  {
    categoria: "Green Fiber · Entornos profesionales",
    titulo: "Cuidar cada espacio es una gran responsabilidad.",
    texto: "Conoce alternativas para el cuidado de diferentes entornos profesionales.",
    cta: "Conoce Green Fiber",
    complemento: "Cuidado · Atención · Confianza",
    fondo: "#002D67",
    color: "#FFFFFF",
  },
  {
    categoria: "Green Fiber · Cuidado personal",
    titulo: "Cuidado en cada toque.",
    texto: "Texturas que acompañan tus momentos de cuidado personal.",
    cta: "Descubre la colección",
    complemento: "Suavidad · Cuidado · Bienestar",
    fondo: "#F07867",
    color: "#FFFFFF",
  },
  {
    categoria: "Green Fiber · General",
    titulo: "Hay muchas formas de cuidar lo que amamos.",
    texto: "Descubre una nueva manera de cuidar tus espacios y acompañar tu bienestar.",
    cta: "Explora Green Fiber",
    complemento: "Cuidado · Confort · Bienestar",
    fondo: "#DDF5EA",
    color: "#087D63",
  },
];

const INTERVALO_MS = 5000;

export default function TextRotator() {
  const [actual, setActual] = useState(0);
  const total = mensajes.length;

  useEffect(() => {
    if (total < 2) return;
    // Se reinicia en cada cambio: cada mensaje queda visible ~5 s,
    // también cuando se elige uno con los indicadores.
    const t = setTimeout(() => setActual((i) => (i + 1) % total), INTERVALO_MS);
    return () => clearTimeout(t);
  }, [actual, total]);

  const m = mensajes[actual];

  const ctaClase =
    "inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] border-b border-current pb-0.5";

  return (
    <section
      aria-label="Mensajes destacados"
      aria-roledescription="carrusel"
      className="relative w-full transition-colors duration-700 ease-in-out motion-reduce:transition-none"
      style={{ backgroundColor: m.fondo, color: m.color }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        {/* Todos los mensajes en la misma celda de la cuadrícula */}
        <div className="grid">
          {mensajes.map((msg, i) => {
            const activo = i === actual;
            return (
              <div
                key={msg.categoria}
                aria-hidden={!activo}
                data-activo={activo}
                className={`[grid-area:1/1] flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-10 text-center md:text-left transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  activo ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                {/* Texto principal */}
                <div className="min-w-0">
                  <p className="opacity-75 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] mb-1.5">
                    {msg.categoria}
                  </p>
                  <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-[1.7rem] leading-snug">
                    {msg.titulo}
                  </h2>
                  <p className="opacity-90 text-sm sm:text-[0.95rem] mt-1 leading-relaxed">
                    {msg.texto}
                  </p>
                </div>

                {/* CTA y complemento */}
                <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
                  {msg.href ? (
                    <a
                      href={msg.href}
                      tabIndex={activo ? 0 : -1}
                      className={`${ctaClase} hover:opacity-80 transition-opacity`}
                    >
                      {msg.cta} <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <span className={ctaClase}>
                      {msg.cta} <span aria-hidden="true">→</span>
                    </span>
                  )}
                  <p className="opacity-70 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.3em]">
                    {msg.complemento}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Indicadores (posición absoluta: no cambian la altura de la franja) */}
      {total > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {mensajes.map((m, i) => (
            <button
              key={m.categoria}
              onClick={() => setActual(i)}
              aria-label={`Mensaje ${i + 1}: ${m.categoria}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === actual ? "w-4 bg-current" : "w-1 bg-current opacity-40 hover:opacity-70"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
