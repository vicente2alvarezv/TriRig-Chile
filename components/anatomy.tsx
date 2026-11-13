"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TriBike } from "@/components/tri-bike";
import { getProduct } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

/**
 * Scroll story: the bike stays put while the text scrolls, and each step lights up the
 * zone it talks about, with its parts one tap away. On phones the bike sticks under the header.
 */
export function Anatomy() {
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // On phones the sticky bike covers the top ~40 %, so the reading line sits lower.
    const phone = window.matchMedia("(max-width: 767px)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: phone ? "-62% 0px -30% 0px" : "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const active = step > 0 ? ZONES[step - 1].id : null;

  return (
    <section className="carbono relative" aria-labelledby="anatomia-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12">
        <div className="sticky top-[4.75rem] z-10 -mx-4 self-start bg-fondo/95 px-4 pb-3 pt-2 backdrop-blur md:top-28 md:col-start-2 md:row-start-1 md:mx-0 md:flex md:h-[calc(100svh-9rem)] md:items-center md:bg-transparent md:p-0 md:backdrop-blur-none">
          <div className="cuadricula relative w-full rounded-tarjeta border border-linea p-3 sm:p-6">
            <p className="etiqueta mb-1 flex items-center justify-between gap-3 text-niebla">
              <span>{active ? <span className="text-senal">{ZONES[step - 1].short}</span> : "Bici de triatlón"}</span>
              <span className="cifras">{step > 0 ? `${step} / ${ZONES.length}` : ""}</span>
            </p>
            <TriBike active={active} className="mx-auto max-h-[28svh] w-full md:max-h-[58svh]" title="Bicicleta de triatlón con las zonas donde van los productos TriRig" />
          </div>
        </div>

        <div className="md:col-start-1 md:row-start-1">
          <article
            data-step={0}
            ref={(el) => {
              refs.current[0] = el;
            }}
            className={`flex min-h-[62svh] flex-col justify-center border-l-2 py-10 pl-5 transition-colors duration-500 md:min-h-[80svh] ${step === 0 ? "border-senal" : "border-transparent [&_h2]:text-niebla"}`}
          >
            <p className="etiqueta flex items-center gap-3 text-senal">
              <span className="h-px w-8 bg-senal" />
              Arma tu bici
            </p>
            <h2 id="anatomia-0" className="display mt-4 max-w-[11ch] text-[2.5rem] sm:text-6xl">
              Cinco zonas. Un solo sistema.
            </h2>
            <p className="mt-5 max-w-md text-lg text-niebla">Las piezas TriRig están pensadas para funcionar juntas. Baja y mira dónde va cada una.</p>
          </article>

          {ZONES.map((z, i) => (
            <article
              key={z.id}
              data-step={i + 1}
              ref={(el) => {
                refs.current[i + 1] = el;
              }}
              className={`flex min-h-[62svh] flex-col justify-end border-l-2 pb-[12svh] pl-5 pt-10 transition-colors duration-500 md:min-h-[80svh] md:justify-center md:py-10 ${step === i + 1 ? "border-senal" : "border-transparent [&_h2]:text-niebla"}`}
            >
              <p className="etiqueta flex items-center gap-3 text-senal">
                <span className="cifras">0{i + 1}</span>
                <span className="h-px w-8 bg-senal" />
                {z.short}
              </p>
              <h2 className="display mt-4 max-w-[12ch] text-[1.9rem] min-[375px]:text-[2.2rem] sm:text-5xl lg:text-6xl">{z.title}</h2>
              <p className="mt-5 max-w-md text-lg text-niebla">{z.body}</p>
              <ul className="carril -mx-4 mt-6 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:px-0" aria-label={`Productos de ${z.title.toLowerCase()}`}>
                {z.products.slice(0, 4).map((slug) => {
                  const p = getProduct(slug)!;
                  return (
                    <li key={slug} className="shrink-0">
                      <Link href={`/producto/${slug}`} className="group block w-32 sm:w-36">
                        <span className="relative block aspect-square overflow-hidden rounded-control border border-linea bg-white">
                          <Image src={p.images[0]} alt="" fill sizes="144px" className="object-contain p-2 transition-transform duration-500 group-hover:scale-105" />
                        </span>
                        <span className="mt-2 block text-sm font-bold leading-tight group-hover:text-senal">{p.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
