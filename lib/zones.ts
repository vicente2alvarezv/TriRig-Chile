import type { Zone } from "@/lib/catalog";

/**
 * Official TriRig photo of a full triathlon build (Canyon TT bike, Beta System behind the saddle,
 * BTA bottle, Alpha cockpit, disc brakes). 2000 × 1500. Hotlinked until the brand kit arrives.
 */
export const BIKE_PHOTO = {
  src: "https://cdn.shopify.com/s/files/1/0561/0848/2729/files/08-beta-system-riding.jpg",
  width: 2000,
  height: 1500,
  alt: "Triatleta en posición aero sobre una bici de contrarreloj con hidratación TriRig adelante y detrás del sillín",
};

/**
 * Hand-traced outlines of each part on BIKE_PHOTO (photo pixels). Checked against a coordinate grid
 * with scripts/trace-grid.mjs; if the photo changes, these must be traced again.
 */
const SHAPES = {
  trasera:
    "M450 385 L470 370 L500 366 L640 366 L690 369 L698 390 L696 415 L680 430 L648 435 L642 452 L668 478 L700 515 L735 540 L752 552 L745 565 L712 563 L682 548 L655 520 L625 498 L605 512 L560 518 L470 516 L430 512 L405 505 L402 490 L410 470 L425 455 L450 447 L470 444 L480 438 L470 430 L455 420 L448 402 Z",
  delantera: "M1352 425 L1370 415 L1440 410 L1452 400 L1500 400 L1505 415 L1500 445 L1490 470 L1470 485 L1420 488 L1365 485 L1350 470 L1348 445 Z",
  apoyabrazos: "M1240 590 L1262 572 L1320 560 L1400 545 L1460 532 L1490 535 L1495 555 L1470 585 L1430 605 L1360 622 L1290 628 L1252 620 Z",
  cockpit:
    "M1290 640 L1340 625 L1370 630 L1372 680 L1400 668 L1450 670 L1520 686 L1600 690 L1600 708 L1580 712 L1570 740 L1545 775 L1525 782 L1520 770 L1545 735 L1548 712 L1470 712 L1440 730 L1395 745 L1385 735 L1420 712 L1372 716 L1370 790 L1300 800 L1295 720 L1250 712 L1250 690 L1295 686 Z",
  // Disc rotor (slightly elliptical in perspective) + caliper.
  frenos: "M1304 1085 A70 64 0 1 0 1444 1085 A70 64 0 1 0 1304 1085 Z M1300 1022 L1345 1018 L1362 1042 L1352 1080 L1312 1082 L1298 1060 Z",
};

/** The five places on a triathlon bike where TriRig parts go, in the order the story tells them. */
export interface ZoneInfo {
  id: Zone;
  title: string;
  short: string;
  body: string;
  /** Product slugs, most representative first. */
  products: string[];
  /** Where the part is on BIKE_PHOTO, in % of its width / height (hotspot + leader line start). */
  spot: { x: number; y: number };
  /** Where the name label sits, in % of the photo, clear of the part. */
  label: { x: number; y: number };
  /** Outline of the part on BIKE_PHOTO, as an SVG path in photo pixels (2000 × 1500), traced by hand. */
  shape: string;
}

export const ZONES: ZoneInfo[] = [
  {
    id: "cockpit",
    title: "Manubrio y potencia",
    short: "Cockpit",
    body: "El centro de tu posición aero: dónde van tus manos y qué tan bajo vas. El Alpha Prime se ajusta en altura con un solo perno.",
    products: ["alpha-prime", "sigma-one", "dragonflies", "super-x-plate"],
    spot: { x: 71, y: 46.5 },
    label: { x: 96, y: 66 },
    shape: SHAPES.cockpit,
  },
  {
    id: "apoyabrazos",
    title: "Apoyabrazos",
    short: "Apoyabrazos",
    body: "Sostienen tu peso durante horas. Si vas cómodo, aguantas más tiempo agachado. Cinco modelos Scoops, de espalda abierta o cerrada.",
    products: ["high-side-evo-arm-cups", "ultimate-evo-arm-cups", "carbon-arm-cups", "signature-arm-cups", "mini-arm-cups"],
    spot: { x: 68, y: 38.5 },
    label: { x: 47, y: 47 },
    shape: SHAPES.apoyabrazos,
  },
  {
    id: "delantera",
    title: "Hidratación delantera",
    short: "Entre los brazos",
    body: "La caramagiola entre los brazos (BTA) te deja tomar agua sin salir de la posición aero. Placa, riser, riel y elevador para dejarla justo donde la quieres.",
    products: ["hydra-carbon-aero-bottle", "bta-pro-bundle", "bta-basic-bundle", "kappa-bullet", "bta-elevator", "multi-bottle-bta-rail", "universal-bta-adapter-plate", "bta-riser"],
    spot: { x: 71.5, y: 29.5 },
    label: { x: 96, y: 17 },
    shape: SHAPES.delantera,
  },
  {
    id: "trasera",
    title: "Hidratación trasera",
    short: "Detrás del sillín",
    body: "Detrás del sillín, a la sombra de tu cuerpo: hasta tres caramagiolas para las distancias largas con el Beta System.",
    products: ["beta-system", "kappa-saddle-cage"],
    spot: { x: 28, y: 29 },
    label: { x: 4, y: 12 },
    shape: SHAPES.trasera,
  },
  {
    id: "frenos",
    title: "Frenos y cierres",
    short: "Frenos",
    body: "Frenos aero Omega y cierres Styx de 19 g el par: los detalles que también suman.",
    products: ["omega-one", "omega-sl", "styx-sl"],
    spot: { x: 68.5, y: 72.5 },
    label: { x: 96, y: 60 },
    shape: SHAPES.frenos,
  },
];
