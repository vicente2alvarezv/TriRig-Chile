"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/motion";

export interface HeroSlide {
  label: string;
  title: string;
  cta: { text: string; href: string };
  video: string;
  poster: string;
  /** Corner readout: the Ironman distance of this leg. */
  readout?: { name: string; distance: string };
}

const SLIDE_MS = 7000;

/**
 * Full-screen video carousel (same system as Revent): one muted looping clip per slide,
 * auto-advance with a progress ring, pausable (WCAG 2.2.2), swipeable, only the visible clip plays.
 * Trig twist: an engineering readout draws the typical head angle of each kind of bike.
 */
export function VideoHero({ slides }: { slides: HeroSlide[] }) {
  const { paused, toggle } = useMotion();
  const [index, setIndex] = useState(0);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [paused, index, slides.length]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === index && !paused) v.play().catch(() => {});
      else v.pause();
    });
  }, [index, paused]);

  const go = (step: 1 | -1) => setIndex((i) => (i + step + slides.length) % slides.length);
  const current = slides[index];

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      className="relative h-[calc(100svh-var(--barra-movil))] min-h-[32rem] touch-pan-y select-none overflow-hidden bg-fondo text-tiza"
      onPointerDown={(e) => (start.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={(e) => {
        const s = start.current;
        start.current = null;
        if (!s) return;
        const dx = e.clientX - s.x;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
      }}
      onPointerCancel={() => (start.current = null)}
    >
      {slides.map((s, i) => (
        <div
          key={s.video}
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`${i + 1} de ${slides.length}: ${s.label}`}
          aria-hidden={i !== index}
          inert={i !== index}
          className={`absolute inset-0 transition-opacity duration-700 ease-(--ease-salida) ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          {/* Poster as background so a slow network never shows a black hero. */}
          <video
            ref={(el) => {
              videos.current[i] = el;
            }}
            src={s.video}
            poster={s.poster}
            muted
            loop
            playsInline
            autoPlay={i === 0}
            preload={i === 0 ? "auto" : "metadata"}
            className="absolute inset-0 size-full object-cover"
            style={{ backgroundImage: `url(${s.poster})`, backgroundSize: "cover", backgroundPosition: "center" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_11_10/0.9),rgb(8_11_10/0.15)_50%,rgb(8_11_10/0.45))]" />
          <div className="absolute inset-0 cuadricula opacity-40 [mask-image:linear-gradient(to_top,black,transparent_60%)]" />
        </div>
      ))}

      {/* Corner readout: the three legs of a triathlon, the current one filling up. */}
      <div aria-hidden="true" className="pointer-events-none absolute right-4 top-24 hidden w-64 text-right sm:block sm:right-8 sm:top-28">
        {current.readout && (
          <div key={`r-${index}`}>
            <p className="display cifras entra text-5xl">{current.readout.distance}</p>
            <p className="etiqueta entra mt-2 text-niebla" style={{ animationDelay: "120ms" }}>
              {current.readout.name}
            </p>
          </div>
        )}
        <div className="mt-4 grid grid-cols-3 gap-1.5">
          {slides.map((s, i) => (
            <span key={s.video} className="h-1 overflow-hidden rounded-full bg-white/25">
              <span
                key={`${index}-${paused}`}
                className={`block h-full bg-senal ${i < index ? "w-full" : i === index && !paused ? "llena" : i === index ? "w-full" : "w-0"}`}
                style={{ ["--dur" as string]: `${SLIDE_MS}ms` }}
              />
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-24 px-4 sm:bottom-28 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p key={`l-${index}`} className="etiqueta entra flex items-center gap-3 text-senal">
            <span className="cifras">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-senal" />
            {current.label}
          </p>
          <h2 key={`t-${index}`} className="display entra mt-4 max-w-[13ch] text-[2.6rem] uppercase sm:text-7xl lg:text-[6.4rem]" style={{ animationDelay: "80ms" }}>
            {current.title}
          </h2>
          <Link
            key={`c-${index}`}
            href={current.cta.href}
            draggable={false}
            className="boton entra mt-7"
            style={{ animationDelay: "160ms" }}
          >
            {current.cta.text}
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Dots: the active one is a ring that fills while the slide plays. */}
      <div className="absolute inset-x-0 bottom-7 flex justify-center gap-1 max-md:bottom-5 max-md:gap-0" role="group" aria-label="Elegir video">
        {slides.map((s, i) => (
          <button
            key={s.video}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={s.label}
            aria-current={i === index ? "true" : undefined}
            className="grid size-8 place-items-center max-md:size-11"
          >
            {i === index ? (
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" className="-rotate-90">
                <circle cx="11" cy="11" r="9" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="2" />
                <circle
                  key={`${index}-${paused}`}
                  cx="11"
                  cy="11"
                  r="9"
                  fill="none"
                  stroke="var(--senal)"
                  strokeWidth="2"
                  pathLength={100}
                  strokeDasharray="100"
                  className={paused ? "" : "anillo"}
                  style={{ strokeDashoffset: paused ? 0 : undefined, ["--dur" as string]: `${SLIDE_MS}ms` }}
                />
              </svg>
            ) : (
              <span className="block size-1.5 rounded-full bg-white/60" />
            )}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        aria-label={paused ? "Reanudar videos" : "Pausar videos"}
        className="absolute bottom-6 right-4 grid size-10 place-items-center rounded-full border border-white/60 hover:border-white max-md:bottom-5 max-md:size-11 sm:right-8"
      >
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 14 14" fill="currentColor">
          {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
        </svg>
      </button>
    </section>
  );
}
