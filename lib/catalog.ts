/**
 * TriRig Chile catalog: real TriRig products (names, options and photos from the official store,
 * tririg.com), described in Spanish. Chilean prices and stock are pending (PLAN R1): no CLP amount
 * is shown until the distributor confirms it.
 */
export type Kind = "cockpit" | "apoyabrazos" | "hidratacion-delantera" | "hidratacion-trasera" | "frenos" | "accesorios";

/** Where the part goes on the bike (used by the bike drawing). */
export type Zone = "cockpit" | "apoyabrazos" | "delantera" | "trasera" | "frenos";

export const KIND_LABEL: Record<Kind, string> = {
  cockpit: "Manubrios y potencias",
  apoyabrazos: "Apoyabrazos",
  "hidratacion-delantera": "Hidratación delantera",
  "hidratacion-trasera": "Hidratación trasera",
  frenos: "Frenos y cierres",
  accesorios: "Accesorios",
};

export const KIND_ZONE: Partial<Record<Kind, Zone>> = {
  cockpit: "cockpit",
  apoyabrazos: "apoyabrazos",
  "hidratacion-delantera": "delantera",
  "hidratacion-trasera": "trasera",
  frenos: "frenos",
};

export interface Product {
  slug: string;
  name: string;
  kind: Kind;
  /** One line under the name. */
  tagline: string;
  /** Short facts in Spanish, taken from the manufacturer's description. */
  points: string[];
  /** Variants as sold by TriRig. */
  options?: { label: string; values: string[] };
  images: string[];
  /** CLP price once the distributor confirms it. */
  price?: number;
  isNew?: boolean;
}

const CDN = "https://cdn.shopify.com/s/files/1/0561/0848/2729/files/";
const img = (...files: string[]) => files.map((f) => CDN + f);

const BACK = { label: "Espalda", values: ["Abierta", "Cerrada"] };

export const PRODUCTS: Product[] = [
  // Hidratación trasera
  {
    slug: "beta-system",
    name: "Beta System",
    kind: "hidratacion-trasera",
    tagline: "Hidratación detrás del sillín, hasta 3 caramagiolas",
    points: [
      "Lleva una, dos o tres caramagiolas detrás del sillín, en casi cualquier posición y ángulo.",
      "Dos montajes: a los rieles del sillín (Saddle Clamp) o directo al cuadro (Direct Mount).",
      "Reemplaza a los modelos Beta 45, Beta 63 y Beta One.",
    ],
    options: { label: "Montaje", values: ["Saddle Clamp", "Direct Mount"] },
    images: img("01-beta-system-saddle-clamp-3-cage.jpg"),
    isNew: true,
  },
  {
    slug: "kappa-saddle-cage",
    name: "Kappa Carbon Saddle Cage",
    kind: "hidratacion-trasera",
    tagline: "Portacaramagiola de carbono para detrás del sillín",
    points: ["Diseñado para que la caramagiola no se caiga detrás del sillín.", "De fibra de carbono, pensado para triatlón."],
    images: img("KappaSaddleBottleCage_15_b9d7b5d9-b479-4a2a-91a4-5a153f92d90d.jpg", "SaddleBottleMount-Single.jpg", "SaddleBottleMount-Double.jpg"),
  },

  // Hidratación delantera
  {
    slug: "bta-pro-bundle",
    name: "BTA Pro Kit",
    kind: "hidratacion-delantera",
    tagline: "Sistema completo de hidratación entre los brazos",
    points: ["Incluye placa universal BTA, BTA Elevator, riel multi-caramagiola y Kappa Cage.", "Ajusta altura e inclinación de la caramagiola con precisión."],
    images: img("IMG_2657copy2.jpg", "BTAProBundle.webp"),
  },
  {
    slug: "bta-basic-bundle",
    name: "BTA Starter Kit",
    kind: "hidratacion-delantera",
    tagline: "Todo para empezar con hidratación entre los brazos",
    points: ["Incluye placa universal BTA, riser y riel multi-caramagiola.", "Pensado para quienes debutan o para entrenar todos los días."],
    images: img("IMG_2662copy2.jpg", "BTABasicBundle.webp"),
  },
  {
    slug: "hydra-carbon-aero-bottle",
    name: "Hydra Carbon Aero Bottle",
    kind: "hidratacion-delantera",
    tagline: "Caramagiola aero de 700 ml con portacaramagiola de carbono",
    points: ["Hecha para ir entre los brazos (BTA) y mantener limpio el frente de la bici.", "La pajilla se monta adelante o arriba de la caramagiola."],
    options: { label: "Versión", values: ["Negra, completa", "Blanca translúcida, completa", "Negra, solo caramagiola", "Blanca translúcida, solo caramagiola"] },
    images: img("Hydra-Carbon-Aero-Bottle-Black.jpg", "Timeline-1_01_09_54_07.jpg"),
  },
  {
    slug: "kappa-bullet",
    name: "Kappa Bullet",
    kind: "hidratacion-delantera",
    tagline: "Guardado aero entre los brazos, con soporte de computador",
    points: ["Lleva la nutrición de carrera al alcance de la mano.", "Soporte de computador removible para un cockpit integrado.", "Según TriRig, ahorra entre 4 y 6 watts."],
    options: { label: "Versión", values: ["Kappa Bullet", "Soporte de computador", "Completo"] },
    images: img("GIF_01_00_42_20.jpg", "GIF_01_00_42_20b.jpg", "GIF_01_00_05_07.jpg"),
    isNew: true,
  },
  {
    slug: "bta-elevator",
    name: "BTA Elevator",
    kind: "hidratacion-delantera",
    tagline: "Soporte ajustable para la caramagiola entre los brazos",
    points: ["Regula altura e inclinación de la caramagiola BTA.", "Sirve para casi cualquier configuración de manubrio aero."],
    images: img("DSC00047-logo.jpg", "DSC00038-logo.jpg", "DSC00035-logo.jpg"),
  },
  {
    slug: "multi-bottle-bta-rail",
    name: "Multi-Bottle BTA Rail",
    kind: "hidratacion-delantera",
    tagline: "Riel para ubicar la caramagiola donde te acomode",
    points: ["Más opciones de posición para la caramagiola entre los brazos.", "Sirve para cualquier configuración de montaje BTA."],
    images: img("DSC03255.jpg", "diagram3.jpg", "DSC03260.jpg"),
  },
  {
    slug: "universal-bta-adapter-plate",
    name: "Universal BTA Adaptor Plate",
    kind: "hidratacion-delantera",
    tagline: "Placa bajo los apoyabrazos para montar la caramagiola",
    points: ["Se instala solo debajo de los apoyabrazos.", "Base para montar una caramagiola o un riser entre los brazos."],
    options: { label: "Ancho", values: ["Angosta 150 mm", "Estándar 200 mm", "Extra ancha 280 mm"] },
    images: img("DSC00118.jpg", "DSC00133.webp", "plate1.jpg"),
  },
  {
    slug: "bta-riser",
    name: "BTA Bottle Mount Riser",
    kind: "hidratacion-delantera",
    tagline: "Eleva la caramagiola entre los brazos",
    points: ["Mejora la ergonomía de la caramagiola entre los brazos.", "Se adapta a casi cualquier montaje BTA."],
    options: { label: "Versión", values: ["Riser", "Riser + espaciadores", "Solo espaciadores"] },
    images: img("bta-riser-tririg-1.jpg", "diagram4.jpg", "bta-riser-tririg-2.webp"),
  },

  // Apoyabrazos
  {
    slug: "ultimate-evo-arm-cups",
    name: "Ultimate EVO Arm Cups",
    kind: "apoyabrazos",
    tagline: "Apoyabrazos Scoops de fibra de carbono",
    points: ["Lo más alto de la línea Scoops: carbono ultraliviano.", "Pensados para aerodinámica, comodidad y control."],
    options: BACK,
    images: img("Ultimate_EVO_Arm_Cups_Open.jpg", "10-Ultimate-Evo-Closed-3.jpg"),
  },
  {
    slug: "high-side-evo-arm-cups",
    name: "High Side EVO Arm Cups",
    kind: "apoyabrazos",
    tagline: "Paredes altas para un brazo bien sujeto",
    points: ["Más soporte y estabilidad para quienes quieren ir firmes en la posición.", "También con almohadillas de repuesto."],
    options: BACK,
    images: img("07-Evo-Open-3.jpg", "08-Evo-Closed-3.jpg"),
  },
  {
    slug: "carbon-arm-cups",
    name: "Carbon Arm Cups",
    kind: "apoyabrazos",
    tagline: "La versión de carbono de los Mini",
    points: ["Más comodidad en la posición aero.", "También con almohadillas de repuesto."],
    options: BACK,
    images: img("03-Carbon-Open-3.jpg", "04-Carbon-Closed-3.jpg"),
  },
  {
    slug: "signature-arm-cups",
    name: "Signature Arm Cups",
    kind: "apoyabrazos",
    tagline: "Livianos y resistentes, en ThermoPlast™",
    points: ["Material ThermoPlast™: liviano y muy resistente.", "También con almohadillas de repuesto."],
    options: BACK,
    images: img("05-Signature-Open-3.jpg", "06-Signature-Closed-3.jpg"),
  },
  {
    slug: "mini-arm-cups",
    name: "Mini Arm Cups",
    kind: "apoyabrazos",
    tagline: "Compactos y compatibles con todo TriRig",
    points: ["Funcionan con todas las versiones de manubrio aero TriRig.", "También con almohadillas de repuesto."],
    options: BACK,
    images: img("01-Mini-Open-3.jpg", "02-Mini-Closed-3.jpg"),
  },

  // Cockpit
  {
    slug: "alpha-prime",
    name: "Alpha Prime",
    kind: "cockpit",
    tagline: "Manubrio aero de carbono, armado a tu medida",
    points: [
      "Manubrio aero universal, con diseño patentado.",
      "Altura (stack) ajustable de forma continua con un solo perno.",
      "Montaje para caramagiola entre los brazos (BTA) y para Dragonflies.",
    ],
    options: { label: "Monoposte y Dragonfly", values: ["Estándar + Dragonfly", "Estándar + High Tilt", "XL + Dragonfly", "XL + High Tilt"] },
    images: img(
      "Timeline-1_01_22_03_16_2.jpg",
      "alpha-prime-bike_standard-monopost-dragonfly_no-extensions_no-arm-cups.webp",
      "alpha-prime-bike_standard-monopost-dragonfly_gamma-24-alloy_closed-back-signature-arm-cups.webp",
    ),
  },
  {
    slug: "sigma-one",
    name: "Sigma One",
    kind: "cockpit",
    tagline: "Potencia aero de carbono",
    points: ["Para bicis de ruta, triatlón o híbridas.", "Nace del sistema Alpha One."],
    options: { label: "Versión", values: ["Potencia", "Potencia + kit de compatibilidad", "Potencia + kit + Dragonfly universal"] },
    images: img("sigma-one-aero-stem-tririg-1.jpg", "sigma-one-aero-stem-tririg-4.webp", "sigma-one-aero-stem-tririg-2.webp"),
  },
  {
    slug: "dragonflies",
    name: "Alpha Prime Dragonflies",
    kind: "cockpit",
    tagline: "Ubica apoyabrazos y extensiones con precisión de bike fit",
    points: ["Solo para los sistemas Alpha One y Alpha Prime.", "Versión High Tilt para más inclinación."],
    options: { label: "Estilo", values: ["Universal", "Universal + abrazaderas", "High Tilt", "High Tilt + abrazaderas"] },
    images: img("ALPADF03_1aca7d6b-b53b-4b78-a4ef-89f031800396.webp", "2026-08-02-High-Tilt-Dragonfly-Launch_7989e166-e64d-472c-b997-60e7e0535a9a.jpg"),
  },
  {
    slug: "super-x-plate",
    name: "Super-X Adaptor Plate",
    kind: "cockpit",
    tagline: "Más rango de ajuste para el manubrio aero de tu bici",
    points: ["Se instala sin modificar la bici (plug-and-play).", "Hay una versión para cada modelo: revisa la tuya."],
    options: { label: "Para tu bici", values: ["Cervélo", "Trek Speed Concept Disc", "Felt IA 2.0", "Profile Wing", "Canyon CFR", "Profile Sonic", "Argon E119"] },
    images: img("DSC01306.jpg", "DSC01309.jpg", "DSC01307.jpg"),
  },

  // Frenos y cierres
  {
    slug: "omega-one",
    name: "Omega One",
    kind: "frenos",
    tagline: "Freno aero para bicis de contrarreloj",
    points: ["Un referente de los frenos aero por casi una década."],
    options: { label: "Cantidad", values: ["1 freno", "Par"] },
    images: img("omega-one-aero-brake-tririg-1.jpg", "omega-one-aero-brake-tririg-8.webp", "omega-one-aero-brake-tririg-2.webp"),
  },
  {
    slug: "omega-sl",
    name: "Omega SL",
    kind: "frenos",
    tagline: "Freno de llanta liviano",
    points: ["La mecánica del Omega One en una versión más liviana."],
    options: { label: "Cantidad", values: ["1 freno", "Par"] },
    images: img("omega-sl-tririg-1.jpg", "omega-sl-tririg-2.webp", "omega-sl-tririg-4.webp"),
  },
  {
    slug: "styx-sl",
    name: "Styx SL",
    kind: "frenos",
    tagline: "Cierres de rueda de 19 g el par",
    points: ["Para quienes cuentan cada gramo."],
    images: img("styx-sl-tririg-1.jpg", "styx-sl-tririg-2.webp", "styx-sl-tririg-3.webp"),
  },

  // Accesorios
  {
    slug: "kappa-cage",
    name: "Kappa Carbon Cage",
    kind: "accesorios",
    tagline: "Portacaramagiola de carbono de máximo agarre",
    points: ["Diseñado con un solo objetivo: el máximo agarre de la caramagiola."],
    images: img("kappa-carbon-cage-tririg.webp", "kappa-cage-tririg-1.jpg", "kappa-cage-tririg-2.webp"),
  },
  {
    slug: "kappa-capsule",
    name: "Kappa Capsule",
    kind: "accesorios",
    tagline: "Guardado aero para entre los brazos o detrás del sillín",
    points: ["Capacidad para más de 10 geles.", "Para triatlón y contrarreloj."],
    images: img("Kappa-Capsule-Launch_01_00_14_17.jpg", "Kappa-Capsule-Launch_01_00_17_22.jpg"),
    isNew: true,
  },
  {
    slug: "tr-water-bottle-750",
    name: "Caramagiola TR 750 ml",
    kind: "accesorios",
    tagline: "Con tapa Watergate antigoteo",
    points: ["750 ml para las salidas largas."],
    options: { label: "Color", values: ["Negra", "Naranja", "Translúcida"] },
    images: img("tr-water-bottle-750-black-white.webp", "tr-water-bottle-750-orange-white.webp", "tr-water-bottle-750-translucent-white.webp"),
  },
  {
    slug: "polymount",
    name: "Polymount",
    kind: "accesorios",
    tagline: "Soporte 3 en 1 para computador y accesorios",
    points: ["Uno de los soportes de computador más versátiles."],
    images: img("polymount-tririg-1.jpg", "polymount-tririg-2.webp", "polymount-tririg-3.webp"),
  },
  {
    slug: "chain-lube",
    name: "Lubricante de cadena TriRig × SILCA",
    kind: "accesorios",
    tagline: "Cera o aceite, hecho con SILCA",
    points: ["Super Secret: recubrimiento de cera.", "Synergetic: lubricante a base de aceite."],
    options: { label: "Tipo", values: ["Super Secret (cera)", "Synergetic (aceite)"] },
    images: img("chain-lube-tririg-1.jpg", "chain-lube-tririg-2.webp", "chain-lube-tririg-3.webp"),
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const byKind = (kind: Kind) => PRODUCTS.filter((p) => p.kind === kind);

export const BRAND = {
  name: "TriRig Chile",
  tagline: "Componentes aero para triatlón",
  /** Official wordmark, hotlinked from tririg.com until the brand kit arrives (PLAN R6). */
  logoWhite: "https://tririg.com/cdn/shop/files/tririg-white.png",
  logoBlack: "https://tririg.com/cdn/shop/files/tririg-black.png",
};
