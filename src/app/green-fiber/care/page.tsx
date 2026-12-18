import type { Metadata } from "next";
import Link from "next/link";
import CatalogoHogar from "@/components/green-fiber/CatalogoHogar";
import { productosHogar } from "@/data/green-fiber-hogar";

export const metadata: Metadata = {
  title: "Green Fiber · Care | Tu Tienda de la Salud",
  description:
    "Fibras Green Fiber Care para el cuidado de la piel del rostro y el cuerpo.",
  alternates: { canonical: "/green-fiber/care" },
};

export default function GreenFiberCarePage() {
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
            Green Fiber · Care
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            Ternura en cada contacto.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">
            Cuidado de la piel del rostro y el cuerpo.
          </p>
          <Link
            href="/green-fiber/hogar"
            className="mt-5 inline-block rounded-full border border-white/50 px-5 py-2 text-sm font-semibold hover:bg-white/10"
          >
            Ver Green Fiber Hogar →
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <CatalogoHogar productos={productosHogar.filter((p) => p.categoria === "Cuidado personal")} />
      </div>
    </div>
  );
}
