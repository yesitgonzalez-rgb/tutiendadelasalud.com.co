/** Productos del inicio (nombres, textos y precio base). */

// Identificador de ancla de un producto (lo usan el menú y el buscador): "NEUROcell®" → "neurocell"
export const idProducto = (nombre: string) => nombre.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const bebidasLiquidas = [
  {
    name: "Morinzhi",
    category: "💧 Detox Natural",
    desc: "Bebida botánica con Noni y Flor de Jamaica. Sin químicos añadidos. Depura y fortalece desde adentro. 285 ml.",
    img: "/images/morinzhi-premium.png",
    badge: "Bestseller",
    price: "129.500",
  },
  {
    name: "Multydrink",
    category: "⚡ Nutrición & Energía",
    desc: "Bebida antioxidante premium. Nutrición inteligente para tu cuerpo, energía natural todos los días. Vitalidad y bienestar integral.",
    img: "/images/bebida-multydrink.png",
    badge: "Premium",
    price: "112.000",
    sinRecargo: true,
  },
  {
    name: "Apple Juice Drink",
    category: "🍏 Digestiva & Equilibrio",
    desc: "Zumo de manzana con enzimas activas. Sin calorías, sin gluten. Apoya la flora intestinal de toda la familia.",
    img: "/images/bebida-apple-juice.png",
    badge: "Natural",
    price: "169.000",
  },
];

export const cuidadoPersonal = [
  {
    name: "Ganozhi Gel de Baño",
    category: "🧴 Limpieza & Equilibrio",
    desc: "Gel de baño con extracto de Ganoderma. Limpia profundamente, descongestiona y equilibra el pH corporal. 250 ml.",
    img: "/images/dermocosmetica-ganozhi-gel-bano.png",
    badge: "Natural",
    price: "45.000",
  },
  {
    name: "Ganozhi Shampoo",
    category: "💆 Cuidado Capilar",
    desc: "Shampoo con Ganoderma y Vitamina B5. Limpia, nutre desde la raíz hasta las puntas y fortalece con queratina hidrolizada. 250 ml.",
    img: "/images/dermocosmetica-ganozhi-shampoo.png",
    badge: "Natural",
    price: "48.000",
  },
  {
    name: "Smilife Shampoo Keratina & Turmalina",
    category: "💆 Cuidado Capilar Premium",
    desc: "Shampoo con keratina hidrolizada y turmalina natural. Limpia, purifica y transforma la suavidad de tu cabello. 265 ml.",
    img: "/images/dermocosmetica-smilife-shampoo-keratina.png",
    badge: "Premium",
    price: "58.000",
  },
  {
    name: "Smilife Gel de Baño Turmalina",
    category: "🧴 Limpieza & Energía",
    desc: "Gel de ducha con turmalina natural. Elimina impurezas, hidrata y conecta con tu energía. Piel linda, tersa y fresca. 265 ml.",
    img: "/images/dermocosmetica-smilife-gel-turmalina.png",
    badge: "Premium",
    price: "52.000",
  },
];

export const saludOral = [
  {
    name: "Green World Herbs Fresh Mint",
    category: "Salud Oral · Pasta dental",
    desc: "Pasta herbal medicinal con xilitol y menta fresca. 100% natural. 120 g.",
    img: "/images/oral-herbs-mint.png",
    price: "38.000",
  },
  {
    name: "HGW Turmalina Negra",
    category: "Salud Oral · Pasta dental",
    desc: "Pasta dental de turmalina negra. Remineraliza y fortalece. Sin flúor. 120 g.",
    img: "/images/oral-tourmaline-black.png",
    price: "38.000",
  },
  {
    name: "Smilife Turmalina Blanca",
    category: "Salud Oral · Pasta dental",
    desc: "Dientes más blancos desde el primer uso. Con turmalina. Sin parabenos. 120 g.",
    img: "/images/oral-smilife.png",
    price: "22.500",
  },
  {
    name: "Ganozhi Toothpaste",
    category: "Salud Oral · Pasta dental",
    desc: "Pasta dental con extracto de Ganoderma. Protección natural contra caries. 150 g.",
    img: "/images/oral-ganozhi.png",
    badge: "Nuevo",
    price: "49.500",
  },
];

export const jabones = [
  {
    name: "Jabón Ganozhi",
    category: "Jabones · Natural",
    desc: "Jabón con extracto de Ganoderma lucidum. Limpieza profunda y cuidado natural para una piel más saludable.",
    img: "/images/jabon-ganozhi.png",
    badge: "Natural",
    price: "41.000",
  },
  {
    name: "Jabón de Turmalina",
    category: "Jabones · Mineral",
    desc: "100% natural con turmalina. Para patologías de piel, pelo y uñas. Limpieza profunda, fortalece y revitaliza. Corporal & Facial.",
    img: "/images/jabon-turmalina-nuevo.png",
    badge: "Premium",
    price: "24.500",
  },
  {
    name: "Jabón Aceite de Oliva & Miel",
    category: "Jabones · Natural",
    desc: "100% natural. Para todo tipo de piel. Nutre, hidrata profundamente y revitaliza. Una experiencia que cuida tu piel. Facial & Corporal.",
    img: "/images/jabon-aceite-oliva.png",
    badge: "Natural",
    price: "24.500",
  },
];

export const higieneBucal = [
  {
    name: "Pasta Dental Miel de Abejas · 200 g",
    category: "🦷 Protección Natural",
    desc: "Elimina caries, sarro y placa bacteriana. Aliento fresco duradero y dientes más blancos. Con propolio + té verde antioxidante + miel de abejas. Fórmula natural Atomy.",
    img: "/images/oral-pasta-propolio.png",
    badge: "Natural",
    price: "32.000",
  },
  {
    name: "Pasta Dental Miel de Abejas · 50 g",
    category: "🦷 Protección Natural",
    desc: "La misma fórmula natural en presentación mini. Ideal para viajes o para probarla. Con propolio, té verde y miel de abejas. Atomy.",
    img: "/images/oral-pasta-propolio.png",
    badge: "Natural",
    price: "13.500",
  },
  {
    name: "Cepillo Dental Antibacteriano para Adultos",
    category: "🦷 Higiene Premium",
    desc: "Cerdas antibacterianas bañadas en oro. Certificación FDA y KIFA internacional. Limpieza profunda en zonas posteriores. Protege encías y cuida tu sonrisa.",
    img: "/images/oral-cepillo-adultos.png",
    badge: "Premium",
    price: "15.500",
  },
  {
    name: "Kit Viajero Sistema de Cuidado Oral",
    category: "✈️ Kit Familiar",
    desc: "4 productos en estuche transparente de lujo: cepillo antibacteriano, mini cepillo interdental, pasta dental Propolio. Ideal para viajes. Para toda la familia.",
    img: "/images/oral-kit-viajero.png",
    badge: "Bestseller",
    price: "38.500",
  },
  {
    name: "Spray Cuidado Bucal Green Propolis",
    category: "🌿 Frescura Instantánea",
    desc: "Propólio verde de alta calidad de la selva del Brasil. Frescura instantánea, protección bucal y cuidado natural para toda la familia. Fácil de usar en cualquier lugar.",
    img: "/images/oral-spray-propolio.png",
    badge: "Natural",
    price: "145.000",
  },
];

export const bloqueadores = [
  {
    name: "Atomy Sun Stick FPS 50+",
    category: "☀️ Protección Solar",
    desc: "Protección solar en barra. FPS 50+ PA++++. Ligero, sin residuo graso. Para todo tipo de piel.",
    img: "/images/bloqueador-sun-stick.png",
    badge: "Premium",
    price: "74.500",
  },
  {
    name: "Atomy Essence Sun SPF 50+",
    category: "☀️ Protección Solar",
    desc: "Protector solar esencia con ingredientes naturales. Mejora arrugas y aclara el tono. SPF 50+.",
    img: "/images/bloqueador-essence-sun.png",
    badge: "Premium",
    price: "78.500",
  },
  {
    name: "Atomy Absolute Snow",
    category: "☀️ Protección Total 360°",
    desc: "Protección total UVA/UVB. Ingredientes naturales que aclaran, hidratan y protegen tu piel. PRODUCTO PREMIUM.",
    img: "/images/bloqueador-snow.png",
    badge: "Premium",
    price: "85.000",
  },
  {
    name: "Atomy Protector Solar Beige",
    category: "☀️ Cosmética Funcional",
    desc: "Cobertura ligera que unifica el tono de piel. Protección 360° continua. Hidrata y cuida naturalmente.",
    img: "/images/bloqueador-beige.png",
    badge: "Premium",
    price: "75.500",
  },
];

// Celion — organizados por BENEFICIO PRINCIPAL
// Grupo A: Energía y Vitalidad
// Grupo B: Bienestar Integral & Detox
export const celionProducts = [
  // ── GRUPO A: Energía y Vitalidad ──────────────────
  {
    name: "Cellergy BOOST®",
    subtitle: "⚡ Energía y Vitalidad",
    tagline: "Energía celular avanzada para cuerpo y mente. Actívate sin estimulantes artificiales.",
    img: "/images/celion-boost.jpeg",
    bullets: [
      "Activa tu energía desde la célula",
      "Mejora el enfoque y el rendimiento mental",
      "Antioxidantes de alta biodisponibilidad",
    ],
    price: "270.000",
  },
  {
    name: "NEUROcell®",
    subtitle: "🧠 Enfoque y Claridad Mental",
    tagline: "Tu cerebro al máximo. Más concentración, menos estrés, mejor rendimiento.",
    img: "/images/celion-neurocell.jpeg",
    bullets: [
      "Potencia memoria y concentración",
      "Reduce la fatiga y el estrés mental",
      "Mejora el biorritmo y el estado de ánimo",
    ],
    price: "270.000",
  },
  // ── GRUPO B: Bienestar Integral & Detox ───────────
  {
    name: "Celion POWER®",
    subtitle: "💚 Bienestar Integral",
    tagline: "Nutrición celular avanzada para revitalizar tu organismo desde el interior.",
    img: "/images/celion-power.jpeg",
    bullets: [
      "Regeneración celular profunda",
      "Fortalece y activa el sistema inmune",
      "Fórmula única con +240 compuestos naturales",
    ],
    price: "600.000",
  },
  {
    name: "MUNO T®",
    subtitle: "🍃 Detox y Equilibrio Natural",
    tagline: "Infusión herbal que apoya la limpieza natural de tu organismo día a día.",
    img: "/images/celion-munot.jpeg",
    bullets: [
      "Apoya la desintoxicación de colon e hígado",
      "Estimula la digestión y el equilibrio",
      "Ingredientes herbales 100% naturales",
    ],
    price: "80.000",
  },
];

// Tarjetas de la línea Adultos mayores que se muestran en Bienestar Integral (Multydrink ya está en la sección y no se repite).
// Los textos salen de cada infografía; solo Cellagen GLOW lleva precio porque ya lo tenía en el sitio.
export const adultosMayoresBienestar = [
  {
    name: "Calcio para Adultos",
    category: "🦴 Huesos y Articulaciones",
    desc: "Mezcla en polvo a base de leche descremada con hueso de vaca, vitaminas y minerales. Provee rigidez y fortaleza a los huesos, dientes y encías.",
    img: "/images/adultos-calcio.png",
    badge: "Adultos mayores",
  },
  {
    name: "Probióticos 10+",
    category: "🌿 Salud Digestiva",
    desc: "Ayuda a balancear y equilibrar tu salud digestiva. 12 cepas de probióticos y 3 mil millones de UFC por sobre. Caja x 30 sobres.",
    img: "/images/adultos-probioticos.png",
    badge: "Adultos mayores",
  },
  {
    name: "Cellagen GLOW",
    category: "🌟 Belleza & Piel",
    desc: "Colágeno hidrolizado de Celion con Verisol®, Fortigel® y Fortibone®: piel, articulaciones y estructura ósea.",
    img: "/images/adultos-colageno.png",
    badge: "Adultos mayores",
    price: "280.000",
  },
  {
    name: "Biomega",
    category: "💙 Omega-3",
    desc: "Omega-3 esencial para toda tu familia. Aceite de pescado 2000 mg, DHA 500 mg, EPA 600 mg y Vitamina D. Contenido: 56 cápsulas.",
    img: "/images/adultos-biomega.png",
    badge: "Adultos mayores",
  },
  {
    name: "E-Omega 3",
    category: "💙 Omega-3",
    desc: "Aceite de pescado refinado de alta pureza con EPA, DHA y Vitamina E. Frasco con 180 cápsulas blandas.",
    img: "/images/adultos-eomega.png",
    badge: "Adultos mayores",
  },
  {
    name: "USANA Probiotic",
    category: "🌿 Salud Digestiva",
    desc: "Probióticos que pueden ayudar a normalizar las funciones digestivas y regenerar la flora intestinal. Caja con 14 sobres.",
    img: "/images/adultos-usana-probiotico.png",
    badge: "Adultos mayores",
  },
];

export const productosEstrella = [
  // ☕ ENERGÍA NATURAL
  {
    name: "Lingzhi Black Coffee 2 en 1",
    category: "☕ Energía Natural",
    desc: "Café negro con extracto de Ganoderma lucidum. El ritual de cada mañana con un propósito real.",
    img: "/images/cafe-lingzhi.png",
    badge: "Bestseller",
    price: "115.000",
  },
  {
    name: "Zhi Mocha",
    category: "☕ Energía Natural",
    desc: "Café moca con Ganoderma Lucidum. Sabor cremoso e irresistible con el poder del Reishi. Ideal para toda la familia.",
    img: "/images/cafe-zhimocha-poster.png",
    badge: "Natural",
    price: "113.500",
  },
  // 🌿 INMUNIDAD & BIENESTAR
  {
    name: "Línea Ganoterapia",
    category: "🌿 Inmunidad & Bienestar",
    desc: "Reishlgano (RG) + Ganocelium (GL) + Spirulina. El trío que fortalece tu sistema inmune y tu vitalidad celular.",
    img: "/images/ganoterapia-banner.png",
    badge: "Premium",
    price: "299.000",
  },
  // 🌟 BELLEZA & PIEL
  {
    name: "Colágeno Glow",
    category: "🌟 Belleza & Piel",
    desc: "Tu piel no necesita filtros, necesita ciencia. Colágeno Glow de Celion: luminosidad, firmeza y juventud real.",
    img: "/images/celion-colageno-glow.png",
    badge: "Nuevo",
    price: "280.000",
  },
  // 🌱 RENOVACIÓN CELULAR
  {
    name: "StemRenu",
    category: "🌱 Renovación Celular",
    desc: "Rejuvenecer y renovar desde adentro. Bioactivos supercargados que apoyan la señalización celular saludable.",
    img: "/images/stemrenu-poster.png",
    badge: "Premium",
    price: "420.000",
  },
  // 🧠 COGNITIVO & CELULAR
  {
    name: "NEUROcell",
    category: "🧠 Rendimiento Cognitivo",
    desc: "Potencia tu cerebro con claridad mental, concentración y memoria. Fórmula avanzada Celion.",
    img: "/images/celion-neurocell-nuevo.png",
    badge: "Premium",
    price: "270.000",
  },
];

export const ninosProducts = [
  {
    name: "Calcio Nutritivo Infantil",
    badge: "🟡 Crecimiento fuerte",
    badgeClass: "bg-amber-100 text-amber-700",
    desc: "Crecen fuertes, sanos y felices. Calcio + Zinc + Vitamina D para huesos, dientes y sistema nervioso. 10 sobres.",
    img: "/images/ninos-calcio.png",
    price: "130.500",
    waMsg: "Hola Yesit! Me interesa el Calcio Nutritivo Infantil para mi hijo/a. ¿Cómo lo consigo? 🧒🌿",
  },
  {
    name: "Spirulina",
    badge: "🟢 Defensas naturales",
    badgeClass: "bg-green-100 text-green-700",
    desc: "Un superalimento 100% natural. Combate la desnutrición, previene la anemia y fortalece el sistema inmunológico. 120 tabletas.",
    img: "/images/ninos-spirulina.png",
    price: "119.500",
    waMsg: "Hola Yesit! Me interesa la Spirulina para niños. ¿Me cuentas más? 🌿",
  },
  {
    name: "Cocozhi",
    badge: "🟣 Rutina diaria",
    badgeClass: "bg-purple-100 text-purple-700",
    desc: "Desayuno nutritivo que los niños aman. Chocolate con Ganoderma: antioxidante, fortalece defensas y apoya el crecimiento balanceado. 20 sobres.",
    img: "/images/ninos-cocozhi.png",
    price: "114.500",
    waMsg: "Hola Yesit! Me interesa el Cocozhi para niños. ¿Cómo lo pido? 🍫🌿",
  },
  {
    name: "Cepillo Dental para Niños",
    badge: "🔵 Higiene saludable",
    badgeClass: "bg-sky-100 text-sky-700",
    desc: "Cerdas antibacterianas bañadas en polvo de oro. Certificación KIFA. Diseñado para manitas pequeñas y bocas en crecimiento.",
    img: "/images/ninos-cepillo.png",
    price: "17.500",
    waMsg: "Hola Yesit! Me interesa el Cepillo Dental Antibacteriano para niños. ¿Cuánto vale? 🦷🌿",
  },
];

// Lo que de verdad se muestra en el inicio. La página y el buscador usan estas mismas listas.
export const bienestarVisibles = [
  ...bebidasLiquidas.filter((p) => p.name === "Multydrink"),
  ...productosEstrella.filter((p) => p.name === "StemRenu"),
  ...adultosMayoresBienestar,
];
export const ninosVisibles = ninosProducts.slice(3);
export const cuidadoVisibles = cuidadoPersonal.slice(2);
export const jabonesVisibles = jabones.slice(1);
export const saludOralVisibles = saludOral.filter((_, i) => i !== 3);
