import type { Metadata } from "next";
import Link from "next/link";
import { DemoNotice } from "@/components/example-tag";
import { ProductCard } from "@/components/product-card";
import { KIND_LABEL, PRODUCTS, type Kind } from "@/lib/catalog";

export const metadata: Metadata = { title: "Tienda", description: "Hidratación, apoyabrazos, manubrios, frenos y accesorios TriRig en Chile." };

const KINDS = Object.keys(KIND_LABEL) as Kind[];

export default async function Tienda({ searchParams }: PageProps<"/tienda">) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.tipo) ? sp.tipo[0] : sp.tipo;
  const tipo = KINDS.includes(raw as Kind) ? (raw as Kind) : null;
  const items = PRODUCTS.filter((p) => !tipo || p.kind === tipo);

  const chip = (href: string, label: string, active: boolean) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full border px-4 text-sm font-bold transition-colors ${
          active ? "border-senal bg-senal text-senal-tinta" : "border-linea hover:border-tiza"
        }`}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <div className="carbono min-h-[70vh] pb-20 pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <p className="etiqueta text-senal">Tienda</p>
        <h1 className="display mt-3 text-[1.95rem] min-[375px]:text-[2.3rem] sm:text-7xl">{tipo ? KIND_LABEL[tipo] : "Todo TriRig"}</h1>

        <ul className="carril -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filtrar por tipo">
          {chip("/tienda", "Todo", !tipo)}
          {KINDS.map((k) => chip(`/tienda?tipo=${k}`, KIND_LABEL[k], tipo === k))}
        </ul>

        <DemoNotice className="mt-6 text-niebla" />

        <p className="mt-8 text-sm text-niebla" aria-live="polite">
          {items.length} {items.length === 1 ? "producto" : "productos"}
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} className="h-full" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
