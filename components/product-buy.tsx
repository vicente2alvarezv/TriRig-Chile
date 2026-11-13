"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useList } from "@/components/cart";
import { NewTag } from "@/components/example-tag";
import { KIND_ZONE, type Product } from "@/lib/catalog";
import { priceLabel } from "@/lib/domain/money";

/** Gallery + variant picker + "add to list". */
export function ProductBuy({ product: p, kicker }: { product: Product; kicker: string }) {
  const { add, open } = useList();
  const [photo, setPhoto] = useState(0);
  const [option, setOption] = useState<string | null>(p.options?.values[0] ?? null);
  const [added, setAdded] = useState(false);
  const zone = KIND_ZONE[p.kind];

  return (
    <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative aspect-[4/3] overflow-hidden rounded-tarjeta bg-white">
          {p.isNew && <NewTag />}
          <Image key={photo} src={p.images[photo]} alt={p.name} fill priority sizes="(min-width: 1024px) 44rem, 100vw" className="aparece object-contain p-4" />
        </div>
        {p.images.length > 1 && (
          <div role="group" aria-label="Fotos" className="mt-3 flex gap-2">
            {p.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setPhoto(i)}
                aria-pressed={photo === i}
                aria-label={`Foto ${i + 1} de ${p.images.length}`}
                className={`relative size-20 overflow-hidden rounded-control border-2 bg-white transition-colors ${photo === i ? "border-senal" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-contain p-1" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <p className="etiqueta text-senal">{kicker}</p>
        <h1 className="display mt-3 text-[2.4rem] sm:text-6xl">{p.name}</h1>
        <p className="mt-2 text-lg text-niebla">{p.tagline}</p>

        <p className="display mt-6 text-2xl">{priceLabel(p.price)}</p>
        {p.price === undefined && <p className="text-sm text-niebla">Lo confirmamos al cotizar, con stock y despacho en Chile.</p>}

        {p.options && (
          <fieldset className="mt-6">
            <legend className="etiqueta text-niebla">{p.options.label}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.options.values.map((v) => (
                <label
                  key={v}
                  className={`inline-flex min-h-11 cursor-pointer items-center rounded-control border-2 px-4 text-sm font-bold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-senal ${
                    option === v ? "border-senal bg-senal text-senal-tinta" : "border-linea hover:border-tiza"
                  }`}
                >
                  <input type="radio" name="opcion" value={v} checked={option === v} onChange={() => setOption(v)} className="sr-only" />
                  {v}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="boton flex-1 sm:flex-none"
            onClick={() => {
              add({ slug: p.slug, option, qty: 1 });
              setAdded(true);
            }}
          >
            Agregar a mi lista
          </button>
          {added && (
            <button type="button" onClick={open} className="boton-linea entra">
              Ver lista
            </button>
          )}
        </div>
        <p className="mt-2 min-h-6 text-sm font-semibold text-senal" aria-live="polite">
          {added && `Agregado${option ? `: ${option}` : ""}.`}
        </p>

        <ul className="mt-4 space-y-3 border-t border-linea pt-6">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" className="mt-1 shrink-0 text-senal">
                <path d="M3 9.5 7 13l8-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        {zone && (
          <Link href={`/arma-tu-bici?zona=${zone}`} className="mt-8 inline-flex min-h-11 items-center gap-2 self-start font-bold underline underline-offset-4 hover:text-senal">
            Mira dónde va en la bici
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}
