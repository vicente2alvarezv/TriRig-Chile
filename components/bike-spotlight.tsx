"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { Zone } from "@/lib/catalog";
import { BIKE_PHOTO, ZONES } from "@/lib/zones";

interface Props {
  active: Zone | null;
  className?: string;
  /** When set, every zone gets a tappable numbered point. */
  onSelect?: (zone: Zone) => void;
  sizes?: string;
  priority?: boolean;
}

/**
 * The official TriRig build photo with a spotlight: the rest of the bike dims, the active zone stays lit
 * with a glowing lime ring and a label. The light glides between zones (registered CSS properties).
 */
export function BikeSpotlight({ active, className = "", onSelect, sizes = "(min-width: 768px) 60vw, 100vw", priority }: Props) {
  const zone = active ? ZONES.find((z) => z.id === active)! : null;
  const index = zone ? ZONES.indexOf(zone) : -1;
  const style = zone ? ({ "--sx": `${zone.spot.x}%`, "--sy": `${zone.spot.y}%` } as CSSProperties) : undefined;

  return (
    <div className={`foco relative aspect-[4/3] overflow-hidden ${zone ? "foco-on" : ""} ${className}`} style={style}>
      <Image src={BIKE_PHOTO.src} alt={BIKE_PHOTO.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {/* dimmer with a hole where the zone is */}
      <div aria-hidden="true" className="foco-velo pointer-events-none absolute inset-0" />

      {zone && (
        <div aria-hidden="true" className="foco-anillo pointer-events-none absolute" style={{ left: `${zone.spot.x}%`, top: `${zone.spot.y}%` }}>
          <span className="foco-pulso" />
          <span className="foco-pulso [animation-delay:900ms]" />
          <span className="foco-centro" />
          <span
            key={zone.id}
            className={`foco-etiqueta entra etiqueta ${zone.spot.x > 55 ? "right-[calc(100%+0.6rem)]" : "left-[calc(100%+0.6rem)]"}`}
          >
            <span className="cifras opacity-70">0{index + 1}</span> {zone.short}
          </span>
        </div>
      )}

      {onSelect &&
        ZONES.map((z, i) => {
          const on = z.id === active;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => onSelect(z.id)}
              aria-pressed={on}
              aria-label={z.title}
              className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: `${z.spot.x}%`, top: `${z.spot.y}%` }}
            >
              <span
                aria-hidden="true"
                className={`cifras grid size-7 place-items-center rounded-full border-2 text-xs font-extrabold shadow-[0_0_14px_rgb(0_0_0/0.6)] transition-transform group-hover:scale-110 ${
                  on ? "opacity-0" : "border-senal bg-fondo/85 text-senal"
                }`}
              >
                {i + 1}
              </span>
            </button>
          );
        })}
    </div>
  );
}
