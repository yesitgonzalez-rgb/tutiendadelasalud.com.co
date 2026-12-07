import type { Metadata } from "next";
import Link from "next/link";
import CatalogoHogar from "@/components/green-fiber/CatalogoHogar";
import { productosHogar } from "@/data/green-fiber-hogar";

export const metadata: Metadata = {
  title: "Green Fiber · Hogar | Tu Tienda de la Salud",
  description:
    "Descubre nuevas formas de cuidar cada rincón de tu hogar con Green Fiber.",
};

export default function GreenFiberHogarPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <header className="bg-[#087D63] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-4 inline-block text-sm font-semibold text-white/80 hover:text-white"
          >
            ← Volver al inicio
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">
            Green Fiber · Hogar
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            Tu hogar merece sentirse bien.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">
            Descubre nuevas formas de cuidar cada rincón de tu hogar.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <CatalogoHogar productos={productosHogar} />
      </div>
    </div>
  );
}
