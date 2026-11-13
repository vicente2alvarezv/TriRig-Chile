"use client";

import Image from "next/image";
import { useId } from "react";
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

const W = BIKE_PHOTO.width;
const H = BIKE_PHOTO.height;

/**
 * The official TriRig build photo with the active part cut out of the darkness along its exact outline
 * (hand-traced shapes, lib/zones.ts): the rest of the bike dims, the part stays lit, a glowing lime contour
 * draws itself around it with a light running along the edge, and a leader line points to its name.
 * The SVG shares the photo's 4:3 frame (viewBox in photo pixels), so shapes stay glued to the image.
 */
export function BikeSpotlight({ active, className = "", onSelect, sizes = "(min-width: 768px) 60vw, 100vw", priority }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const zone = active ? ZONES.find((z) => z.id === active)! : null;
  const index = zone ? ZONES.indexOf(zone) : -1;

  const spot = zone ? { x: (zone.spot.x / 100) * W, y: (zone.spot.y / 100) * H } : null;
  const lab = zone ? { x: (zone.label.x / 100) * W, y: (zone.label.y / 100) * H } : null;

  return (
    <div className={`relative aspect-[4/3] overflow-hidden ${className}`}>
      {/* A gentle push-in toward the part (not in "Arma tu bici", whose tappable points must stay put). */}
      <div
        className="absolute inset-0 transition-transform duration-[900ms] ease-(--ease-salida) motion-reduce:transition-none"
        style={zone && !onSelect ? { transform: "scale(1.1)", transformOrigin: `${zone.spot.x}% ${zone.spot.y}%` } : undefined}
      >
      <Image src={BIKE_PHOTO.src} alt={BIKE_PHOTO.alt} fill sizes={sizes} priority={priority} className="object-cover" />

      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <filter id={`suave-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <filter id={`brillo-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <mask id={`corte-${uid}`}>
            <rect width={W} height={H} fill="white" />
            {zone && <path d={zone.shape} fill="black" stroke="black" strokeWidth="14" strokeLinejoin="round" filter={`url(#suave-${uid})`} />}
          </mask>
        </defs>

        {/* Everything dims except the part */}
        <rect width={W} height={H} fill="rgb(4 7 6)" mask={`url(#corte-${uid})`} className={`transition-opacity duration-500 ${zone ? "opacity-[0.74]" : "opacity-0"}`} />

        {zone && spot && lab && (
          <g key={zone.id}>
            {/* soft lime wash inside the part, fading in */}
            <path d={zone.shape} fill="var(--senal)" className="silueta-relleno" strokeLinejoin="round" />
            {/* glow + crisp contour that draws itself */}
            <path d={zone.shape} fill="none" stroke="var(--senal)" strokeWidth="10" strokeLinejoin="round" pathLength={1} filter={`url(#brillo-${uid})`} className="silueta-trazo opacity-80" />
            <path d={zone.shape} fill="none" stroke="var(--senal)" strokeWidth="4" strokeLinejoin="round" pathLength={1} className="silueta-trazo" />
            {/* a light running around the edge */}
            <path d={zone.shape} fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="silueta-luz" />
            {/* leader line from the part to its name */}
            <line x1={spot.x} y1={spot.y} x2={lab.x} y2={lab.y} stroke="var(--senal)" strokeWidth="3" pathLength={1} className="silueta-linea" />
            <circle cx={spot.x} cy={spot.y} r="9" fill="var(--senal)" stroke="rgb(4 7 6)" strokeWidth="4" className="silueta-punto" />
          </g>
        )}
      </svg>

      {zone && lab && (
        <span
          key={zone.id}
          aria-hidden="true"
          // Near an edge the pill grows inward (ends or starts at its point), so it never gets cut off.
          className={`foco-etiqueta etiqueta entra pointer-events-none absolute -translate-y-1/2 ${
            zone.label.x > 60 ? "-translate-x-full" : zone.label.x < 40 ? "" : "-translate-x-1/2"
          }`}
          style={{ left: `${zone.label.x}%`, top: `${zone.label.y}%`, animationDelay: "450ms" }}
        >
          <span className="cifras opacity-70">0{index + 1}</span> {zone.short}
        </span>
      )}
      </div>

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
