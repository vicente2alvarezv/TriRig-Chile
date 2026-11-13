import Image from "next/image";
import Link from "next/link";
import { BikeSpotlight } from "@/components/bike-spotlight";
import { getProduct } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

/**
 * "Cinco zonas": every zone is its own row with the real TriRig build lit on that part.
 * Phones stack photo over text; desktop puts roomy text on the left and the photo on the right.
 */
export function Anatomy() {
  return (
    <section className="carbono relative" aria-labelledby="anatomia-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="py-16 md:py-24">
          <p className="etiqueta flex items-center gap-3 text-senal">
            <span className="h-px w-8 bg-senal" />
            Arma tu bici
          </p>
          <h2 id="anatomia-0" className="display mt-4 max-w-[14ch] text-[2.5rem] sm:text-6xl">
            Cinco zonas. Un solo sistema.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-niebla">Las piezas TriRig están pensadas para funcionar juntas. Baja y mira dónde va cada una.</p>
        </div>

        {ZONES.map((z, i) => (
          <article key={z.id} className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 border-t border-linea py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-14 md:py-20">
            <div className="overflow-hidden rounded-tarjeta border border-linea shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] md:order-2">
              <BikeSpotlight active={z.id} sizes="(min-width: 768px) 55vw, 100vw" />
            </div>
            <div className="md:order-1">
              <p className="etiqueta flex items-center gap-3 text-senal">
                <span className="cifras">0{i + 1}</span>
                <span className="h-px w-8 bg-senal" />
                {z.short}
              </p>
              <h3 className="display mt-4 text-[1.9rem] min-[375px]:text-[2.2rem] sm:text-5xl">{z.title}</h3>
              <p className="mt-5 max-w-lg text-lg text-niebla">{z.body}</p>
              <ul className="carril -mx-4 mt-6 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" aria-label={`Productos de ${z.title.toLowerCase()}`}>
                {z.products.slice(0, 4).map((slug) => {
                  const p = getProduct(slug)!;
                  return (
                    <li key={slug} className="shrink-0">
                      <Link href={`/producto/${slug}`} className="group block w-28 sm:w-32">
                        <span className="relative block aspect-square overflow-hidden rounded-control border border-linea bg-white">
                          <Image src={p.images[0]} alt="" fill sizes="128px" className="object-contain p-2 transition-transform duration-500 group-hover:scale-105" />
                        </span>
                        <span className="mt-2 block text-sm font-bold leading-tight group-hover:text-senal">{p.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
