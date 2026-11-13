import Image from "next/image";
import Link from "next/link";
import { AmbientVideo } from "@/components/ambient-video";
import { Anatomy } from "@/components/anatomy";
import { DemoNotice } from "@/components/example-tag";
import { MotionProvider } from "@/components/motion";
import { ProductCard } from "@/components/product-card";
import { Rail } from "@/components/rail";
import { Splash } from "@/components/splash";
import { VideoHero, type HeroSlide } from "@/components/video-hero";
import { BRAND, byKind, getProduct, KIND_LABEL, PRODUCTS, type Kind } from "@/lib/catalog";

/**
 * Official TriRig media (Beta System launch film + build photo), hotlinked from their store until the
 * brand kit is hosted here (PLAN R6). The launch loop is cut in two scenes: aero on the arm cups, and the
 * hand reaching back for a bottle.
 */
const FILES = "https://cdn.shopify.com/s/files/1/0561/0848/2729/files/";
const LAUNCH = { src: `${FILES}beta-system-launch-loop-desktop.mp4`, mobileSrc: `${FILES}beta-system-launch-loop-mobile.mp4` };

/**
 * TriRig's own YouTube films (privacy-enhanced embeds): "Pros and Age-Groupers on the Queen K" and
 * "Kona '26: New Speedmax and More Queen K Rigs". Each slide lasts as long as its clip, so nothing repeats.
 */
const QUEEN_K = "x95eQA1riA8";
const KONA_RIGS = "qAgEECQ0tE8";

const HERO: HeroSlide[] = [
  {
    label: "Apoyabrazos",
    title: "Horas en posición aero",
    cta: { text: "Ver apoyabrazos", href: "/tienda?tipo=apoyabrazos" },
    readout: { value: "180 km", name: "Ciclismo de un Ironman" },
    media: { kind: "youtube", id: QUEEN_K, segment: [134, 146], poster: `${FILES}08-beta-system-riding.jpg` },
    duration: 12000,
  },
  {
    label: "Hidratación trasera",
    title: "Toma agua sin frenar",
    cta: { text: "Ver Beta System", href: "/producto/beta-system" },
    readout: { value: "×3", name: "Caramagiolas detrás del sillín" },
    media: { kind: "video", ...LAUNCH, poster: `${FILES}09-beta-system-riding-closeup.jpg`, segment: [0, 7.25] },
    duration: 7200,
  },
  {
    label: "Kona 2026",
    title: "Cada pieza, nivel pro",
    cta: { text: "Arma tu bici", href: "/arma-tu-bici" },
    readout: { value: "Queen K", name: "Bicis de la élite en Kona" },
    media: { kind: "bands", id: KONA_RIGS, segment: [421, 433], bands: 3, poster: `${FILES}09-beta-system-riding-closeup.jpg` },
    duration: 11000,
  },
];

const NEW_SLUGS = PRODUCTS.filter((p) => p.isNew).map((p) => p.slug);
const FEATURED = ["beta-system", "hydra-carbon-aero-bottle", "high-side-evo-arm-cups", "alpha-prime", "kappa-bullet", "bta-pro-bundle", "kappa-cage", "omega-one"];

const CATEGORIES: Kind[] = ["hidratacion-delantera", "hidratacion-trasera", "apoyabrazos", "cockpit", "frenos", "accesorios"];

const MARQUEE = ["Nadar", "Pedalear", "Correr", "Aero", "Hidratación", "Apoyabrazos", "Alpha", "Beta", "Kappa", "Omega"];

export default function Home() {
  const beta = getProduct("beta-system")!;
  return (
    <MotionProvider>
      <Splash />
      <h1 className="sr-only">{`${BRAND.name}: ${BRAND.tagline}`}</h1>
      <VideoHero slides={HERO} />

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

      {/* Quote band */}
      <section className="carbono relative overflow-hidden" aria-labelledby="cotiza">
        <AmbientVideo id={1635} className="absolute inset-0 size-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--fondo)_25%,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
          <p className="etiqueta text-senal">Cómo comprar mientras tanto</p>
          <h2 id="cotiza" className="display mt-3 max-w-[13ch] text-[2.4rem] sm:text-6xl">
            Arma tu lista. Te cotizamos en pesos.
          </h2>
          <ol className="mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {[
              ["01", "Elige", "Agrega a tu lista lo que necesitas, con la versión que quieres."],
              ["02", "Copia", "Con un toque copias la lista completa."],
              ["03", "Cotiza", "La envías y te respondemos con precio, stock y despacho en Chile."],
            ].map(([n, t, b]) => (
              <li key={n} className="border-t-2 border-senal pt-4">
                <p className="display cifras text-4xl text-senal">{n}</p>
                <h3 className="display ancha mt-2 text-xl">{t}</h3>
                <p className="mt-1 text-niebla">{b}</p>
              </li>
            ))}
          </ol>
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
