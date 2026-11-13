import type { Zone } from "@/lib/catalog";

/** The five places on a triathlon bike where TriRig parts go, in the order the story tells them. */
export interface ZoneInfo {
  id: Zone;
  title: string;
  short: string;
  body: string;
  /** Product slugs, most representative first. */
  products: string[];
}

export const ZONES: ZoneInfo[] = [
  {
    id: "cockpit",
    title: "Manubrio y potencia",
    short: "Cockpit",
    body: "El centro de tu posición aero: dónde van tus manos y qué tan bajo vas. El Alpha Prime se ajusta en altura con un solo perno.",
    products: ["alpha-prime", "sigma-one", "dragonflies", "super-x-plate"],
  },
  {
    id: "apoyabrazos",
    title: "Apoyabrazos",
    short: "Apoyabrazos",
    body: "Sostienen tu peso durante horas. Si vas cómodo, aguantas más tiempo agachado. Cinco modelos Scoops, de espalda abierta o cerrada.",
    products: ["high-side-evo-arm-cups", "ultimate-evo-arm-cups", "carbon-arm-cups", "signature-arm-cups", "mini-arm-cups"],
  },
  {
    id: "delantera",
    title: "Hidratación delantera",
    short: "Entre los brazos",
    body: "La caramagiola entre los brazos (BTA) te deja tomar agua sin salir de la posición aero. Placa, riser, riel y elevador para dejarla justo donde la quieres.",
    products: ["hydra-carbon-aero-bottle", "bta-pro-bundle", "bta-basic-bundle", "kappa-bullet", "bta-elevator", "multi-bottle-bta-rail", "universal-bta-adapter-plate", "bta-riser"],
  },
  {
    id: "trasera",
    title: "Hidratación trasera",
    short: "Detrás del sillín",
    body: "Detrás del sillín, a la sombra de tu cuerpo: hasta tres caramagiolas para las distancias largas con el Beta System.",
    products: ["beta-system", "kappa-saddle-cage"],
  },
  {
    id: "frenos",
    title: "Frenos y cierres",
    short: "Frenos",
    body: "Frenos aero Omega y cierres Styx de 19 g el par: los detalles que también suman.",
    products: ["omega-one", "omega-sl", "styx-sl"],
  },
];
