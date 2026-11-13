import type { Metadata } from "next";
import { BikeBuilder } from "@/components/bike-builder";
import { MotionProvider } from "@/components/motion";
import { ProductCard } from "@/components/product-card";
import { getProduct, type Zone } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

export const metadata: Metadata = { title: "Arma tu bici", description: "Toca cada zona de la bici de triatlón y mira qué producto TriRig va ahí." };

const ZONE_IDS = ZONES.map((z) => z.id);

export default async function ArmaTuBici({ searchParams }: PageProps<"/arma-tu-bici">) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.zona) ? sp.zona[0] : sp.zona;
  const initial = ZONE_IDS.includes(raw as Zone) ? (raw as Zone) : "delantera";

  const panels = Object.fromEntries(
    ZONES.map((z) => [
      z.id,
      <ul key={z.id} className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {z.products.map((slug) => (
          <li key={slug}>
            <ProductCard product={getProduct(slug)!} className="h-full" />
          </li>
        ))}
      </ul>,
    ]),
  ) as Record<Zone, React.ReactNode>;

  return (
    <MotionProvider>
      <div className="carbono pb-20 pt-28 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="etiqueta text-senal">Arma tu bici</p>
          <h1 className="display mt-3 max-w-[14ch] text-[2.6rem] sm:text-7xl">¿Qué le falta a tu bici?</h1>
          <p className="mb-10 mt-4 max-w-xl text-lg text-niebla">Toca un punto de la bici y mira qué va ahí. Todo es del mismo sistema, así que las piezas calzan entre sí.</p>
          <BikeBuilder key={initial} initial={initial} panels={panels} />
        </div>
      </div>
    </MotionProvider>
  );
}
