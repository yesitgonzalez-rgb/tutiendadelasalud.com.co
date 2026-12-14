/** Precios, total y mensaje del pedido. Los precios son los mismos que muestra la tienda. */
import { indice } from "@/data/buscador";
import { productosHogar, formatoPrecio, MOSTRAR_PRECIOS } from "@/data/green-fiber-hogar";

export const MEDIOS_DE_PAGO = [
  { nombre: "Nequi", logo: "/images/pagos/nequi.webp", fondo: "bg-white" },
  { nombre: "Daviplata", logo: "/images/pagos/daviplata.webp", fondo: "bg-[#F01A2C]" },
  { nombre: "Transferencia", logo: undefined, fondo: "bg-white" },
] as const;

export type MedioDePago = (typeof MEDIOS_DE_PAGO)[number]["nombre"];

// Nombre con el que cada producto entra al carrito -> precio en pesos.
const precios = new Map<string, number>();
for (const r of indice) {
  if (r.precio) precios.set(r.nombre, Number(r.precio.replace(/\D/g, "")));
}
if (MOSTRAR_PRECIOS) {
  for (const p of productosHogar) {
    if (!p.precio) continue;
    const nombre = `${p.nombre} ${p.codigo}`;
    precios.set(nombre, p.precio);
    for (const color of p.colores) precios.set(`${nombre} (${color.toLowerCase()})`, p.precio);
  }
}

export const precioDe = (nombre: string) => precios.get(nombre);

type Linea = { name: string; quantity: number };

export function resumen(items: Linea[]) {
  let total = 0;
  let sinPrecio = 0;
  for (const i of items) {
    const p = precioDe(i.name);
    if (p) total += p * i.quantity;
    else sinPrecio += i.quantity;
  }
  return { total, sinPrecio };
}

export function mensajePedido(items: Linea[], pago?: MedioDePago) {
  const { total, sinPrecio } = resumen(items);
  const lineas = items.map((i) => {
    const p = precioDe(i.name);
    return `• ${i.name} × ${i.quantity} — ${p ? formatoPrecio(p * i.quantity) : "precio por confirmar"}`;
  });
  return [
    "Hola Yesit! Quisiera hacer el siguiente pedido desde Tu Tienda de la Salud 🌿",
    "",
    "🛍️ *MI PEDIDO*",
    ...lineas,
    "",
    total ? `Total productos: ${formatoPrecio(total)}` : "Total: por confirmar",
    ...(total && sinPrecio ? [`(más ${sinPrecio} por confirmar)`] : []),
    `Medio de pago: ${pago ?? "por definir"}`,
    "Envío: por confirmar",
    "",
    "¿Me confirmas disponibilidad, el valor final y los datos para pagar? ¡Gracias!",
  ].join("\n");
}
