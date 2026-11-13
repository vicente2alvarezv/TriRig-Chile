"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BikeSpotlight } from "@/components/bike-spotlight";
import { getProduct } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

/**
 * "Cinco zonas": on desktop the real TriRig build sits on the right, pinned, and a spotlight
 * moves to the part each step talks about. On phones every step carries its own lit photo,
 * so nothing covers the text.
 */
export function Anatomy() {
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const active = step > 0 ? ZONES[step - 1].id : null;

  return (
    <section className="carbono relative" aria-labelledby="anatomia-0">
      <div className="mx-auto max-w-[96rem] md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Desktop: pinned photo on the right, bleeding to the edge */}
        <div className="hidden md:sticky md:top-0 md:col-start-2 md:row-start-1 md:flex md:h-svh md:items-center md:self-start md:py-24 md:pl-6">
          <div className="relative w-full overflow-hidden rounded-l-[2rem] border-y border-l border-linea shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
            <BikeSpotlight active={active} />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-fondo/90 to-transparent px-6 pb-5 pt-16">
              <p className="etiqueta text-niebla">{active ? <span className="text-senal">{ZONES[step - 1].title}</span> : "Una bici de triatlón armada con TriRig"}</p>
              <p className="cifras etiqueta text-niebla">{step > 0 ? `${step} / ${ZONES.length}` : ""}</p>
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-8 md:col-start-1 md:row-start-1 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pr-10">
          <article
            data-step={0}
            ref={(el) => {
              refs.current[0] = el;
            }}
            className="flex flex-col justify-center py-16 md:min-h-svh"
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

          {ZONES.map((z, i) => {
            const on = step === i + 1;
            return (
              <article
                key={z.id}
                data-step={i + 1}
                ref={(el) => {
                  refs.current[i + 1] = el;
                }}
                className="flex flex-col justify-center pb-16 md:min-h-[85svh] md:py-16"
              >
                {/* Phone: each step brings its own lit photo */}
                <div className="mb-6 overflow-hidden rounded-tarjeta border border-linea md:hidden">
                  <BikeSpotlight active={z.id} sizes="100vw" />
                </div>
                <p className="etiqueta flex items-center gap-3 text-senal">
                  <span className="cifras">0{i + 1}</span>
                  <span className={`h-px bg-senal transition-all duration-500 ${on ? "w-14" : "w-8"}`} />
                  {z.short}
                </p>
                <h2 className={`display mt-4 max-w-[12ch] text-[1.9rem] transition-colors duration-500 min-[375px]:text-[2.2rem] sm:text-5xl md:text-[clamp(2.2rem,3.4vw,3.4rem)] ${on ? "" : "md:text-niebla"}`}>
                  {z.title}
                </h2>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
