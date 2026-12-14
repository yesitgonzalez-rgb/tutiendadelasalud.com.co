/** Índice del buscador: solo productos que se ven en el sitio. */
import * as home from "@/data/productos-home";
import { productosHogar, formatoPrecio, MOSTRAR_PRECIOS } from "@/data/green-fiber-hogar";

export type Resultado = {
  id: string;
  nombre: string;
  categoria: string;
  img?: string;
  precio?: string;
  href: string;
  /** Cómo entra al carrito. Falta si primero hay que elegir color o está agotado. */
  pedido?: { name: string; category: string; img: string };
  /** Texto normalizado donde se busca. */
  texto: string;
  /** Nombre normalizado, para mostrar primero las coincidencias en el nombre. */
  clave: string;
};

export const normalizar = (t: string) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/®/g, "").trim();

// Mismo recargo que las tarjetas del inicio (10 %), salvo los productos con `sinRecargo`.
const precioInicio = (price?: string, sinRecargo?: boolean) => {
  if (!price) return undefined;
  const n = parseInt(price.replace(/\./g, ""), 10);
  return formatoPrecio(sinRecargo ? n : Math.round(n * 1.1));
};

type Ficha = {
  name: string;
  img?: string;
  price?: string;
  sinRecargo?: boolean;
  category?: string;
  desc?: string;
  subtitle?: string;
  tagline?: string;
};

const deInicio = (lista: Ficha[], categoria: string): Resultado[] =>
  lista.map((p) => ({
    id: home.idProducto(p.name),
    nombre: p.name,
    categoria,
    img: p.img,
    precio: precioInicio(p.price, p.sinRecargo),
    href: `/#${home.idProducto(p.name)}`,
    pedido: p.img ? { name: p.name, category: p.category ?? categoria, img: p.img } : undefined,
    clave: normalizar(p.name),
    texto: normalizar([p.name, categoria, p.category, p.desc, p.subtitle, p.tagline].filter(Boolean).join(" ")),
  }));

const deGreenFiber: Resultado[] = productosHogar.map((p) => {
  const pagina = p.categoria === "Auto" ? "auto" : p.categoria === "Cuidado personal" ? "care" : "hogar";
  const nombre = `${p.codigo} · ${p.nombre}`;
  const foto = p.galeria.find((m) => m.tipo === "foto") ?? p.galeria.find((m) => m.tipo === "infografia");
  return {
    id: p.id,
    nombre,
    categoria: `Green Fiber · ${p.etiqueta ?? p.categoria}`,
    img: foto?.src,
    precio: MOSTRAR_PRECIOS && p.precio ? formatoPrecio(p.precio) : undefined,
    href: `/green-fiber/${pagina}#${p.id}`,
    pedido:
      !p.agotado && p.colores.length < 2 && foto
        ? { name: `${p.nombre} ${p.codigo}`, category: `Green Fiber · ${p.etiqueta ?? p.categoria}`, img: foto.src }
        : undefined,
    clave: normalizar(nombre),
    texto: normalizar(
      ["green fiber fibra limpieza", nombre, p.etiqueta ?? p.categoria, p.resumen].join(" "), // sin colores: «café» traería fibras de ese color
    ),
  };
});

export const indice: Resultado[] = [
  ...deInicio(home.celionProducts, "Nutrición Celular · Celion"),
  ...deInicio(home.bienestarVisibles, "Bienestar Integral"),
  ...deInicio(home.ninosVisibles, "Niños"),
  ...deInicio(home.cuidadoVisibles, "Cuidado Personal"),
  ...deInicio(home.jabonesVisibles, "Jabones Naturales"),
  ...deInicio(home.bloqueadores, "Bloqueadores Solares"),
  ...deInicio(home.saludOralVisibles, "Salud Oral"),
  ...deInicio(home.higieneBucal, "Higiene Bucal"),
  ...deGreenFiber,
];

/** Todas las palabras deben aparecer (sin tildes; se tolera el plural). */
export function buscar(consulta: string): Resultado[] {
  const palabras = normalizar(consulta)
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (w.length > 4 && w.endsWith("es") ? w.slice(0, -2) : w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w));
  if (palabras.length === 0) return [];
  const enNombre = (r: Resultado) => palabras.filter((w) => r.clave.includes(w)).length;
  return indice.filter((r) => palabras.every((w) => r.texto.includes(w))).sort((a, b) => enNombre(b) - enNombre(a));
}
