/**
 * Recorridos del asistente virtual. No usa IA: son preguntas y respuestas fijas.
 * Nombres, precios y fotos salen del índice del buscador (solo lo publicado).
 * Los «por qué» describen qué es el producto; no agregan beneficios de salud.
 */
import { indice, type Resultado } from "@/data/buscador";
import { productosHogar } from "@/data/green-fiber-hogar";

/** Ids de productos que no se deben recomendar (agotados o que ya no se venden). */
const NO_RECOMENDAR: string[] = [];

export type Sugerencia = Resultado & { porque?: string };
export type Nodo = {
  opcion: string;
  pregunta: string;
  hijos?: Nodo[];
  productos?: [id: string, porque?: string][];
  /** Remite a una persona en vez de recomendar. */
  derivar?: boolean;
};

export const AVISO_SALUD =
  "Para temas de salud no te recomiendo por mi cuenta. Consulta primero a tu médico y, si quieres, Yesit te atiende personalmente por WhatsApp 💚";

/** Palabras que hacen que el asistente remita a una persona. */
export const TEMA_DE_SALUD = /diabet|hipertens|presion|embaraz|lactan|medica|medicin|cancer|tumor|tratamiento|enferm|dolor|colesterol|ansiedad|depresi|cirug|alergi/;

const gf = (id: string): [string, string?] => [id, productosHogar.find((p) => p.id === id)?.resumen];

export const RAIZ: Nodo = {
  opcion: "Inicio",
  pregunta: "Cuéntame qué necesitas y te muestro opciones 🌿",
  hijos: [
    {
      opcion: "💚 Bienestar y nutrición",
      pregunta: "¿Qué tipo de producto buscas? Recuerda que son suplementos y no reemplazan un tratamiento.",
      hijos: [
        { opcion: "Bebida para todos los días", pregunta: "Esta es la bebida que tenemos publicada:", productos: [["multydrink", "Bebida antioxidante en sobres, para preparar a diario."]] },
        {
          opcion: "Nutrición celular",
          pregunta: "Estas son las opciones de nutrición celular:",
          productos: [
            ["cellergy-boost", "Línea Celion. En la tienda: «Energía y Vitalidad»."],
            ["neurocell", "Línea Celion. En la tienda: «Enfoque y Claridad Mental»."],
            ["celion-power", "Línea Celion. En la tienda: «Bienestar Integral»."],
            ["muno-t", "Línea Celion. En la tienda: «Detox y Equilibrio Natural»."],
            ["stemrenu", "En la tienda: «Renovación Celular»."],
          ],
        },
        {
          opcion: "Calcio y Omega-3",
          pregunta: "Para calcio u Omega-3 tenemos:",
          productos: [
            ["calcio-para-adultos", "Mezcla en polvo con calcio, vitaminas y minerales. Contiene leche."],
            ["biomega", "Omega-3 con vitamina D, 56 cápsulas."],
            ["e-omega-3", "Aceite de pescado con vitamina E, 180 cápsulas."],
          ],
        },
        {
          opcion: "Probióticos",
          pregunta: "Estos son los probióticos:",
          productos: [
            ["probioticos-10", "12 cepas, caja de 30 sobres."],
            ["usana-probiotic", "Caja de 14 sobres."],
          ],
        },
        { opcion: "Colágeno", pregunta: "Este es el colágeno que manejamos:", productos: [["cellagen-glow", "Colágeno hidrolizado de la línea Celion."]] },
        { opcion: "Tengo una condición de salud o tomo medicamentos", pregunta: AVISO_SALUD, derivar: true },
      ],
    },
    {
      opcion: "🌸 Cuidado personal",
      pregunta: "¿Qué quieres cuidar?",
      hijos: [
        {
          opcion: "Protección solar",
          pregunta: "Depende del formato que prefieras:",
          productos: [
            ["atomy-sun-stick-fps-50", "En barra, sin residuo graso. Fácil de llevar."],
            ["atomy-essence-sun-spf-50", "Textura esencia, SPF 50+."],
            ["atomy-protector-solar-beige", "Con un toque de color."],
            ["atomy-absolute-snow", "Protección UVA/UVB."],
          ],
        },
        {
          opcion: "Jabones",
          pregunta: "Tenemos estos jabones:",
          productos: [
            ["jabon-aceite-de-oliva-miel", "Para todo tipo de piel, facial y corporal."],
            ["jabon-de-turmalina", "Jabón mineral, facial y corporal."],
          ],
        },
        {
          opcion: "Dientes y boca",
          pregunta: "Para el cuidado oral te muestro:",
          productos: [
            ["cepillo-dental-antibacteriano-para-adultos", "Cepillo para adultos."],
            ["pasta-dental-miel-de-abejas-200-g", "Pasta con propóleo, té verde y miel."],
            ["kit-viajero-sistema-de-cuidado-oral", "Estuche con 4 productos, práctico para viajes."],
            ["green-world-herbs-fresh-mint", "Pasta herbal con xilitol y menta."],
            ["hgw-turmalina-negra", "Pasta de turmalina negra, sin flúor."],
            ["smilife-turmalina-blanca", "Pasta con turmalina, sin parabenos."],
            ["pasta-dental-miel-de-abejas-50-g", "La presentación pequeña, para probar o viajar."],
            ["spray-cuidado-bucal-green-propolis", "Spray para llevar contigo."],
          ],
        },
        {
          opcion: "Cabello y ducha",
          pregunta: "Para la ducha tenemos:",
          productos: [
            ["smilife-shampoo-keratina-turmalina", "Shampoo con keratina y turmalina, 265 ml."],
            ["smilife-gel-de-bano-turmalina", "Gel de ducha con turmalina, 265 ml."],
          ],
        },
      ],
    },
    {
      opcion: "🧽 Green Fiber (limpieza)",
      pregunta: "¿Qué quieres limpiar?",
      hijos: [
        { opcion: "Cocina y vajilla", pregunta: "Para la cocina te muestro:", productos: ["home-s15-verde", "home-a3-verde", "home-set-cocina", "home-s1-azul", "home-s6", "home-s3-verde"].map(gf) },
        { opcion: "Vidrios, gafas y pantallas", pregunta: "Cada superficie tiene su fibra:", productos: ["home-p1-verde", "home-p3-gris", "home-p4-gris-coralino"].map(gf) },
        { opcion: "Pisos y superficies", pregunta: "Para pisos y muebles:", productos: ["home-s13-verde", "mop-twist", "home-s12-verde", "home-p2-verde", "home-s14-verde", "mop-aero"].map(gf) },
        { opcion: "Baño", pregunta: "Para el baño:", productos: ["home-set-bano", "home-a4-verde"].map(gf) },
        { opcion: "El carro", pregunta: "Para el vehículo:", productos: ["auto-s17-gris", "auto-set-glass-headlights", "auto-a5-azul-grisaceo", "auto-s16-gris", "auto-set-uniauto"].map(gf) },
        { opcion: "Mascotas", pregunta: "Para tu mascota:", productos: ["pet-fluffy-toalla"].map(gf) },
        { opcion: "Rostro y cuerpo", pregunta: "Fibras para cuidado personal:", productos: ["care-1", "care-15-coral", "care-set-laska", "care-5-gris", "care-8-lechoso"].map(gf) },
      ],
    },
    {
      opcion: "👨‍👩‍👧 Para mi familia",
      pregunta: "¿Para quién buscas?",
      hijos: [
        {
          opcion: "Niños",
          pregunta: "Para los niños y la familia:",
          productos: [
            ["cepillo-dental-para-ninos", "Cepillo diseñado para niños."],
            ["kit-viajero-sistema-de-cuidado-oral", "Kit de cuidado oral para toda la familia."],
          ],
        },
        {
          opcion: "Adultos mayores",
          pregunta: "Estos son los productos de la línea de adultos mayores. Si tienen alguna condición o toman medicamentos, consulta antes a su médico.",
          productos: [
            ["calcio-para-adultos", "Mezcla en polvo con calcio, vitaminas y minerales. Contiene leche."],
            ["biomega", "Omega-3 con vitamina D, 56 cápsulas."],
            ["probioticos-10", "12 cepas, caja de 30 sobres."],
          ],
        },
        { opcion: "La casa", pregunta: "Los kits traen varias fibras juntas:", productos: ["home-set-cocina", "home-set-bano", "home-set-general", "home-set-intensiva"].map(gf) },
      ],
    },
    { opcion: "💬 Hablar con un asesor", pregunta: "Para precios, disponibilidad, dudas de salud o pedidos especiales, Yesit te atiende personalmente por WhatsApp 🙌", derivar: true },
  ],
};

export const sugerencias = (lista: NonNullable<Nodo["productos"]>): Sugerencia[] =>
  lista.flatMap(([id, porque]) => {
    const r = indice.find((x) => x.id === id);
    return r && !NO_RECOMENDAR.includes(id) ? [{ ...r, porque }] : [];
  });

export const recomendable = (r: Resultado) => !NO_RECOMENDAR.includes(r.id);
