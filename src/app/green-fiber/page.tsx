import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BannerSlider, { type Slide } from "@/components/BannerSlider";

export const metadata: Metadata = {
  title: "Green Fiber | Tu Tienda de la Salud",
  description: "Conoce las familias Green Fiber: Home, Care, Auto y Mop.",
  alternates: { canonical: "/green-fiber" },
};

const BANNERS = "/images/green-fiber/inicio/banner";
const banners: Slide[] = [
  {
    desktop: `${BANNERS}-promocion.webp`,
    mobile: `${BANNERS}-promocion.webp`,
    alt: "Promoción especial Green Fiber: 20% de descuento por compras superiores a $350.000",
    waMsg: "Hola Yesit! Vi la promoción Green Fiber del 20% de descuento por compras superiores a $350.000 y quiero más información.",
  },
  {
    desktop: `${BANNERS}-cambios.webp`,
    mobile: `${BANNERS}-cambios.webp`,
    alt: "Green Fiber, pequeños cambios que trascienden generaciones. Genera ingresos adicionales: ¡Únete hoy!",
    waMsg: "Hola Yesit! Vi el banner Green Fiber y quiero saber cómo unirme.",
  },
  {
    desktop: `${BANNERS}-tecnologia.webp`,
    mobile: `${BANNERS}-tecnologia.webp`,
    alt: "Green Fiber Home P1, fibra para cristal, espejos y ventanas. Tecnología patentada",
    href: "/green-fiber/hogar#home-p1-verde",
  },
];

// Punto de entrada a las líneas Green Fiber. Los productos viven en la página de cada familia.
const familias = [
  {
    nombre: "Home",
    texto: "Cada espacio merece un cuidado especial.",
    cta: "Ver Green Fiber Home",
    href: "/green-fiber/hogar",
    imagen: "/images/green-fiber/inicio/vidrios.webp",
    alt: "Mujer limpiando una ventana con un paño verde de microfibra",
  },
  {
    nombre: "Care",
    texto: "Bienestar y suavidad en cada momento.",
    cta: "Ver Green Fiber Care",
    href: "/green-fiber/care",
    imagen: "/images/green-fiber/hogar/care15/portada-spa.webp",
    alt: "Mujer en un momento de spa usando un guante Green Fiber Care",
  },
  {
    nombre: "Auto",
    texto: "El cuidado de tu vehículo, en cada detalle.",
    cta: "Ver Green Fiber Auto",
    href: "/green-fiber/auto",
    imagen: "/images/green-fiber/hogar/auto-set/portada-hombre.webp",
    alt: "Hombre limpiando un auto negro con una manopla verde de fibra",
  },
];

// La tarjeta MOP lleva a la esponja HOME S15 (verde y coral, en Cocina).
const claseTarjeta =
  "group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087D63]";

function Titulo({ nombre }: { nombre: string }) {
  return (
    <h2 className="font-display text-2xl font-bold tracking-wide text-[#1B3A7A] sm:text-3xl">
      <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-[#087D63]">
        Green Fiber
      </span>
      {nombre.toUpperCase()}
    </h2>
  );
}

export default function GreenFiberPage() {
  return (
    <div className="min-h-screen bg-[#F3F8F6] pt-20">
      <BannerSlider slides={banners} flechasSoloEscritorio />

      <header className="bg-[#087D63] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20">
          <Link href="/" className="mb-4 inline-block text-sm font-semibold text-white/80 hover:text-white">
            ← Volver al inicio
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">Green Fiber</p>
          <h1 className="mt-2 text-balance font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            Una fibra para cada forma de cuidar.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">Elige la familia que quieres conocer.</p>
        </div>
      </header>

      <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:gap-8">
        {familias.map((f, i) => (
          <li key={f.href}>
            <Link href={f.href} className={claseTarjeta}>
              <div className="relative aspect-square overflow-hidden bg-white">
                <Image
                  src={f.imagen}
                  alt={f.alt}
                  fill
                  loading={i < 2 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                  className="object-contain transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-black/5 p-6 lg:p-8">
                <Titulo nombre={f.nombre} />
                <p className="mt-3 text-sm leading-relaxed text-[#5A6478]">{f.texto}</p>
                <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-[#087D63]">
                  {f.cta}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}

        <li>
          <Link href="/green-fiber/hogar#home-s15-coral" className={claseTarjeta}>
            <div className="relative aspect-square overflow-hidden bg-white">
              <Image
                src="/images/green-fiber/inicio/lavando-platos.webp"
                alt="Mujer lavando un plato con la esponja Green Fiber Home S15 coral"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-contain transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#087D63] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-white shadow">
                Muy pronto
              </span>
            </div>
            <div className="flex flex-1 flex-col border-t border-black/5 p-6 lg:p-8">
              <Titulo nombre="Mop" />
              <p className="mt-3 text-sm leading-relaxed text-[#5A6478]">
                Otra manera de cuidar tus superficies.
              </p>
              <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-[#087D63]">
                Ver FIBRAS ECOLÓGICAS
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </li>
      </ul>
    </div>
  );
}
