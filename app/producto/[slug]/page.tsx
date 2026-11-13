import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BikeSpotlight } from "@/components/bike-spotlight";
import { ProductBuy } from "@/components/product-buy";
import { ProductCard } from "@/components/product-card";
import { getProduct, KIND_LABEL, KIND_ZONE, PRODUCTS } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: `${p.tagline}. TriRig en Chile.`, openGraph: { title: `${p.name} | TriRig Chile`, description: p.tagline, images: [p.images[0]] } };
}

export default async function ProductPage({ params }: PageProps<"/producto/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  // Same family first; if that's thin, complete with the star product of the other zones.
  const sameKind = PRODUCTS.filter((o) => o.slug !== p.slug && o.kind === p.kind);
  const others = ZONES.map((z) => getProduct(z.products[0])!).filter((o) => o.slug !== p.slug && o.kind !== p.kind);
  const related = [...sameKind, ...others].slice(0, 4);
  const zone = KIND_ZONE[p.kind];
  const zoneInfo = zone ? ZONES.find((z) => z.id === zone) : undefined;

  return (
    <div className="carbono pb-20 pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <nav aria-label="Ruta de navegación" className="text-sm text-niebla">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/tienda" className="inline-flex min-h-11 items-center hover:text-tiza">
                Tienda
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/tienda?tipo=${p.kind}`} className="inline-flex min-h-11 items-center hover:text-tiza">
                {KIND_LABEL[p.kind]}
              </Link>
            </li>
          </ol>
        </nav>

        <ProductBuy product={p} kicker={KIND_LABEL[p.kind]} />

        {zoneInfo && (
          <section className="mt-20 grid grid-cols-[minmax(0,1fr)] items-center gap-8 rounded-tarjeta border border-linea bg-superficie p-5 sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" aria-labelledby="en-la-bici">
            <div>
              <p className="etiqueta text-senal">Dónde va en tu bici</p>
              <h2 id="en-la-bici" className="display mt-3 text-3xl sm:text-4xl">
                {zoneInfo.title}
              </h2>
              <p className="mt-3 max-w-md text-niebla">{zoneInfo.body}</p>
              <Link href={`/arma-tu-bici?zona=${zoneInfo.id}`} className="boton-linea mt-6">
                Ver las cinco zonas
              </Link>
            </div>
            <div className="overflow-hidden rounded-control border border-linea">
              <BikeSpotlight active={zoneInfo.id} sizes="(min-width: 1024px) 40rem, 100vw" />
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-20" aria-labelledby="relacionados">
            <h2 id="relacionados" className="display text-3xl sm:text-4xl">
              {sameKind.length >= 3 ? "Del mismo sistema" : "Complétalo con"}
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProductCard product={r} className="h-full" />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
