import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Sección de descubrimiento Green Fiber (Home).
 * Para cambiar una imagen por el recurso aprobado, reemplaza `imagen` y `alt`.
 * El marco es cuadrado y muestra la imagen completa, sin recortarla.
 */
const tarjetas = [
  {
    etiqueta: "Vidrios y ventanas",
    titulo: "¿Vidrios limpios sin complicaciones?",
    texto: "Descubre una forma práctica de cuidar cristales y superficies delicadas.",
    cta: "Descubre cómo hacerlo",
    href: "/green-fiber/hogar#cristales-gafas-y-pantallas",
    imagen: "/images/green-fiber/inicio/seccion-vidrios.webp",
    alt: "Mujer limpiando una ventana con un paño verde Green Fiber",
  },
  {
    etiqueta: "Gafas",
    titulo: "Tus lentes, claros y sin huellas.",
    texto: "Una fibra suave para limpiar en seco gafas de lectura y de sol.",
    cta: "Conoce la HOME P3",
    href: "/green-fiber/hogar#home-p3-gris",
    imagen: "/images/green-fiber/inicio/seccion-gafas.webp",
    alt: "Green Fiber HOME P3, fiber para gafas, 15 × 15 cm",
  },
  {
    etiqueta: "Pantallas",
    titulo: "Pantallas limpias y sin marcas.",
    texto: "Parte de felpa y parte lisa para cuidar computadores, monitores y otras pantallas.",
    cta: "Conoce la HOME P4",
    href: "/green-fiber/hogar#home-p4-gris-coralino",
    imagen: "/images/green-fiber/inicio/seccion-pantallas.webp",
    alt: "Green Fiber HOME P4, fiber para pantallas, gris coral",
  },
  {
    etiqueta: "Cocina y hogar",
    titulo: "Tu hogar merece sentirse bien.",
    texto: "Conoce alternativas prácticas para cuidar las superficies que hacen parte de tu día.",
    cta: "Explora soluciones para tu hogar",
    href: "/green-fiber/hogar#cocina",
    imagen: "/images/green-fiber/inicio/seccion-cocina-s15.webp",
    alt: "Infografía de la esponja Green Fiber HOME S15 coral para lavar loza, ollas, frutas y verduras",
  },
];

export default function DescubreGreenFiber() {
  return (
    <section aria-labelledby="descubre-green-fiber" className="bg-[#F3F8F6] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#087D63]">
            Green Fiber
          </span>
          <h2
            id="descubre-green-fiber"
            className="mt-3 text-balance font-display text-3xl font-bold text-[#1B3A7A] md:text-5xl"
          >
            Pequeños cambios que trascienden generaciones.
          </h2>
          <p className="mt-4 text-lg text-[#5A6478]">
            Descubre cómo hacer más sencillas algunas tareas cotidianas y disfruta espacios limpios,
            agradables y bien cuidados.
          </p>
        </div>

        <ul className="mx-auto grid max-w-md grid-cols-1 gap-6 md:max-w-5xl md:grid-cols-2 lg:gap-8">
          {tarjetas.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087D63]"
              >
                <div className="relative aspect-square border-b border-black/5 bg-white">
                  <Image
                    src={t.imagen}
                    alt={t.alt}
                    fill
                    sizes="(min-width: 1024px) 496px, (min-width: 768px) 50vw, (min-width: 480px) 448px, 100vw"
                    className="object-contain transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#087D63]">
                    {t.etiqueta}
                  </span>
                  <h3 className="mt-2 text-balance font-display text-xl font-bold text-[#1B3A7A] lg:text-2xl">
                    {t.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A6478]">{t.texto}</p>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-[#087D63]">
                    {t.cta}
                    <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
