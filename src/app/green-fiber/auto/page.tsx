import type { Metadata } from "next";
import Link from "next/link";
import CatalogoHogar from "@/components/green-fiber/CatalogoHogar";
import { productosHogar } from "@/data/green-fiber-hogar";

export const metadata: Metadata = {
  title: "Green Fiber · Auto | Tu Tienda de la Salud",
  description:
    "Fibras Green Fiber Auto para el cuidado interior y exterior de tu vehículo.",
  alternates: { canonical: "/green-fiber/auto" },
};

export default function GreenFiberAutoPage() {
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
            Green Fiber · Auto
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            Tu vehículo también merece cuidado.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">
            Cuidado interior y exterior de tu vehículo.
          </p>
          <Link
            href="/green-fiber"
            className="mt-5 inline-block rounded-full border border-white/50 px-5 py-2 text-sm font-semibold hover:bg-white/10"
          >
            Ver todas las familias →
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <CatalogoHogar productos={productosHogar.filter((p) => p.categoria === "Auto")} />
      </div>
    </div>
  );
}
