"use client";

import { useState, type ReactNode } from "react";
import { TriBike, ZONE_ANCHOR } from "@/components/tri-bike";
import type { Zone } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

/**
 * "Arma tu bici": tap a glowing point on the bike (or a chip) and the parts for that zone
 * appear below. Product cards are rendered on the server and passed in per zone.
 */
export function BikeBuilder({ panels, initial = "delantera" }: { panels: Record<Zone, ReactNode>; initial?: Zone }) {
  const [zone, setZone] = useState<Zone>(initial);
  const info = ZONES.find((z) => z.id === zone)!;

  return (
    <div>
      <div className="cuadricula relative rounded-tarjeta border border-linea p-3 sm:p-8">
        <div className="relative mx-auto max-w-4xl">
          <TriBike active={zone} spin className="w-full" title={`Bicicleta de triatlón, zona destacada: ${info.title}`} />
          {ZONES.map((z, i) => {
            const a = ZONE_ANCHOR[z.id];
            const on = z.id === zone;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => setZone(z.id)}
                aria-pressed={on}
                aria-label={z.title}
                className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
                style={{ left: `${a.left}%`, top: `${a.top}%` }}
              >
                {!on && <span aria-hidden="true" className="absolute size-7 animate-ping rounded-full bg-senal/40 motion-reduce:hidden" />}
                <span
                  aria-hidden="true"
                  className={`cifras relative grid size-7 place-items-center rounded-full border-2 text-xs font-extrabold transition-transform group-hover:scale-110 ${
                    on ? "border-senal bg-senal text-senal-tinta" : "border-senal bg-fondo text-senal"
                  }`}
                >
                  {i + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div role="group" aria-label="Zonas de la bici" className="carril -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {ZONES.map((z, i) => (
          <button
            key={z.id}
            type="button"
            aria-pressed={z.id === zone}
            onClick={() => setZone(z.id)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-bold transition-colors ${
              z.id === zone ? "border-senal bg-senal text-senal-tinta" : "border-linea hover:border-tiza"
            }`}
          >
            <span className="cifras">{i + 1}</span>
            {z.title}
          </button>
        ))}
      </div>

      <div key={zone} className="entra mt-10" aria-live="polite">
        <h2 className="display text-[1.9rem] min-[375px]:text-[2.2rem] sm:text-5xl">{info.title}</h2>
        <p className="mt-3 max-w-2xl text-lg text-niebla">{info.body}</p>
        <div className="mt-8">{panels[zone]}</div>
      </div>
    </div>
  );
}
