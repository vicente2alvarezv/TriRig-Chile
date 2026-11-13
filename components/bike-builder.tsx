"use client";

import { useState, type ReactNode } from "react";
import { BikeSpotlight } from "@/components/bike-spotlight";
import type { Zone } from "@/lib/catalog";
import { ZONES } from "@/lib/zones";

/**
 * "Arma tu bici": tap a numbered point on the real build (or a chip) and the spotlight moves there,
 * with that zone's parts below. Product cards are rendered on the server and passed in per zone.
 */
export function BikeBuilder({ panels, initial = "delantera" }: { panels: Record<Zone, ReactNode>; initial?: Zone }) {
  const [zone, setZone] = useState<Zone>(initial);
  const info = ZONES.find((z) => z.id === zone)!;

  return (
    <div>
      <div className="overflow-hidden rounded-tarjeta border border-linea shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
        <BikeSpotlight active={zone} onSelect={setZone} priority sizes="(min-width: 1280px) 80rem, 100vw" />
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
