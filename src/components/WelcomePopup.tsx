"use client";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

// Descuento de bienvenida: pieza «Relanzamiento Green Fiber».
// El descuento no lo calcula la página: lo aplica el asesor al confirmar el pedido por WhatsApp.
const IMAGEN = "/images/popup/relanzamiento-350.webp";
const ANCHO = 1536;
const ALTO = 1024;
const WA_URL = "https://wa.me/573203358826";
const WA_MENSAJE =
  "Hola, estoy interesado(a) en aprovechar el 20 % de descuento de mi primera compra online en Tu Tienda de la Salud. Quisiera consultar disponibilidad de productos y condiciones de la promoción.";

const RETRASO_MS = 2000;
const SIETE_DIAS_MS = 7 * 24 * 60 * 60 * 1000;
const CLAVE_CIERRE = "popup-20-cerrado-hasta";
const CLAVE_SESION = "popup-20-visto";

type Zona = { x: number; y: number; w: number; h: number };

// Zonas de la pieza donde ya están dibujados los controles (en píxeles de 1536 × 1024).
const ZONAS: Record<"cerrar" | "descuento" | "ahoraNo", Zona> = {
  cerrar: { x: 1430, y: 12, w: 92, h: 86 },
  descuento: { x: 755, y: 735, w: 710, h: 107 },
  ahoraNo: { x: 975, y: 852, w: 297, h: 50 },
};

// Celulares: la misma pieza en dos recortes apilados, para que el texto siga legible.
const CABECERA: Zona = { x: 0, y: 0, w: 740, h: 410 };
const OFERTA: Zona = { x: 742, y: 12, w: 794, h: 893 };

const porcentaje = (z: Zona, v: Zona) => ({
  left: `${((z.x - v.x) / v.w) * 100}%`,
  top: `${((z.y - v.y) / v.h) * 100}%`,
  width: `${(z.w / v.w) * 100}%`,
  height: `${(z.h / v.h) * 100}%`,
});

/** Muestra el recorte `v` de la pieza a todo el ancho del contenedor. */
function Recorte({ v, children }: { v: Zona; children?: React.ReactNode }) {
  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio: `${v.w} / ${v.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={IMAGEN}
        alt=""
        draggable={false}
        className="absolute max-w-none select-none"
        style={{
          width: `${(ANCHO / v.w) * 100}%`,
          left: `${-(v.x / v.w) * 100}%`,
          top: `${-(v.y / v.h) * 100}%`,
        }}
      />
      {children}
    </div>
  );
}

const ENFOQUE =
  "absolute block rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087D63]";

export default function WelcomePopup() {
  const ruta = usePathname();
  const { isOpen: carritoAbierto } = useCart();
  const [abierto, setAbierto] = useState(false);
  const [visible, setVisible] = useState(false);
  const cuadroRef = useRef<HTMLDivElement>(null);
  const antesRef = useRef<HTMLElement | null>(null);

  const enRutaPermitida = !ruta.startsWith("/green-fiber") && !ruta.startsWith("/privacidad");

  // Aparece a los 2 s, salvo que ya se haya cerrado hace menos de 7 días o ya se mostrara en esta sesión.
  useEffect(() => {
    if (!enRutaPermitida) return;
    const t = setTimeout(() => {
      try {
        if (Number(localStorage.getItem(CLAVE_CIERRE)) > Date.now()) return;
        if (sessionStorage.getItem(CLAVE_SESION)) return;
      } catch {
        // Sin almacenamiento (modo privado): se muestra una vez por visita a la página.
      }
      // No se interpone si el buscador está abierto (el carrito se controla más abajo).
      if (document.querySelector('[role="dialog"][aria-label="Buscar productos"]')) return;
      try {
        sessionStorage.setItem(CLAVE_SESION, "1");
      } catch {}
      antesRef.current = document.activeElement as HTMLElement | null;
      setAbierto(true);
    }, RETRASO_MS);
    return () => clearTimeout(t);
  }, [enRutaPermitida]);

  const cerrar = useCallback(() => {
    try {
      localStorage.setItem(CLAVE_CIERRE, String(Date.now() + SIETE_DIAS_MS));
    } catch {}
    setVisible(false);
    setAbierto(false);
    antesRef.current?.focus?.();
  }, []);

  // Entrada suave, bloqueo del fondo, Escape y foco dentro de la ventana.
  useEffect(() => {
    if (!abierto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => {
      setVisible(true);
      [...(cuadroRef.current?.querySelectorAll<HTMLElement>("[data-inicio]") ?? [])]
        .find((el) => el.offsetParent !== null)
        ?.focus();
    });
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && cerrar();
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [abierto, cerrar]);

  const atraparTab = (e: KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const items = [...(cuadroRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter(
      (el) => el.offsetParent !== null,
    );
    if (!items.length) return;
    const primero = items[0];
    const ultimo = items[items.length - 1];
    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  };

  if (!abierto || carritoAbierto || !enRutaPermitida) return null;

  const controles = (v: Zona, inicio: boolean) => (
    <>
      <button type="button" onClick={cerrar} aria-label="Cerrar" className={ENFOQUE} style={porcentaje(ZONAS.cerrar, v)} />
      <Link
        href="/green-fiber"
        onClick={cerrar}
        aria-label="Quiero mi descuento: ir a Green Fiber"
        data-inicio={inicio ? "" : undefined}
        className={ENFOQUE}
        style={porcentaje(ZONAS.descuento, v)}
      />
      <button type="button" onClick={cerrar} aria-label="Ahora no, gracias" className={ENFOQUE} style={porcentaje(ZONAS.ahoraNo, v)} />
    </>
  );

  return (
    <div
      className={`fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-[#0d2452]/70 p-3 transition-opacity duration-300 motion-reduce:transition-none ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={cerrar}
    >
      <div
        ref={cuadroRef}
        role="dialog"
        aria-modal="true"
        aria-label="Relanzamiento Green Fiber: 20 % de descuento"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={atraparTab}
        className={`my-auto w-[min(92vw,420px)] overflow-hidden rounded-3xl bg-white shadow-2xl transition-transform duration-300 motion-reduce:transition-none sm:w-[min(92vw,880px,calc((100dvh-170px)*1.5))] ${
          visible ? "scale-100" : "scale-95"
        }`}
      >
        {/* Escritorio y tableta: la pieza completa */}
        <div className="hidden sm:block">
          <Recorte v={{ x: 0, y: 0, w: ANCHO, h: ALTO }}>{controles({ x: 0, y: 0, w: ANCHO, h: ALTO }, true)}</Recorte>
        </div>

        {/* Celulares: dos recortes de la misma pieza, apilados */}
        <div className="sm:hidden">
          <Recorte v={CABECERA} />
          <Recorte v={OFERTA}>{controles(OFERTA, true)}</Recorte>
        </div>

        <div className="flex flex-col gap-3 bg-white px-4 py-3 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
          <a
            href={`${WA_URL}?text=${encodeURIComponent(WA_MENSAJE)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={cerrar}
            className="flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1ebe5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087D63]"
          >
            <MessageCircle size={18} />
            CONSULTAR POR WHATSAPP
          </a>
          <p className="text-[11px] leading-snug text-[#5A6478] sm:text-xs">
            Beneficio para la primera compra realizada por la página web. La disponibilidad de los productos está sujeta al
            inventario existente; seleccionar y sumar productos no garantiza disponibilidad inmediata. El pedido y el
            descuento se confirman por WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
