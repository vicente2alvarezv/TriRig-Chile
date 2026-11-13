import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuy } from "@/components/product-buy";
import { ProductCard } from "@/components/product-card";
import { getProduct, KIND_LABEL, PRODUCTS } from "@/lib/catalog";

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

  const related = PRODUCTS.filter((o) => o.slug !== p.slug && o.kind === p.kind).slice(0, 4);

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

        {related.length > 0 && (
          <section className="mt-20" aria-labelledby="relacionados">
            <h2 id="relacionados" className="display text-3xl sm:text-4xl">
              Del mismo sistema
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
