"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const WA = "https://wa.me/573203358826";

const slides = [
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
  {
    desktop: "/images/slider-2-desktop.png",
    mobile: "/images/slider-2-mobile.png",
    alt: "Colágeno — Nutrición y Belleza",
    waMsg: "Hola Yesit! Vi el Colágeno en tu tienda. ¿Me cuentas los beneficios? 💊",
  },
  {
    desktop: "/images/slider-bienestar.png",
    mobile: "/images/slider-bienestar.png",
    alt: "Tu bienestar, en armonía con la vida — Tu Tienda de la Salud",
    waMsg: "Hola Yesit! Vi tu banner de bienestar en armonía con la vida 🌿 Quiero conocer tus productos.",
  },
];

export default function BannerSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 280);
  }, [animating]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const slide = slides[current] ?? slides[0];

  return (
    <section className="relative w-full overflow-hidden bg-gray-100" aria-label="Banner promocional">

      {/* Imagen */}
      <div
        className={`relative w-full transition-opacity duration-300 ${animating ? "opacity-0" : "opacity-100"}`}
      >
        <a
          href={`${WA}?text=${encodeURIComponent(slide.waMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full"
        >
          {/* Desktop */}
          <Image
            src={slide.desktop}
            alt={slide.alt}
            width={1440}
            height={500}
            priority={current === 0}
            className="w-full h-auto hidden md:block"
            sizes="100vw"
          />
          {/* Móvil */}
          <Image
            src={slide.mobile}
            alt={slide.alt}
            width={750}
            height={500}
            priority={current === 0}
            className="w-full h-auto block md:hidden"
            sizes="100vw"
          />
        </a>
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-6 h-2 bg-white shadow" : "w-2 h-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Flechas */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        aria-label="Anterior"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/70 backdrop-blur-sm text-gray-700 flex items-center justify-center hover:bg-white transition-all z-10 shadow-md text-xl font-light"
      >
        ‹
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        aria-label="Siguiente"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/70 backdrop-blur-sm text-gray-700 flex items-center justify-center hover:bg-white transition-all z-10 shadow-md text-xl font-light"
      >
        ›
      </button>
    </section>
  );
}
