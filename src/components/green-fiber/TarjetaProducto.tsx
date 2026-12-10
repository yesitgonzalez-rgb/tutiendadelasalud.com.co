"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, MessageCircle, Play } from "lucide-react";
import { useCart } from "@/context/CartContext";
import SelectorColor from "./SelectorColor";
import { MOSTRAR_PRECIOS, formatoPrecio, type Producto } from "@/data/green-fiber-hogar";

/** Tarjeta resumida, con la misma estructura de las tarjetas de la tienda. */
export default function TarjetaProducto({
  p,
  onVer,
}: {
  p: Producto;
  onVer: () => void;
}) {
  const { addItem } = useCart();
  // Portada: la pieza gráfica comercial (infografía) si existe; si no, la primera imagen.
  const primera = p.galeria[0];
  const imgCarrito = primera.tipo === "video" ? primera.poster : primera.src; // foto limpia, para el carrito
  const portada = p.galeria.find((m) => m.tipo === "infografia") ?? primera;
  const img = portada.tipo === "video" ? portada.poster : portada.src;
  const tieneVideo = p.galeria.some((m) => m.tipo === "video");
  const nombreCompleto = `${p.nombre} ${p.codigo}`;
  const [color, setColor] = useState(p.colores[0]);
  const variosColores = p.colores.length > 1;
  const nombrePedido = variosColores && color ? `${nombreCompleto} (${color.toLowerCase()})` : nombreCompleto;

  return (
    <div id={p.id} className="group flex scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_6px_22px_rgba(27,58,122,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#087D63]/40 hover:shadow-[0_20px_48px_rgba(8,125,99,0.15)]">
      {/* Imagen 1:1, completa (sin recortar) */}
      <button
        type="button"
        onClick={onVer}
        aria-label={`Ver detalle de ${nombreCompleto}`}
        className="relative aspect-square w-full flex-shrink-0 overflow-hidden border-b border-gray-100 bg-white"
      >
        <Image
          src={img}
          alt={portada.alt}
          fill
          className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {p.agotado && (
          <span className="absolute left-3 top-3 rounded-full bg-[#B91C1C] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white shadow">
            Agotado
          </span>
        )}
        {tieneVideo && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#C8102E] px-3 py-1.5 text-xs font-bold text-white shadow">{/* rojo navideño; el verde original es #087D63 */}
            <Play size={12} fill="currentColor" /> Ver video
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <span className="mb-1 text-[10px] font-extrabold uppercase tracking-widest text-[#087D63]">
          {p.etiqueta ?? p.categoria} · {p.codigo}
        </span>
        <h3 className="mb-1 font-display text-lg font-bold leading-snug text-[#1B3A7A]">
          {p.nombre}
        </h3>
        <p className="mb-4 text-xs leading-relaxed text-[#6B7280]">{p.resumen}</p>

        <ul className="mb-4 flex-1 space-y-1">
          {p.destacados.map((d) => (
            <li key={d} className="flex items-start gap-2 text-xs text-[#374151]">
              <span className="mt-0.5 flex-shrink-0 text-[#087D63]">▸</span>
              {d}
            </li>
          ))}
        </ul>

        <p className="mb-3 text-[11px] text-[#6B7280]">
          {[p.medida, variosColores ? "Elige el color:" : p.colores[0]].filter(Boolean).join(" · ")}
        </p>
        {variosColores && (
          <div className="mb-3">
            <SelectorColor colores={p.colores} valor={color} onChange={setColor} />
          </div>
        )}

        {MOSTRAR_PRECIOS && p.precio != null && (
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-gray-200 bg-[#F4F6F9] px-3 py-2">
            <span className="text-sm font-extrabold text-[#087D63]">✦</span>
            <span className="text-sm font-extrabold text-[#1B3A7A]">{formatoPrecio(p.precio)}</span>
            <span className="text-xs text-[#6B7280]">COP</span>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2">
          {p.agotado ? (
            <p className="flex w-full items-center justify-center rounded-xl bg-gray-100 py-2.5 text-sm font-bold text-[#B91C1C]">
              Agotado
            </p>
          ) : (
          <button
            onPointerDown={() =>
              addItem({ name: nombrePedido, category: `Green Fiber · ${p.etiqueta ?? p.categoria}`, img: imgCarrito })
            }
            style={{ touchAction: "manipulation" }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087D63] py-2.5 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#0a9677] hover:shadow-[0_6px_20px_rgba(8,125,99,0.45)]"
          >
            <ShoppingCart size={15} />
            Agregar al carrito
          </button>
          )}
          <button
            type="button"
            onClick={onVer}
            className="flex w-full items-center justify-center rounded-xl border border-gray-200 py-2 text-xs font-medium text-[#374151] transition-colors hover:border-[#087D63]/50 hover:text-[#087D63]"
          >
            Ver detalle
          </button>
          <a
            href={`https://wa.me/573203358826?text=${encodeURIComponent(
              `Hola Yesit! Me interesa el ${nombrePedido} de Green Fiber. ¿Me das más información? 🌿`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-2 text-xs font-medium text-[#6B7280] transition-colors hover:border-[#087D63]/50 hover:text-[#087D63]"
          >
            <MessageCircle size={13} />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
