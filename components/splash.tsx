"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";

/** Survives client-side navigation, resets on a full page load. */
let splashShown = false;

/**
 * Opening screen (~2.6 s): a lime line races across like a finish line and the logo appears,
 * then the curtain lifts onto the video. Never blocks: pointer events pass through, and
 * reduced motion skips it instantly.
 */
export function Splash() {
  const [visible, setVisible] = useState(() => !splashShown);
  useEffect(() => {
    splashShown = true;
  }, []);
  if (!visible) return null;
  return (
    <div
      aria-hidden="true"
      className="telon carbono cuadricula pointer-events-none fixed inset-0 z-[60] grid place-items-center"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setVisible(false);
      }}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="aparece" style={{ ["--d" as string]: "350ms" }}>
          <Logo priority className="text-[2.6rem] sm:text-[3.6rem]" />
        </div>
        <svg width="260" height="8" viewBox="0 0 260 8" className="overflow-visible">
          <line x1="0" y1="4" x2="260" y2="4" stroke="var(--senal)" strokeWidth="4" strokeLinecap="round" pathLength={1} className="trazo" style={{ ["--t" as string]: "900ms" }} />
        </svg>
        <p className="etiqueta aparece text-niebla" style={{ ["--d" as string]: "900ms" }}>
          Nadar · Pedalear · Correr
        </p>
      </div>
    </div>
  );
}
