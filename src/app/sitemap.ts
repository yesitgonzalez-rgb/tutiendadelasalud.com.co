import { MetadataRoute } from "next";

// Solo páginas públicas que existen como ruta propia. Los productos viven dentro de cada
// página de familia (anclas #), por lo que no tienen URL individual para indexar.
const baseUrl = "https://www.tutiendadelasalud.com.co";

const rutas: { ruta: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { ruta: "", priority: 1.0, changeFrequency: "weekly" },
  { ruta: "/green-fiber", priority: 0.9, changeFrequency: "weekly" },
  { ruta: "/green-fiber/hogar", priority: 0.8, changeFrequency: "weekly" },
  { ruta: "/green-fiber/care", priority: 0.8, changeFrequency: "weekly" },
  { ruta: "/green-fiber/auto", priority: 0.8, changeFrequency: "weekly" },
  { ruta: "/privacidad", priority: 0.3, changeFrequency: "monthly" },
];

// Sin lastModified: no hay una fecha real de cambio por página y una fecha falsa se ignora.
export default function sitemap(): MetadataRoute.Sitemap {
  return rutas.map(({ ruta, priority, changeFrequency }) => ({
    url: `${baseUrl}${ruta}`,
    changeFrequency,
    priority,
  }));
}
