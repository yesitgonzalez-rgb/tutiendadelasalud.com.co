"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { MedioGaleria } from "@/data/green-fiber-hogar";

/**
 * Galería patrón de las fichas Green Fiber.
 * - Fotos e infografías: cuadradas 1:1, se muestran completas (sin recortar ni estirar).
 * - Video: conserva su proporción (16:9 u 9:16) dentro del visor, con portada;
 *   solo se reproduce al seleccionarlo.
 * El visor es siempre cuadrado, así la página no salta al cambiar de medio.
 */
type Video = Extract<MedioGaleria, { tipo: "video" }>;

const ORDEN = { foto: 0, infografia: 1, video: 2 } as const;

/** Visor vertical independiente (9:16): portada y reproducción al seleccionarlo. */
function VisorVertical({ v }: { v: Video }) {
  const [on, setOn] = useState(false);
  return (
    <div className="mt-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#087D63]">
        Video
      </p>
      <div className="relative aspect-[9/16] w-full max-w-[240px] overflow-hidden rounded-2xl border border-gray-100 bg-black">
        {on ? (
          <video
            src={v.src}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 h-full w-full object-contain"
          />
        ) : (
          <button
            type="button"
            onClick={() => setOn(true)}
            aria-label={`Reproducir video: ${v.alt}`}
            className="group absolute inset-0"
          >
            <Image src={v.poster} alt={v.alt} fill sizes="240px" className="object-contain" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#087D63] text-white shadow-lg transition-transform group-hover:scale-105">
                <Play size={24} className="ml-1" fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Orden de la galería: fotos → infografía comercial → video horizontal (justo después
 * de la imagen comercial). Los videos verticales van en un visor 9:16 aparte, debajo.
 */
export default function GaleriaProducto({ medios: todos }: { medios: MedioGaleria[] }) {
  const verticales = todos.filter(
    (x): x is Video => x.tipo === "video" && x.proporcion === "9:16",
  );
  const medios = todos
    .filter((x) => !(x.tipo === "video" && x.proporcion === "9:16"))
    .sort((a, b) => ORDEN[a.tipo] - ORDEN[b.tipo]);
  const [actual, setActual] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(false);
  const m = medios[actual];

  const elegir = (i: number) => {
    setActual(i);
    setReproduciendo(false);
  };

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-gray-100 bg-[#F4F6F9]">
        {m.tipo === "video" ? (
          reproduciendo ? (
            <video
              key={m.src}
              src={m.src}
              controls
              autoPlay
              playsInline
              className="absolute inset-0 h-full w-full object-contain bg-black"
            />
          ) : (
            <button
              type="button"
              onClick={() => setReproduciendo(true)}
              aria-label={`Reproducir video: ${m.alt}`}
              className="group absolute inset-0"
            >
              <Image
                src={m.poster}
                alt={m.alt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-contain"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#087D63] text-white shadow-lg transition-transform group-hover:scale-105">
                  <Play size={26} className="ml-1" fill="currentColor" />
                </span>
              </span>
            </button>
          )
        ) : (
          <Image
            key={m.src}
            src={m.src}
            alt={m.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-contain"
            priority={actual === 0}
          />
        )}
      </div>

      {medios.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {medios.map((x, i) => (
            <button
              key={x.src}
              type="button"
              onClick={() => elegir(i)}
              aria-label={`Ver ${x.tipo === "video" ? "video" : x.tipo === "infografia" ? "infografía" : "foto"} ${i + 1}`}
              aria-current={i === actual}
              className={`relative shrink-0 overflow-hidden rounded-xl border-2 bg-[#F4F6F9] transition-colors ${
                x.tipo === "video" ? "h-16 w-28" : "h-16 w-16"
              } ${i === actual ? "border-[#087D63]" : "border-transparent hover:border-gray-300"}`}
            >
              <Image
                src={x.tipo === "video" ? x.poster : x.src}
                alt=""
                fill
                sizes="112px"
                className="object-contain"
              />
              {x.tipo === "video" && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-white">
                  <Play size={18} fill="currentColor" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {verticales.map((v) => (
        <VisorVertical key={v.src} v={v} />
      ))}
    </div>
  );
}
