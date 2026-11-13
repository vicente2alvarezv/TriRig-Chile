"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BikeSpotlight } from "@/components/bike-spotlight";
import { useMotion } from "@/components/motion";
import { getProduct, KIND_ZONE, type Kind, type Zone } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

const STEP_MS = 6000;
const KIND_OF: Record<Zone, Kind> = Object.fromEntries(Object.entries(KIND_ZONE).map(([k, z]) => [z, k])) as Record<Zone, Kind>;

/**
 * "Cinco zonas, un solo sistema": ONE big photo of a real TriRig build with a spotlight that tours
 * the five zones by itself (while on screen), and the zone list beside it. Tapping a zone takes over.
 */
export function Anatomy() {
  const { paused } = useMotion();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && visible && !paused;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % ZONES.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, index]);

  const pick = (i: number) => {
    setAuto(false);
    setIndex(i);
  };

  const z = ZONES[index];

  return (
    <section ref={box} className="carbono relative overflow-hidden py-16 sm:py-24" aria-labelledby="zonas">
      {/* Phone: heading → photo → list. Desktop: heading + list on the left, photo on the right. */}
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-x-14 lg:gap-y-0">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="etiqueta flex items-center gap-3 text-senal">
            <span className="h-px w-8 bg-senal" />
            Arma tu bici
          </p>
          <h2 id="zonas" className="display mt-4 max-w-[13ch] text-[2.4rem] sm:text-6xl">
            Cinco zonas. Un solo sistema.
          </h2>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="relative overflow-hidden rounded-tarjeta border border-linea shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)]">
            <BikeSpotlight active={z.id} sizes="(min-width: 1024px) 44rem, 100vw" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-fondo/90 to-transparent px-5 pb-4 pt-14 sm:px-6">
              <div className="flex gap-1.5" aria-hidden="true">
                {ZONES.map((zz, i) => (
                  <span key={zz.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
                    <span
                      key={`${index}-${running}`}
                      className={`block h-full bg-senal ${i < index ? "w-full" : i === index ? (running ? "avanza" : "w-full") : "w-0"}`}
                      style={{ ["--dur" as string]: `${STEP_MS}ms` }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <ol className="border-t border-linea lg:mt-8">
            {ZONES.map((zz, i) => {
              const on = i === index;
              return (
                <li key={zz.id} className="border-b border-linea">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-expanded={on}
                    aria-controls={`zona-${zz.id}`}
                    className="group flex min-h-14 w-full items-center gap-4 py-3 text-left"
                  >
                    <span className={`cifras etiqueta transition-colors ${on ? "text-senal" : "text-niebla"}`}>0{i + 1}</span>
                    <span className={`display ancha flex-1 text-xl transition-colors sm:text-2xl ${on ? "text-tiza" : "text-niebla group-hover:text-tiza"}`}>{zz.title}</span>
                    <span aria-hidden="true" className={`grid size-8 place-items-center rounded-full border transition-all ${on ? "rotate-45 border-senal text-senal" : "border-linea text-niebla"}`}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div id={`zona-${zz.id}`} hidden={!on} className="pb-6">
                    <p key={zz.id} className="entra max-w-md text-niebla">{zz.body}</p>
                    <ul className="carril -mx-4 mt-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:px-0" aria-label={`Productos de ${zz.title.toLowerCase()}`}>
                      {zz.products.slice(0, 4).map((slug, k) => {
                        const p = getProduct(slug)!;
                        return (
                          <li key={slug} className="entra shrink-0" style={{ animationDelay: `${80 + k * 60}ms` }}>
                            <Link href={`/producto/${slug}`} className="group/p block w-24 sm:w-28">
                              <span className="relative block aspect-square overflow-hidden rounded-control bg-white">
                                <Image src={p.images[0]} alt="" fill sizes="112px" className="object-contain p-1.5 transition-transform duration-500 group-hover/p:scale-105" />
                              </span>
                              <span className="mt-1.5 block text-xs font-bold leading-tight group-hover/p:text-senal">{p.name}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <Link href={`/tienda?tipo=${KIND_OF[zz.id]}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-4 hover:text-senal">
                      Ver todo en {zz.title.toLowerCase()}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
