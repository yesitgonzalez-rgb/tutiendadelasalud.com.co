"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import TarjetaProducto from "./TarjetaProducto";
import FichaProducto from "./FichaProducto";
import type { Producto } from "@/data/green-fiber-hogar";

const CATEGORIAS = [
  "Cocina",
  "Manoplas",
  "Pisos y superficies",
  "Cristales, gafas y pantallas",
  "Kits",
  "Mopas",
  "Auto",
  "Mascotas",
  "Cuidado personal",
];

export default function CatalogoHogar({ productos }: { productos: Producto[] }) {
  const [abierto, setAbierto] = useState<Producto | null>(null);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [abierto]);

  return (
    <>
      <div className="space-y-16">
        {CATEGORIAS.map((cat) => {
          const lista = productos.filter((p) => p.categoria === cat);
          if (lista.length === 0) return null;
          return (
            <section key={cat} id={cat.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-28">
              <h2 className="mb-6 font-display text-2xl font-bold text-[#087D63]">
                {cat}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {lista.map((p) => (
                  <TarjetaProducto key={p.id} p={p} onVer={() => setAbierto(p)} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {abierto && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-6"
          onClick={() => setAbierto(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${abierto.nombre} ${abierto.codigo}`}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-5xl rounded-3xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setAbierto(null)}
              aria-label="Cerrar"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F6F9] text-[#1B3A7A] hover:bg-gray-200"
            >
              <X size={20} />
            </button>
            <FichaProducto p={abierto} />
          </div>
        </div>
      )}
    </>
  );
}
