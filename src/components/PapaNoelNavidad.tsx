"use client";

import { useEffect, useRef, useState } from "react";
import { CICLO } from "@/data/papa-noel-ciclo";

/** Interruptor de temporada: en `false` la franja navideña desaparece del Home. */
const MOSTRAR_NAVIDAD = true;

// Coordenadas de la ilustración original, de la que salen todas las piezas.
const CAJA = { x: 270, y: 50, w: 760, h: 700 };
const CADERA = { rear: "400 478", front: "508 478" };
const TOBILLO = { rear: "350 610", front: "533 600" };
const DURACION_PASO = 1.15; // segundos por ciclo
const VELOCIDAD = 200.8; // píxeles de la ilustración por segundo
const DURACION_SALUDO = 0.8;
const MUSICA = "/audio/navidad.wav"; // melodía original, en bucle

const ruta = (pieza: string) => `/images/navidad/papa-noel-${pieza}.webp`;
const PIEZAS = ["rear-boot", "rear-upper", "front-boot", "front-upper", "body", "hand"];

function Pieza({ nombre }: { nombre: string }) {
  return <image href={ruta(nombre)} x={CAJA.x} y={CAJA.y} width={CAJA.w} height={CAJA.h} />;
}

/** La música nunca arranca sola: solo con el botón, y calla si la franja no se ve. */
function BotonMusica({ franja }: { franja: React.RefObject<HTMLDivElement | null> }) {
  const [sonando, setSonando] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const zona = franja.current;
    const ctx = audio.current;
    if (!sonando || !zona || !ctx) {
      ctx?.suspend();
      return;
    }
    let enVista = true;
    const ajustar = () => {
      if (enVista && !document.hidden) ctx.resume();
      else ctx.suspend();
    };
    const observador = new IntersectionObserver(([entrada]) => {
      enVista = entrada.isIntersecting;
      ajustar();
    });
    observador.observe(zona);
    document.addEventListener("visibilitychange", ajustar);
    return () => {
      observador.disconnect();
      document.removeEventListener("visibilitychange", ajustar);
    };
  }, [sonando, franja]);

  useEffect(() => () => void audio.current?.close(), []);

  // El navegador exige crear y reanudar el audio dentro del toque del visitante.
  const alternar = () => {
    if (sonando) {
      setSonando(false);
      return;
    }
    if (!audio.current) {
      const ctx = new AudioContext();
      audio.current = ctx;
      fetch(MUSICA)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.arrayBuffer();
        })
        .then((datos) => ctx.decodeAudioData(datos))
        .then((pista) => {
          const fuente = ctx.createBufferSource();
          fuente.buffer = pista;
          fuente.loop = true;
          fuente.connect(ctx.destination);
          fuente.start();
        })
        .catch(() => {
          // Si la descarga falla, el botón vuelve a quedar listo para reintentar.
          audio.current = null;
          ctx.close();
          setSonando(false);
        });
    }
    audio.current.resume();
    setSonando(true);
  };

  const texto = sonando ? "Silenciar la música navideña" : "Activar la música navideña";

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={texto}
      title={texto}
      className="absolute right-2 top-2 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#9b1c1c]/30 bg-white text-[#9b1c1c] shadow-sm transition-colors hover:bg-[#9b1c1c] hover:text-white sm:right-4 sm:h-10 sm:w-10"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {sonando ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m16 9 6 6m0-6-6 6" />}
      </svg>
    </button>
  );
}

export default function PapaNoelNavidad() {
  const franja = useRef<HTMLDivElement>(null);
  const caminante = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zona = franja.current;
    const walker = caminante.current;
    if (!zona || !walker || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const q = (s: string) => walker.querySelector(`[data-p="${s}"]`)!;
    const piernas = (["rear", "front"] as const).map((n) => ({
      n,
      alto: q(`${n}-y`),
      cadera: q(`${n}-hip`),
      bota: q(`${n}-boot`),
    }));
    const torso = q("top");
    const mano = q("hand");

    let t = 0;
    let x = zona.clientWidth * 0.12;
    let antes: number | null = null;
    let cuadro = 0;
    let activo = true;

    const dibujar = () => {
      const pos = ((t / DURACION_PASO) % 1) * CICLO.length;
      const i = Math.floor(pos);
      const u = pos - i;
      const a = CICLO[i % CICLO.length];
      const b = CICLO[(i + 1) % CICLO.length];
      const mezcla = (p: number, s: number) => p + (s - p) * u;
      piernas.forEach(({ n, alto, cadera, bota }, k) => {
        const pa = a[k] as number[];
        const pb = b[k] as number[];
        alto.setAttribute("transform", `translate(0 ${mezcla(pa[2], pb[2])})`);
        cadera.setAttribute("transform", `rotate(${-mezcla(pa[0], pb[0])} ${CADERA[n]})`);
        bota.setAttribute("transform", `rotate(${-mezcla(pa[1], pb[1])} ${TOBILLO[n]})`);
      });
      torso.setAttribute("transform", `translate(0 ${mezcla(a[2], b[2])})`);
      // Saludo de desfile: la mano va de lado a lado desde la muñeca.
      const s = Math.sin((t * 2 * Math.PI) / DURACION_SALUDO);
      mano.setAttribute("transform", `rotate(${14 * Math.sign(s) * Math.pow(Math.abs(s), 0.8)} 597 214)`);
    };

    const paso = (ahora: number) => {
      const dt = antes === null ? 0 : Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      const ancho = walker.offsetWidth;
      t += dt;
      x += VELOCIDAD * (walker.offsetHeight / CAJA.h) * dt;
      if (x > zona.clientWidth + ancho * 0.6) x = -ancho * 1.3; // sale, hace una pausa y vuelve
      dibujar();
      walker.style.transform = `translateX(${x}px)`;
      if (activo) cuadro = requestAnimationFrame(paso);
    };

    walker.style.transform = `translateX(${x}px)`;
    // Solo se anima mientras la franja está en pantalla.
    const observador = new IntersectionObserver(([entrada]) => {
      cancelAnimationFrame(cuadro);
      activo = entrada.isIntersecting;
      antes = null;
      if (activo) cuadro = requestAnimationFrame(paso);
    });
    observador.observe(zona);

    return () => {
      activo = false;
      cancelAnimationFrame(cuadro);
      observador.disconnect();
    };
  }, []);

  if (!MOSTRAR_NAVIDAD) return null;

  return (
    <div
      ref={franja}
      className="relative h-[174px] overflow-hidden border-b border-gray-200 bg-linear-to-b from-[#eef5ff] to-white sm:h-[246px]"
    >
      <p className="px-12 pt-3 text-center font-display text-[15px] font-bold leading-tight text-[#9b1c1c] sm:text-2xl">
        ¡Feliz Navidad les desea Tu Tienda de la Salud!
      </p>

      <BotonMusica franja={franja} />

      <div
        ref={caminante}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-0 h-[118px] will-change-transform motion-reduce:hidden sm:h-[190px]"
      >
        <svg viewBox={`${CAJA.x} ${CAJA.y} ${CAJA.w} ${CAJA.h}`} className="block h-full w-auto overflow-visible">
          {(["rear", "front"] as const).map((n) => (
            <g key={n} data-p={`${n}-y`}>
              <g data-p={`${n}-hip`}>
                <g data-p={`${n}-boot`}>
                  <Pieza nombre={`${n}-boot`} />
                </g>
                <Pieza nombre={`${n}-upper`} />
              </g>
            </g>
          ))}
          <g data-p="top">
            <Pieza nombre="body" />
            <g data-p="hand">
              <Pieza nombre="hand" />
            </g>
          </g>
        </svg>
      </div>

      {/* Versión quieta para quienes desactivan las animaciones. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ruta("quieto")}
        alt=""
        loading="lazy"
        className="absolute bottom-1 left-1/2 hidden h-[118px] w-auto -translate-x-1/2 motion-reduce:block sm:h-[190px]"
      />

      {/* Precarga de las piezas para que el personaje aparezca completo. */}
      {PIEZAS.map((p) => (
        <link key={p} rel="preload" as="image" href={ruta(p)} />
      ))}
    </div>
  );
}
