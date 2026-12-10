"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";
import GaleriaProducto from "./GaleriaProducto";
import SelectorColor from "./SelectorColor";
import { MOSTRAR_PRECIOS, formatoPrecio, type Producto } from "@/data/green-fiber-hogar";

export default function FichaProducto({ p }: { p: Producto }) {
  const [color, setColor] = useState(p.colores[0]);

  return (
    <article className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-10">
      <GaleriaProducto medios={p.galeria} />

      <div className="flex flex-col">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#087D63]">
          Green Fiber · {p.etiqueta ?? p.categoria}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#1B3A7A] sm:text-3xl">
          {p.nombre} <span className="text-[#087D63]">{p.codigo}</span>
        </h3>
        <p className="mt-1 text-[#5A6478]">{p.resumen}</p>

        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          {p.medida && (
            <div>
              <dt className="text-[#6B7280]">Medida</dt>
              <dd className="font-semibold text-[#1B3A7A]">{p.medida}</dd>
            </div>
          )}
          {p.colores.length > 0 && (
            <div>
              <dt className="text-[#6B7280]">Color</dt>
              <dd className="font-semibold text-[#1B3A7A]">{p.colores.join(", ")}</dd>
            </div>
          )}
          {MOSTRAR_PRECIOS && p.precio != null && (
            <div>
              <dt className="text-[#6B7280]">Precio</dt>
              <dd className="font-semibold text-[#1B3A7A]">{formatoPrecio(p.precio)} COP</dd>
            </div>
          )}
        </dl>

        <div className="mt-5 space-y-3 leading-relaxed text-[#374151]">
          {p.descripcion.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>

        {p.propiedades && (
          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-[#1B3A7A]">
              Propiedades (escala de 10 puntos)
            </p>
            <ul className="space-y-2">
              {p.propiedades.map((x) => (
                <li key={x.etiqueta} className="flex items-center gap-3 text-sm">
                  <span className="w-24 text-[#5A6478]">{x.etiqueta}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#DDF5EA]">
                    <span
                      className="block h-full rounded-full bg-[#087D63]"
                      style={{ width: `${(x.valor / x.max) * 100}%` }}
                    />
                  </span>
                  <span className="w-10 text-right font-semibold text-[#1B3A7A]">
                    {x.valor}/{x.max}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul className="mt-5 space-y-1.5 text-sm text-[#374151]">
          {p.caracteristicas.map((c) => (
            <li key={c} className="flex gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-[#087D63]" />
              {c}
            </li>
          ))}
        </ul>

        {p.uso && (
          <p className="mt-5 rounded-xl bg-[#F4F6F9] px-4 py-3 text-sm text-[#374151]">
            <span className="font-semibold text-[#1B3A7A]">Uso: </span>
            {p.uso}
          </p>
        )}

        {p.colores.length > 1 && (
          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-[#1B3A7A]">Elige el color</p>
            <SelectorColor colores={p.colores} valor={color} onChange={setColor} />
          </div>
        )}

        <div className="mt-6 max-w-xs">
          {p.agotado ? (
            <p className="rounded-xl bg-gray-100 py-3 text-center text-sm font-bold text-[#B91C1C]">
              Agotado
            </p>
          ) : (
            <AddToCartButton
              name={color ? `${p.nombre} ${p.codigo} (${color.toLowerCase()})` : `${p.nombre} ${p.codigo}`}
              category={`Green Fiber · ${p.etiqueta ?? p.categoria}`}
              img={p.galeria[0].tipo === "video" ? p.galeria[0].poster : p.galeria[0].src}
            />
          )}
        </div>
      </div>
    </article>
  );
}
