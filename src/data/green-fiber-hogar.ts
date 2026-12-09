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
  agotado?: boolean; // muestra "Agotado" y no permite agregar al carrito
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
        src: "/images/green-fiber/hogar/a3/portada.webp",
        alt: "Fiber de cocina Home A3 verde, 60 × 40 cm",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/a3.mp4",
        poster: "/images/green-fiber/hogar/a3/video-portada.webp",
        alt: "Video del Fiber de cocina Home A3",
        proporcion: "16:9",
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
        src: "/images/green-fiber/hogar/s3/portada-v2.webp",
        alt: "Fiber de tela acanalada Home S3 verde, 30 × 30 cm",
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
        src: "/images/green-fiber/hogar/s5/portada-40x40.webp",
        alt: "Fiber Home S5 verde",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s5/infografia.webp",
        alt: "Infografía del Fiber Home S5: alta capacidad de absorción, seca líquidos derramados, no deja manchas ni pelusas",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/s5.mp4",
        poster: "/images/green-fiber/hogar/s5/video-portada.webp",
        alt: "Video del Fiber Home S5",
        proporcion: "16:9",
      },
    ],
    precio: 75500,
  },
  {
    id: "home-s6",
    codigo: "HOME S6",
    nombre: "Esponja doble cara",
    categoria: "Cocina",
    medida: "22 × 17,5 cm",
    colores: ["Verde", "Azul"],
    resumen: "¡Experta en la eliminación de la suciedad difícil!",
    destacados: [
      "Parte dura para la suciedad difícil",
      "Parte suave que absorbe suciedad, polvo y humedad",
      "Grasa, cal y restos de comida",
    ],
    descripcion: [
      "Este producto de doble cara elimina la suciedad difícil con la parte dura y con la parte suave absorbe la suciedad, el polvo y el exceso de humedad.",
      "Puede lidiar fácilmente con la grasa, la cal y los restos de comida, y deja reluciente cualquier superficie sin dañarla.",
    ],
    uso: "Para limpieza en húmedo. La parte dura no se recomienda para superficies delicadas.",
    propiedades: [
      { etiqueta: "Absorbancia", valor: 5, max: 10 },
      { etiqueta: "Pulido", valor: 3, max: 10 },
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
        src: "/images/green-fiber/hogar/s6/foto-1.webp",
        alt: "Esponja doble cara Green Fiber Home S6 junto a su caja, en azul",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s6/portada.webp",
        alt: "Esponja de doble cara Home S6",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s6/infografia-modelo.webp",
        alt: "Infografía de la esponja Home S6: parte suave y parte dura para la suciedad difícil",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/s6.mp4",
        poster: "/images/green-fiber/hogar/s6/video-portada.webp",
        alt: "Video de la esponja doble cara Home S6",
        proporcion: "16:9",
      },
    ],
    precio: 68500,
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
        src: "/images/green-fiber/hogar/s7/portada.webp",
        alt: "Involver Fiber Home S7 verde, 30 × 23 cm",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s7/infografia.webp",
        alt: "Infografía del Involver Fiber Home S7: alta absorción, limpieza profunda, multiusos en la cocina",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/s7.mp4",
        poster: "/images/green-fiber/hogar/s7/video-portada.webp",
        alt: "Video del Involver Fiber Home S7",
        proporcion: "16:9",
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
        src: "/images/green-fiber/hogar/s15/portada.webp",
        alt: "Esponja de fregar Home S15 verde",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s15/infografia.webp",
        alt: "Infografía de la Esponja de fregar Home S15: alta absorción, limpieza eficaz, cuida tu vajilla, duradera y resistente",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/s15.mp4",
        poster: "/images/green-fiber/hogar/s15/video-portada.webp",
        alt: "Video de la Esponja de fregar Home S15",
        proporcion: "16:9",
      },
    ],
    precio: 39500,
  },
  {
    id: "home-s15-coral",
    codigo: "HOME S15",
    nombre: "Esponja de fregar coral",
    categoria: "Cocina",
    colores: ["Coral"],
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
        src: "/images/green-fiber/hogar/s15/coral-foto-1.webp",
        alt: "Esponja de fregar Green Fiber Home S15 coral junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s15/coral-infografia-modelo.webp",
        alt: "Infografía de la Esponja de fregar Home S15: parte suave y parte dura, edición especial coral",
      },
    ],
    precio: 39500,
  },
  {
    id: "home-a2-verde",
    codigo: "HOME A2",
    nombre: "Manopla universal",
    categoria: "Manoplas",
    medida: "27 × 20 cm",
    colores: ["Verde"],
    resumen: "¿Limpiar en unos minutos? ¡Es muy fácil!",
    destacados: [
      "Desempolva una gran variedad de superficies",
      "No deja pelusas ni rayas",
      "Sirve para limpieza en seco y en húmedo",
    ],
    descripcion: [
      "Esta manopla universal es ideal para desempolvar una gran variedad de superficies en el hogar.",
      "Colócate la manopla en la mano, pásala por la zona que desees limpiar y disfruta de una limpieza perfecta. No deja pelusas ni rayas en la superficie.",
    ],
    uso: "Para limpieza en seco y en húmedo.",
    propiedades: [
      { etiqueta: "Absorbancia", valor: 9, max: 10 },
      { etiqueta: "Pulido", valor: 6, max: 10 },
      { etiqueta: "Limpieza", valor: 5, max: 10 },
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/a2/foto-1.webp",
        alt: "Manopla universal Green Fiber Home A2 verde junto a su caja",
      },
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/a2/foto-2.webp",
        alt: "Detalle de la manopla universal Green Fiber Home A2 verde",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/a2/portada.webp",
        alt: "Manopla universal Home A2 Unimitt junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/a2/infografia-modelo.webp",
        alt: "Infografía de la Manopla universal Home A2: desempolva, no deja pelusas, no raya, uso en seco y en húmedo",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/a2.mp4",
        poster: "/images/green-fiber/hogar/a2/video-portada.webp",
        alt: "Video de la Manopla universal Home A2",
        proporcion: "16:9",
      },
    ],
    precio: 89500,
  },
  {
    id: "home-s10-verde",
    codigo: "HOME S10",
    nombre: "Involver Manopla",
    categoria: "Manoplas",
    medida: "23 × 21 cm",
    colores: ["Verde"],
    resumen: "Elimina la suciedad con su fibra ultrafina.",
    destacados: [
      "Fibra ultrafina que elimina la suciedad",
      "Diseño ergonómico, fácil de utilizar",
      "Sirve para la limpieza en húmedo",
    ],
    descripcion: [
      "Esta manopla elimina la suciedad con su fibra ultrafina. Es fácil de utilizar gracias a su diseño ergonómico.",
      "No se recomienda su uso en superficies delicadas.",
    ],
    uso: "Para limpieza en húmedo. Humedecer y exprimir antes de usar. No planchar ni secar con calefactor.",
    caracteristicas: [
      "Composición: 80 % poliéster y 20 % poliamida",
      "Relleno: 100 % poliuretano",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/s10/foto-1.webp",
        alt: "Manopla Green Fiber Home S10 Involver verde junto a su caja Ultramitt",
      },
    ],
  },
  {
    id: "home-s9-verde",
    codigo: "HOME S9",
    nombre: "Twist Manopla",
    categoria: "Manoplas",
    medida: "25 × 19 cm",
    colores: ["Verde"],
    resumen: "Retira polvo, pelusas y suciedad de asientos tapizados y otras superficies.",
    destacados: [
      "Llega a los lugares de más difícil acceso",
      "No deja rayas ni pelusa",
      "Sirve para limpieza en seco y en húmedo",
    ],
    descripcion: [
      "Con la manopla Twist es mucho más fácil retirar el polvo, las pelusas y todo tipo de suciedad de los asientos tapizados u otras superficies.",
      "Esta manopla, suave y cómoda gracias a sus filamentos, penetra en los lugares de más difícil acceso y elimina la suciedad acumulada allí. No deja rayas ni pelusa y a la vez absorbe y retiene la suciedad en el interior de manera fiable.",
    ],
    uso: "Para limpieza en húmedo y en seco. No requiere el uso de productos químicos domésticos. No planchar ni secar con calefactor.",
    caracteristicas: [
      "Composición: 80 % poliéster y 20 % poliamida",
      "Relleno: 100 % poliuretano",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/s9/foto-1.webp",
        alt: "Manopla Green Fiber Home S9 Twist verde con puño rojo junto a su caja Unimitt",
      },
    ],
  },
  {
    id: "home-p1-verde",
    codigo: "HOME P1",
    nombre: "Fiber para limpiar cristales",
    categoria: "Cristales, gafas y pantallas",
    medida: "40 × 30 cm",
    colores: ["Verde"],
    resumen: "Para cristales, espejos y superficies brillantes.",
    destacados: [
      "No deja pelusas, rayas ni humedad",
      "Elimina las huellas dactilares",
      "Pule delicadamente accesorios cromados",
    ],
    descripcion: [
      "Esta fibra sirve para el cuidado de cristales, espejos y superficies brillantes. No deja pelusas, rayas ni humedad. Elimina las huellas dactilares y pule delicadamente todas las superficies, incluidos los accesorios de plomería cromados, y todo con una sola pasada.",
      "Gracias a sus suaves microfilamentos, esta fibra ofrece un excelente cuidado a las pantallas y monitores de los computadores.",
    ],
    propiedades: [
      { etiqueta: "Absorbancia", valor: 6, max: 10 },
      { etiqueta: "Pulido", valor: 9, max: 10 },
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
        src: "/images/green-fiber/hogar/p1/foto-1.webp",
        alt: "Fiber para limpiar cristales Green Fiber Home P1 verde junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/p1/portada.webp",
        alt: "Fiber Green Fiber Home P1 Glass Shine verde, 40 × 30 cm",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/p1/infografia.webp",
        alt: "Infografía del Fiber Home P1: no deja pelusas, sin rayas ni humedad, elimina huellas, pule superficies cromadas",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/p1.mp4",
        poster: "/images/green-fiber/hogar/p1/video-portada.webp",
        alt: "Video del Fiber para limpiar cristales Home P1",
        proporcion: "16:9",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/p1-vertical.mp4",
        poster: "/images/green-fiber/hogar/p1/video-vertical-portada.webp",
        alt: "Video vertical del Fiber Home P1 limpiando un vidrio",
        proporcion: "9:16",
      },
    ],
    precio: 56500,
  },
  {
    id: "home-s12-verde",
    codigo: "HOME S12",
    nombre: "Twist Fiber",
    categoria: "Pisos y superficies",
    medida: "40 × 40 cm",
    colores: ["Verde"],
    resumen: "Para muebles, estanterías y otras superficies.",
    destacados: [
      "Elimina rápido la suciedad y el polvo",
      "Sirve para una gran variedad de superficies",
      "No deja manchas, rayas ni pelusas",
    ],
    descripcion: [
      "Este versátil producto de limpieza general elimina de forma rápida y eficiente la suciedad y el polvo de una gran variedad de superficies.",
      "La textura de sus microfilamentos especiales actúa sobre la suciedad, sin dejar manchas, rayas ni pelusas.",
    ],
    propiedades: [
      { etiqueta: "Absorbancia", valor: 6, max: 10 },
      { etiqueta: "Pulido", valor: 1, max: 10 },
      { etiqueta: "Limpieza", valor: 8, max: 10 },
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
        src: "/images/green-fiber/hogar/s12/foto-1.webp",
        alt: "Twist Fiber Green Fiber Home S12 verde junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s12/portada-muebles.webp",
        alt: "Twist Fiber Home S12 para muebles, estanterías y superficies del hogar, 40 × 40 cm",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s12/infografia-modelo.webp",
        alt: "Infografía del Twist Fiber Home S12: limpia diversas superficies, gran capacidad de absorción, limpieza eficiente",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/s12.mp4",
        poster: "/images/green-fiber/hogar/s12/video-portada.webp",
        alt: "Video del Twist Fiber Home S12",
        proporcion: "16:9",
      },
    ],
    precio: 75500,
  },
  {
    id: "home-s14-verde",
    codigo: "HOME S14",
    nombre: "Twist Esponja",
    categoria: "Pisos y superficies",
    medida: "30 × 16 cm",
    colores: ["Verde"],
    resumen: "Limpieza cuidadosa en todo el hogar, incluso tapizados.",
    destacados: [
      "Limpia cualquier superficie, incluso muebles tapizados",
      "No deja manchas, pelusas ni arañazos",
      "Se usa en húmedo y en seco",
    ],
    descripcion: [
      "Esta esponja te ayudará a limpiar con cuidado cualquier superficie de la casa, incluso los muebles tapizados, sin mucho esfuerzo y en el menor tiempo posible.",
      "Gracias a la textura especial de la microfibra no deja manchas, pelusas ni arañazos, lo que garantiza unos resultados excelentes.",
    ],
    uso: "Usar en húmedo y en seco.",
    propiedades: [
      { etiqueta: "Absorbancia", valor: 6, max: 10 },
      { etiqueta: "Pulido", valor: 1, max: 10 },
      { etiqueta: "Limpieza", valor: 8, max: 10 },
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/s14/foto-1.webp",
        alt: "Twist Esponja Green Fiber Home S14 verde junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s14/portada-v2.webp",
        alt: "Twist Esponja Green Fiber Home S14 verde, 30 × 16 cm",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/s14/infografia.webp",
        alt: "Infografía de la Twist Esponja Home S14: muebles tapizados, sin manchas ni arañazos, en húmedo y en seco",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/s14.mp4",
        poster: "/images/green-fiber/hogar/s14/video-portada.webp",
        alt: "Video de la Twist Esponja Home S14",
        proporcion: "16:9",
      },
    ],
    precio: 75500,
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
  {
    id: "pet-fluffy-toalla",
    agotado: true,
    codigo: "Fluffy Pet",
    nombre: "Toalla para mascotas",
    categoria: "Mascotas",
    medida: "68 × 25 cm",
    colores: ["Café con borde coral"],
    resumen: "Toalla de microfibra para perros y gatos.",
    destacados: [
      "Alta absorción de humedad y suciedad",
      "Bolsillos para las manos que facilitan el secado",
      "Suave y segura para su piel",
    ],
    descripcion: [
      "Toalla de microfibra para mascotas que absorbe intensamente la humedad y la suciedad, atrapa la pelusa y retiene los olores.",
      "Sus prácticos bolsillos para las manos permiten envolver y secar a la mascota después del baño y retirar fácilmente los restos de comida del hocico.",
      "También puedes usarla como manta para su descanso, como alfombrilla de viaje para proteger el interior del coche o para proteger superficies de la pelusa.",
    ],
    caracteristicas: [
      "Microfibra",
      "Bolsillos para las manos",
      "Fácil de secar gracias al bucle de la superficie",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/mascotas/foto-1.webp",
        alt: "Toalla Fluffy Pet para mascotas con bolsillos y borde coral",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/mascotas/infografia.webp",
        alt: "Infografía de la toalla Green Fiber Pet para perros y gatos",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/mascotas-1.mp4",
        poster: "/images/green-fiber/hogar/mascotas/video-1-portada.webp",
        alt: "Video 1 de la toalla Fluffy Pet para mascotas",
        proporcion: "9:16",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/mascotas-2.mp4",
        poster: "/images/green-fiber/hogar/mascotas/video-2-portada.webp",
        alt: "Video 2 de la toalla Fluffy Pet para mascotas",
        proporcion: "9:16",
      },
    ],
  },
  {
    id: "care-1",
    codigo: "CARE 1",
    nombre: "Fiber para uso cosmético",
    categoria: "Cuidado personal",
    medida: "20 × 20 cm",
    colores: ["Verde", "Beige", "Rosado", "Azul"],
    resumen: "Para dar a tu piel limpieza, frescura y luminosidad.",
    destacados: [
      "Elimina con delicadeza el maquillaje",
      "No requiere limpiadores adicionales",
      "Para todo tipo de piel",
    ],
    descripcion: [
      "Esta fibra universal para uso cosmético no solo elimina de forma eficaz y delicada el maquillaje y sus restos, sino que también hace que la limpieza sea más rápida y agradable.",
      "La suave textura del material no daña la delicada piel del rostro ni de los ojos, no irrita ni provoca rojeces. Sirve para todo tipo de pieles.",
    ],
    caracteristicas: [
      "Fibra UpPoly",
      "No requiere productos de cosmética adicionales",
      "Reutilizable",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/care1/foto-1.webp",
        alt: "Fiber para uso cosmético Green Fiber Care 1 azul junto a su empaque",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/care1/infografia.webp",
        alt: "Infografía del Fiber cosmético Care 1 azul",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/care1.mp4",
        poster: "/images/green-fiber/hogar/care1/video-portada.webp",
        alt: "Video del Fiber cosmético Care 1",
        proporcion: "16:9",
      },
    ],
    precio: 35500,
  },
  {
    id: "care-15-coral",
    codigo: "CARE 15",
    nombre: "Guante de esponja de doble cara",
    categoria: "Cuidado personal",
    medida: "10 × 6 cm",
    colores: ["Coral"],
    resumen: "¡Dos caras, doble acción!",
    destacados: [
      "Cara suave: limpia y abrillanta la piel",
      "Cara exfoliante con suave efecto de masaje",
      "Para rostro, escote y cuerpo",
    ],
    descripcion: [
      "Un práctico producto 2 en 1 para los procedimientos diarios con el agua. Adecuado para el cuidado del rostro y el escote, así como para el cuerpo.",
      "Tiene dos caras con diferentes texturas. La cara suave limpia y abrillanta la piel con mucha suavidad y elimina incluso el maquillaje más resistente. La cara exfoliante es excelente para exfoliar las células muertas de la piel, proporcionando un suave efecto de masaje.",
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/care15/foto-1.webp",
        alt: "Guante de esponja de doble cara Green Fiber Care 15 coral junto a su empaque",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/care15/infografia.webp",
        alt: "Infografía del guante de esponja Care 15 coral: cara suave y cara texturizada",
      },
    ],
    precio: 66500,
  },
  {
    id: "auto-s17-gris",
    codigo: "AUTO S17",
    nombre: "Fiber para limpieza de coches",
    categoria: "Auto",
    medida: "40 × 30 cm",
    colores: ["Gris"],
    resumen: "Limpieza eficiente del interior de tu vehículo.",
    destacados: [
      "Elimina el polvo y la suciedad del salpicadero",
      "Espejos y cristales sin dejar rayas",
      "Sin productos químicos adicionales",
    ],
    descripcion: [
      "Esta fibra está diseñada para una limpieza eficiente del interior. Úsala para eliminar el polvo y la suciedad de los salpicaderos, y húmeda para limpiar el cuero.",
      "Es capaz de limpiar espejos y cristalería sin dejar rayas y sin utilizar productos químicos adicionales.",
    ],
    propiedades: [
      { etiqueta: "Absorbancia", valor: 6, max: 10 },
      { etiqueta: "Pulido", valor: 7, max: 10 },
      { etiqueta: "Limpieza", valor: 8, max: 10 },
    ],
    caracteristicas: [
      "Fibra UpPoly, desarrollada con tecnología japonesa",
      "No requiere detergentes adicionales",
      "Vida útil de hasta 2 años con uso doméstico",
    ],
    galeria: [
      {
        tipo: "foto",
        src: "/images/green-fiber/hogar/auto-s17/foto-1.webp",
        alt: "Fiber para limpieza de coches Green Fiber Auto S17 gris junto a su caja",
      },
      {
        tipo: "infografia",
        src: "/images/green-fiber/hogar/auto-s17/infografia.webp",
        alt: "Infografía del Fiber Auto S17 gris: parte externa e interna, ventanas, espejos y tapicería",
      },
      {
        tipo: "video",
        src: "/videos/green-fiber/hogar/auto-s17.mp4",
        poster: "/images/green-fiber/hogar/auto-s17/video-portada.webp",
        alt: "Video del Fiber para limpieza de coches Auto S17",
        proporcion: "16:9",
      },
    ],
    precio: 58500,
  },
];
