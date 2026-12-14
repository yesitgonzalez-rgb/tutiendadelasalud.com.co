"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

const WA = "https://wa.me/573203358826";

export type Slide = {
  desktop: string;
  mobile: string;
  alt: string;
  waMsg?: string;
  /** Enlace interno; si no hay, el banner abre WhatsApp con `waMsg`. */
  href?: string;
  /** Con texto pegado a los lados: en pantallas angostas no se le ponen flechas encima. */
  bordesConTexto?: boolean;
};

const slidesHome: Slide[] = [
  {
    desktop: "/images/green-fiber/inicio/banner-cambios.webp",
    mobile: "/images/green-fiber/inicio/banner-cambios.webp",
    alt: "Green Fiber, pequeños cambios que trascienden generaciones. Genera ingresos adicionales: ¡Únete hoy!",
    waMsg: "Hola Yesit! Vi el banner Green Fiber y quiero saber cómo unirme.",
    bordesConTexto: true,
  },
  {
    desktop: "/images/slider-familia-leyendo.webp",
    mobile: "/images/slider-familia-leyendo.webp",
    alt: "Familia disfrutando en un hogar luminoso — Tu Tienda de la Salud, Bienestar Integral",
    waMsg: "Hola Yesit! Vi tu banner de la familia en casa 🏡 Quiero conocer tus productos de bienestar integral.",
  },
  {
    desktop: "/images/slider-navidad.webp",
    mobile: "/images/slider-navidad.webp",
    alt: "Una Navidad para vivir con Salud y Bienestar — Tu Tienda de la Salud",
    waMsg: "Hola Yesit! Vi tu banner de Navidad 🎄 Quiero conocer tus productos de salud y bienestar.",
  },
  {
    desktop: "/images/slider-stemrenu.webp",
    mobile: "/images/slider-stemrenu-mobile.webp",
    alt: "StemRenu — Activador de células madre",
    waMsg: "Hola Yesit! Vi el banner de StemRenu y quiero más información. 🌿",
  },
  {
    desktop: "/images/slider-planeta.png",
    mobile: "/images/slider-planeta-mobile.png",
    alt: "Cuidemos juntos nuestro planeta — Por una vida saludable y un planeta en armonía",
    waMsg: "Hola Yesit! Vi tu banner 'Cuidemos juntos nuestro planeta' 🌍 Quiero conocer tus productos naturales. 🌿",
  },
];

const DURACION = 800; // ms de cada desplazamiento
const PAUSA = 6000; // ms entre banners

// Proporción real (ancho / alto) de cada imagen: el alto del banner se ajusta suavemente, sin recortar nada.
const proporcionDesktop = (s: Slide) =>
  s.desktop.includes("stemrenu") ? 2.878 : s.desktop.includes("planeta") ? 2.981 : 3.0;

type Props = {
  slides?: Slide[];
  /** Para banners con texto en los bordes: en pantallas angostas quedan solo los puntos. */
  flechasSoloEscritorio?: boolean;
};

export default function BannerSlider({ slides = slidesHome, flechasSoloEscritorio = false }: Props) {
  const N = slides.length;
  // Pista con una copia del primer banner al final: permite rotar siempre hacia adelante sin saltos.
  const [idx, setIdx] = useState(0);
  const [conTransicion, setConTransicion] = useState(true);
  // El alto sigue al banner que se está mostrando; cambia a mitad del desplazamiento.
  const [altoIdx, setAltoIdx] = useState(0);
  const ocupado = useRef(false);
  const pausado = useRef(false);

  const mover = useCallback((destino: number) => {
    setConTransicion(true);
    setIdx(destino);
    ocupado.current = true;
    setTimeout(() => setAltoIdx(destino % N), DURACION / 2);
    setTimeout(() => {
      if (destino >= N) {
        // Llegó a la copia del primero: vuelve al primero real sin animación (no se nota).
        setConTransicion(false);
        setIdx(0);
        setAltoIdx(0);
      }
      ocupado.current = false;
    }, DURACION + 40);
  }, [N]);

  const siguiente = useCallback(() => {
    if (ocupado.current) return;
    mover(idx + 1);
  }, [idx, mover]);

  const anterior = useCallback(() => {
    if (ocupado.current) return;
    if (idx === 0) {
      // Desde el primero, salta sin animación a la copia del final y retrocede desde ahí.
      setConTransicion(false);
      setIdx(N);
      setAltoIdx(N - 1);
      ocupado.current = true;
      setTimeout(() => {
        ocupado.current = false;
        mover(N - 1);
      }, 60);
    } else {
      mover(idx - 1);
    }
  }, [idx, mover, N]);

  const irA = useCallback((i: number) => {
    if (ocupado.current || i === idx % N) return;
    mover(i);
  }, [idx, mover, N]);

  useEffect(() => {
    const t = setInterval(() => {
      if (!pausado.current && !document.hidden) siguiente();
    }, PAUSA);
    return () => clearInterval(t);
  }, [siguiente]);

  const actual = idx % N;
  const flecha = flechasSoloEscritorio || slides[actual].bordesConTexto ? "hidden lg:flex" : "flex";
  const base = slides[altoIdx];
  const pistaSlides = [...slides, slides[0]];

  return (
    <section
      className="relative w-full overflow-hidden bg-gray-100"
      aria-label="Banner promocional"
      onMouseEnter={() => (pausado.current = true)}
      onMouseLeave={() => (pausado.current = false)}
    >
      {/* Alto del banner = alto de la imagen actual (cambia con suavidad) */}
      <div
        className="relative w-full h-0 pb-[var(--pm)] md:pb-[var(--pd)]"
        style={{
          ["--pd" as string]: `${100 / proporcionDesktop(base)}%`,
          ["--pm" as string]: `${100 / (base.mobile === base.desktop ? proporcionDesktop(base) : 1.5)}%`,
        }}
      >
        <div
          className={`absolute inset-0 flex ${conTransicion ? "transition-transform ease-in-out motion-reduce:transition-none" : ""}`}
          style={{ transform: `translateX(-${idx * 100}%)`, transitionDuration: `${DURACION}ms` }}
        >
          {pistaSlides.map((slide, i) => (
            <a
              key={i}
              href={slide.href ?? `${WA}?text=${encodeURIComponent(slide.waMsg ?? "")}`}
              target={slide.href ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="block h-full w-full shrink-0"
              aria-hidden={i === N ? true : undefined}
              tabIndex={i === N ? -1 : undefined}
            >
              {/* Desktop */}
              <Image
                src={slide.desktop}
                alt={i === N ? "" : slide.alt}
                width={1440}
                height={500}
                priority={i === 0}
                className="hidden h-auto w-full md:block"
                sizes="100vw"
              />
              {/* Móvil */}
              <Image
                src={slide.mobile}
                alt={i === N ? "" : slide.alt}
                width={750}
                height={500}
                priority={i === 0}
                className="block h-auto w-full md:hidden"
                sizes="100vw"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => irA(i)}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === actual ? "h-2 w-6 bg-white shadow" : "h-2 w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Flechas */}
      <button
        onClick={anterior}
        aria-label="Anterior"
        className={`${flecha} absolute left-3 top-1/2 z-10 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-xl font-light text-gray-700 shadow-md backdrop-blur-sm transition-all hover:bg-white sm:h-11 sm:w-11`}
      >
        ‹
      </button>
      <button
        onClick={siguiente}
        aria-label="Siguiente"
        className={`${flecha} absolute right-3 top-1/2 z-10 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-xl font-light text-gray-700 shadow-md backdrop-blur-sm transition-all hover:bg-white sm:h-11 sm:w-11`}
      >
        ›
      </button>
    </section>
  );
}
