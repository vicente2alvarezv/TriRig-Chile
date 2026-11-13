import Image from "next/image";
import Link from "next/link";
import { NewTag } from "@/components/example-tag";
import { KIND_LABEL, type Product } from "@/lib/catalog";
import { priceLabel } from "@/lib/domain/money";

/** Product photos come on white: they sit in a chalk "showcase" panel inside the dark card. */
export function ProductCard({ product, className = "", sizes = "(min-width: 1024px) 22rem, (min-width: 480px) 50vw, 100vw" }: { product: Product; className?: string; sizes?: string }) {
  return (
    <Link
      href={`/producto/${product.slug}`}
      draggable={false}
      className={`group relative flex flex-col overflow-hidden rounded-tarjeta border border-linea bg-superficie text-tiza transition-colors hover:border-senal ${className}`}
    >
      {product.isNew && <NewTag />}
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes={sizes}
          draggable={false}
          className="object-contain p-3 transition-transform duration-500 ease-(--ease-salida) group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t border-linea p-4">
        <p className="etiqueta text-niebla">{KIND_LABEL[product.kind]}</p>
        <h3 className="text-lg font-extrabold leading-snug">{product.name}</h3>
        <p className="text-sm text-niebla">{product.tagline}</p>
        <p className="mt-auto pt-3 text-sm font-bold text-senal">{priceLabel(product.price)}</p>
      </div>
    </Link>
  );
}
