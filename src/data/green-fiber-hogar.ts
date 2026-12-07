/**
 * Catálogo Green Fiber · Hogar.
 * Solo información respaldada por el catálogo del proveedor o por el copy aprobado.
 * `precio` (COP) se muestra solo en las referencias que lo tienen y mientras MOSTRAR_PRECIOS sea true.
 */
export const MOSTRAR_PRECIOS = true;

/** 115500 -> "$115.500" (mismo formato de la tienda) */
export const formatoPrecio = (n: number) => "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export type MedioGaleria =
  | { tipo: "foto"; src: string; alt: string } // 1:1, nunca se recorta
  | { tipo: "infografia"; src: string; alt: string } // 1:1, nunca se recorta
  | {
      tipo: "video";
      src: string;
      poster: string; // portada
      alt: string;
      proporcion: "16:9" | "9:16";
    };

export type Producto = {
  id: string;
  codigo: string;
  nombre: string;
  categoria: string;
  medida?: string;
  colores: string[];
  resumen: string;
  /** 3 puntos clave para la tarjeta resumida (solo información respaldada). */
  destacados: string[];
  descripcion: string[];
  uso?: string;
  propiedades?: { etiqueta: string; valor: number; max: number }[];
  caracteristicas: string[];
  galeria: MedioGaleria[];
  precio?: number; // COP
};

export const productosHogar: Producto[] = [
  {
    id: "home-a3-verde",
    codigo: "HOME A3",
    nombre: "Fiber de cocina",
    categoria: "Cocina",
    medida: "60 × 40 cm",
    colores: ["Verde"],
    resumen: "Tu asistente multifuncional en la cocina.",
    destacados: [
      "Absorbe la humedad y da brillo a tu vajilla",
      "No deja manchas ni pelusas",
      "No requiere detergentes adicionales",
    ],
    descripcion: [
      "La cocina es un lugar para la inspiración y la creación. Para que las huellas de tus “experimentos” no estropeen el “laboratorio” después de preparar una deliciosa comida, te recomendamos tener un fiber de cocina como asistente.",
      "Este ayudante multifuncional no solo hará frente a toda la suciedad y absorberá perfectamente la humedad, sino que también dará brillo y esplendor a tu vajilla. Ofrece limpieza para las distintas superficies de la cocina: el armario, la campana extractora, la encimera, la vajilla o los utensilios.",
      "La suave estructura de sus microfilamentos no deja manchas, pelusas ni rayas. Resiste varios lavados y no se deforma.",
    ],
    uso: "Para limpieza en seco y en húmedo. No requiere productos químicos domésticos. No planchar ni secar con calefactor.",
    propiedades: [
      { etiqueta: "Absorbancia", valor: 7, max: 10 },
      { etiqueta: "Pulido", valor: 2, max: 10 },
      { etiqueta: "Limpieza", valor: 5, max: 10 },
    ],
    caracteristicas: [
      "Composición: 80 % poliéster y 20 % poliamida",
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/a3/foto-1.webp",
        alt: "Fiber de cocina Green Fiber Home A3 verde junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/a3/infografia.webp",
        alt: "Infografía del Fiber de cocina Home A3: alta absorción, da brillo a tu vajilla, limpieza en seco",
      },
    ],
    precio: 99500,
  },
  {
    id: "home-s3-verde",
    codigo: "HOME S3",
    nombre: "Fiber de tela acanalada",
    categoria: "Cocina",
    medida: "30 × 30 cm",
    colores: ["Verde"],
    resumen: "Limpieza profunda y delicada, sin rayas.",
    destacados: [
      "Canales que eliminan suciedad, polvo y grasa pegajosa",
      "Limpia sin dejar rayas",
      "Absorbe bien la humedad",
    ],
    descripcion: [
      "Usa una fibra de tela acanalada para lidiar fácilmente incluso con la suciedad más difícil de eliminar.",
      "La textura única de esta fibra, formada por pequeños canales que sobresalen, elimina con delicadeza la suciedad, el polvo y la grasa pegajosa sin dejar rayas en la superficie. Absorbe bien la humedad.",
    ],
    propiedades: [
      { etiqueta: "Absorbancia", valor: 3, max: 10 },
      { etiqueta: "Pulido", valor: 2, max: 10 },
      { etiqueta: "Limpieza", valor: 7, max: 10 },
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/s3/foto-1.webp",
        alt: "Fiber de tela acanalada Green Fiber Home S3 verde",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s3/infografia.webp",
        alt: "Infografía del Fiber de tela acanalada Home S3: limpieza profunda y delicada, sin rayas",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/s3.mp4",
        poster: "/images/green-fiber/hogar/s3/video-portada.webp",
        alt: "Video del Fiber de tela acanalada Home S3",
        proporcion: "16:9",
      },
    ],
    precio: 74500,
  },
  {
    id: "home-s5-verde",
    codigo: "HOME S5",
    nombre: "Fiber de pana",
    categoria: "Cocina",
    medida: "40 × 40 cm",
    colores: ["Verde"],
    resumen: "Fiber versátil en la limpieza de la cocina.",
    destacados: [
      "Alta capacidad de absorción",
      "Seca con facilidad los líquidos derramados",
      "No deja manchas ni pelusas",
    ],
    descripcion: [
      "Esta fibra de pana no solo se adapta fácilmente a los distintos tipos de suciedad, sino que se caracteriza por su gran capacidad de absorción.",
      "Seca con facilidad todos los líquidos derramados, las superficies de tu cocina o las verduras lavadas. No deja exceso de humedad, manchas ni pelusas. Gracias a sus propiedades puede ser un práctico paño para limpiar la cocina.",
    ],
    propiedades: [
      { etiqueta: "Absorbancia", valor: 3, max: 10 },
      { etiqueta: "Pulido", valor: 2, max: 10 },
      { etiqueta: "Limpieza", valor: 7, max: 10 },
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/s5/foto-1.webp",
        alt: "Fiber de pana Green Fiber Home S5 verde",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s5/infografia.webp",
        alt: "Infografía del Fiber Home S5: alta capacidad de absorción, seca líquidos derramados, no deja manchas ni pelusas",
      },
    ],
    precio: 75500,
  },
  {
    id: "home-s7-verde",
    codigo: "HOME S7",
    nombre: "Involver Fiber",
    categoria: "Cocina",
    medida: "30 × 23 cm",
    colores: ["Verde"],
    resumen: "Limpieza profunda y versátil en tu cocina.",
    destacados: [
      "Doble cara: la parte dura elimina la suciedad incrustada",
      "La parte suave de felpa pule con delicadeza",
      "No deja manchas ni pelusas",
    ],
    descripcion: [
      "Esta fibra de doble cara elimina eficazmente la suciedad incrustada, la grasa pegajosa y la suciedad acumulada en las superficies con la parte dura, mientras que la parte suave de felpa pule delicadamente la superficie de muebles y elementos cromados.",
      "No deja manchas ni pelusas.",
    ],
    propiedades: [
      { etiqueta: "Absorbancia", valor: 5, max: 10 },
      { etiqueta: "Pulido", valor: 5, max: 10 },
      { etiqueta: "Limpieza", valor: 9, max: 10 },
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/s7/foto-1.webp",
        alt: "Involver Fiber Green Fiber Home S7 verde junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s7/infografia.webp",
        alt: "Infografía del Involver Fiber Home S7: alta absorción, limpieza profunda, multiusos en la cocina",
      },
    ],
    precio: 75500,
  },
  {
    id: "home-s15-verde",
    codigo: "HOME S15",
    nombre: "Esponja de fregar",
    categoria: "Cocina",
    colores: ["Verde"],
    resumen: "Limpieza de la vajilla sin productos químicos domésticos.",
    destacados: [
      "La parte suave elimina restos de comida y grasa",
      "La parte dura elimina suciedad incrustada y alimentos quemados",
      "No requiere productos químicos domésticos",
    ],
    descripcion: [
      "Si ya llevas tiempo tratando de evitar el uso de productos químicos domésticos para fregar la vajilla, este es el momento de hacerlo. Esta esponja de fregar garantiza una limpieza perfecta y mantiene saludable a toda tu familia.",
      "La parte suave de la esponja elimina suavemente los restos de comida y de grasa, mientras que la parte dura elimina la suciedad incrustada y los alimentos quemados. Para limpiar la superficie de la esponja, usa agua y jabón natural orgánico Biotrim.",
    ],
    uso: "Para limpieza en húmedo. No requiere el uso de productos químicos domésticos. No planchar ni secar con calefactor.",
    propiedades: [
      { etiqueta: "Absorbancia", valor: 2, max: 10 },
      { etiqueta: "Pulido", valor: 2, max: 10 },
      { etiqueta: "Limpieza", valor: 9, max: 10 },
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/s15/foto-1.webp",
        alt: "Esponja de fregar Green Fiber Home S15 verde junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s15/infografia.webp",
        alt: "Infografía de la Esponja de fregar Home S15: alta absorción, limpieza eficaz, cuida tu vajilla, duradera y resistente",
      },
    ],
    precio: 39500,
  },
  {
    id: "auto-set-glass-headlights",
    codigo: "AUTO SET",
    nombre: "Kit para cristales y faros del coche",
    categoria: "Auto",
    medida: "Kit de 2 piezas",
    colores: ["Verde y gris"],
    resumen: "Kit de limpieza para el cuidado interior y exterior de tu vehículo.",
    destacados: [
      "Cristales, espejos y faros sin arañazos, rayas ni pelusas",
      "Incluye la manopla AUTO A6 y el fiber AUTO S17",
      "Sin necesidad de productos de limpieza",
    ],
    descripcion: [
      "Este kit sirve para cuidar las partes del coche que requieren una limpieza delicada periódicamente. Tendrás siempre limpios los cristales, los espejos y los faros, sin arañazos, rayas ni pelusas, y sin necesidad de emplear productos de limpieza.",
      "Incluye la manopla universal AUTO A6 (Unimitt), cuya parte dura elimina los rastros de asfalto e insectos y cuya parte suave elimina el polvo, y el fiber AUTO S17 para la limpieza del interior del coche, de cristales y espejos.",
    ],
    uso: "Para limpieza en húmedo y en seco.",
    caracteristicas: [
      "Incluye manopla universal AUTO A6 y fiber AUTO S17",
      "Manopla A6: 80 % poliéster y 20 % poliamida",
      "Referencia del kit: #08077",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/auto-set/foto-1.webp",
        alt: "Kit Green Fiber Auto Set Glass and Headlights: caja, manopla A6 y fiber S17",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/auto-set/infografia.webp",
        alt: "Infografía del Auto Set Glass and Headlights con la manopla AUTO A6 y el fiber AUTO S17",
      },
    ],
    precio: 142500,
  },
];
