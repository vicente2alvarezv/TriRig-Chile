import Image from "next/image";
import Link from "next/link";
import { Anatomy } from "@/components/anatomy";
import { QuoteListPreview } from "@/components/quote-preview";
import { DemoNotice } from "@/components/example-tag";
import { MotionProvider } from "@/components/motion";
import { ProductCard } from "@/components/product-card";
import { Rail } from "@/components/rail";
import { Splash } from "@/components/splash";
import { FilmHero, type FilmChapter } from "@/components/film-hero";
import { BRAND, byKind, getProduct, KIND_LABEL, PRODUCTS, type Kind } from "@/lib/catalog";

/**
 * Official TriRig Beta System launch film (desktop cut + vertical cut for phones), hotlinked from their
 * store until the brand kit is hosted here (PLAN R6). It has one cut at 3.75 s: the hand reaching back for
 * a bottle, then the rider settling into aero. The words change on that cut.
 */
const FILES = "https://cdn.shopify.com/s/files/1/0561/0848/2729/files/";
const FILM = {
  src: `${FILES}beta-system-launch-loop-desktop.mp4`,
  mobileSrc: `${FILES}beta-system-launch-loop-mobile.mp4`,
  poster: `${FILES}09-beta-system-riding-closeup.jpg`,
};
const CHAPTERS: FilmChapter[] = [
  {
    from: 0,
    label: "Hidratación trasera",
    title: "Toma agua sin frenar",
    cta: { text: "Ver Beta System", href: "/producto/beta-system" },
    readout: { value: "×3", name: "Caramagiolas detrás del sillín" },
  },
  {
    from: 3.75,
    label: "Posición aero",
    title: "Horas en posición aero",
    cta: { text: "Ver apoyabrazos", href: "/tienda?tipo=apoyabrazos" },
    readout: { value: "180 km", name: "Ciclismo de un Ironman" },
  },
];

const NEW_SLUGS = PRODUCTS.filter((p) => p.isNew).map((p) => p.slug);
const FEATURED = ["beta-system", "hydra-carbon-aero-bottle", "high-side-evo-arm-cups", "alpha-prime", "kappa-bullet", "bta-pro-bundle", "kappa-cage", "omega-one"];

const CATEGORIES: Kind[] = ["hidratacion-delantera", "hidratacion-trasera", "apoyabrazos", "cockpit", "frenos", "accesorios"];

/** Paraphrased from "TriRig vs other brands" on tririg.com. */
const PILLARS = [
  { title: "Aero primero", body: "Cada pieza se diseña, se prueba y se refina pensando en la velocidad.", icon: <path d="M4 26c8 0 12-12 22-12h10M4 18h12M8 32h18" /> },
  { title: "Un sistema modular", body: "Las piezas funcionan juntas: mejoras tu bici sin empezar de cero.", icon: <path d="M6 6h12v12H6zM22 22h12v12H22zM22 6h12v12H22zM18 12h4M28 18v4" /> },
  { title: "Ajuste fino", body: "Rangos de ajuste amplios para más posiciones y más cuerpos.", icon: <path d="M8 32V8M20 32V8M32 32V8M4 14h8M16 24h8M28 18h8" /> },
  { title: "Compatibilidad clara", body: "Guías de qué calza con tu bici y qué no, antes de comprar.", icon: <path d="M20 4l13 7v9c0 8-6 13-13 16C13 33 7 28 7 20v-9zM14 20l4 4 8-8" /> },
];

const MARQUEE = ["Nadar", "Pedalear", "Correr", "Aero", "Hidratación", "Apoyabrazos", "Alpha", "Beta", "Kappa", "Omega"];

export default function Home() {
  const beta = getProduct("beta-system")!;
  return (
    <MotionProvider>
      <Splash />
      <h1 className="sr-only">{`${BRAND.name}: ${BRAND.tagline}`}</h1>
      <FilmHero {...FILM} chapters={CHAPTERS} />

      {/* Launch: the newest product, big */}
      <section className="carbono border-b border-linea" aria-labelledby="lanzamiento">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <p className="etiqueta text-senal">Nuevo · hidratación trasera</p>
            <h2 id="lanzamiento" className="display mt-3 text-[2.8rem] sm:text-7xl">
              Beta System
            </h2>
            <p className="mt-4 max-w-md text-lg text-niebla">Hasta tres caramagiolas detrás del sillín, en casi cualquier posición y ángulo. Se monta a los rieles del sillín o directo al cuadro.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/producto/beta-system" className="boton">
                Ver Beta System
              </Link>
              <Link href="/arma-tu-bici" className="boton-linea">
                Dónde va en tu bici
              </Link>
            </div>
          </div>
          <Link href="/producto/beta-system" className="group relative block aspect-[4/3] overflow-hidden rounded-tarjeta bg-white">
            <Image src={beta.images[0]} alt="Beta System montado detrás del sillín con tres portacaramagiolas" fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-contain transition-transform duration-700 ease-(--ease-salida) group-hover:scale-[1.04]" />
          </Link>
        </div>
      </section>

      {/* How TriRig designs: their own stated principles */}
      <section className="carbono border-b border-linea" aria-labelledby="pilares">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
          <p className="etiqueta text-senal">Así diseña TriRig</p>
          <h2 id="pilares" className="display mt-3 max-w-[18ch] text-[2.1rem] sm:text-5xl">
            Hecho para ir más rápido, no para verse rápido
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-tarjeta border border-linea bg-linea sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <li key={p.title} className="bg-fondo p-6">
                <span className="cifras etiqueta text-senal">0{i + 1}</span>
                <svg aria-hidden="true" viewBox="0 0 40 40" className="mt-4 size-10 text-senal" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {p.icon}
                </svg>
                <h3 className="mt-4 text-lg font-extrabold">{p.title}</h3>
                <p className="mt-2 text-niebla">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-niebla">Principios de diseño publicados por TriRig.</p>
        </div>
      </section>

      <Anatomy />

      {/* Marquee */}
      <div aria-hidden="true" className="overflow-hidden border-y border-linea bg-senal py-4 text-senal-tinta">
        <div className="cinta" style={{ ["--duracion" as string]: "40s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {MARQUEE.map((w) => (
                <span key={w} className="display flex items-center gap-8 pr-8 text-3xl uppercase sm:text-5xl">
                  {w}
                  <svg width="22" height="22" viewBox="0 0 22 22">
                    <path d="M4 18 18 4M10 18h8v-8" stroke="currentColor" strokeWidth="3" fill="none" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="carbono py-16 sm:py-24" aria-labelledby="destacados">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 sm:px-8">
          <div>
            <p className="etiqueta text-senal">Lo más buscado</p>
            <h2 id="destacados" className="display mt-3 max-w-[14ch] text-[2.4rem] sm:text-6xl">
              El kit para tu próximo Ironman
            </h2>
          </div>
          <Link href="/tienda" className="boton-linea">
            Ver todo
          </Link>
        </div>
        <div className="mt-10">
          <Rail label="Productos destacados">
            {[...new Set([...NEW_SLUGS, ...FEATURED])].map((slug) => (
              <li key={slug} className="w-[72vw] max-w-[19rem] shrink-0 sm:w-[19rem]">
                <ProductCard product={getProduct(slug)!} className="h-full" sizes="19rem" />
              </li>
            ))}
          </Rail>
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-8">
          <DemoNotice className="text-niebla" />
        </div>
      </section>

      {/* Quote: steps + what the list actually looks like */}
      <section className="tiza relative overflow-hidden" aria-labelledby="cotiza">
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <p className="etiqueta text-tinta-suave">Cómo comprar mientras tanto</p>
            <h2 id="cotiza" className="display mt-3 max-w-[13ch] text-[2.4rem] sm:text-6xl">
              Arma tu lista. Te cotizamos en pesos.
            </h2>
            <ol className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                ["01", "Elige", "Agrega lo que necesitas, con la versión que quieres."],
                ["02", "Envía", "Con un toque se abre WhatsApp con tu lista ya escrita."],
                ["03", "Cotiza", "Te respondemos con precio en pesos, stock y despacho en Chile."],
              ].map(([n, t, b]) => (
                <li key={n} className="border-t-2 border-tinta pt-4">
                  <p className="display cifras text-4xl">{n}</p>
                  <h3 className="mt-2 text-lg font-extrabold">{t}</h3>
                  <p className="mt-1 text-tinta-suave">{b}</p>
                </li>
              ))}
            </ol>
          </div>
          <QuoteListPreview />
        </div>
      </section>

      {/* Categories */}
      <section className="carbono py-16 sm:py-24" aria-labelledby="categorias">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 id="categorias" className="display max-w-[16ch] text-[2.4rem] sm:text-6xl">
            Todo el sistema TriRig
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((k) => {
              const items = byKind(k);
              return (
                <li key={k}>
                  <Link href={`/tienda?tipo=${k}`} className="group flex h-full items-center gap-4 rounded-tarjeta border border-linea bg-superficie p-4 transition-colors hover:border-senal">
                    <span className="relative size-24 shrink-0 overflow-hidden rounded-control bg-white">
                      <Image src={items[0].images[0]} alt="" fill sizes="96px" className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-110" />
                    </span>
                    <span>
                      <span className="display ancha block text-lg leading-tight">{KIND_LABEL[k]}</span>
                      <span className="mt-1 block text-sm text-niebla">
                        {items.length} {items.length === 1 ? "producto" : "productos"}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionProvider>
  );
}
