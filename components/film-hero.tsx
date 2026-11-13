"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/motion";

export interface FilmChapter {
  /** Second of the film where this chapter starts (a cut in the footage). */
  from: number;
  label: string;
  title: string;
  cta: { text: string; href: string };
  readout: { value: string; name: string };
}

interface Props {
  src: string;
  mobileSrc?: string;
  poster: string;
  chapters: FilmChapter[];
}

/**
 * Full-screen hero with ONE real film playing continuously (no photos, no embeds).
 * The words change exactly on the cuts of the footage, so what you read is what you see.
 * Pausable (WCAG 2.2.2); the chapter dots jump to that part of the film.
 */
export function FilmHero({ src, mobileSrc, poster, chapters }: Props) {
  const { paused, toggle } = useMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [chapter, setChapter] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused]);

  const onTime = () => {
    const v = video.current;
    if (!v || !v.duration) return;
    const t = v.currentTime;
    let c = 0;
    chapters.forEach((ch, i) => {
      if (t >= ch.from) c = i;
    });
    setChapter(c);
    const start = chapters[c].from;
    const end = chapters[c + 1]?.from ?? v.duration;
    setProgress(Math.min(1, Math.max(0, (t - start) / (end - start))));
  };

  // Smooth progress bar: follow the playhead every frame while playing.
  useEffect(() => {
    if (paused) return;
    let raf = 0;
    const loop = () => {
      onTime();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  });

  const jump = (i: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = chapters[i].from + 0.01;
    onTime();
  };

  const c = chapters[chapter];
  const words = c.title.split(" ");

  return (
    <section aria-label="Destacado" className="relative h-[calc(100svh-var(--barra-movil))] min-h-[32rem] overflow-hidden bg-fondo text-tiza">
      <video
        ref={video}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        onTimeUpdate={onTime}
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
        style={{ backgroundImage: `url(${poster})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        {mobileSrc && <source src={mobileSrc} media="(max-width: 767px)" type="video/mp4" />}
        <source src={src} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_11_10/0.92),rgb(8_11_10/0.08)_55%,rgb(8_11_10/0.45))]" />

      {/* Corner readout, changes with the cut */}
      <div aria-hidden="true" className="pointer-events-none absolute right-4 top-24 hidden text-right sm:block sm:right-8 sm:top-28">
        <p key={`v-${chapter}`} className="display cifras entra text-5xl">
          {c.readout.value}
        </p>
        <p key={`n-${chapter}`} className="etiqueta entra mt-2 text-niebla" style={{ animationDelay: "120ms" }}>
          {c.readout.name}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-24 px-4 sm:bottom-28 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl" aria-live="polite">
          <p key={`l-${chapter}`} className="etiqueta entra flex items-center gap-3 text-senal">
            <span className="cifras">{String(chapter + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-senal" />
            {c.label}
          </p>
          <h2 key={`t-${chapter}`} className="display mt-4 max-w-[13ch] text-[2.6rem] uppercase sm:text-7xl lg:text-[6.4rem]" aria-label={c.title}>
            {words.map((w, i) => (
              <span key={i} aria-hidden="true" className="palabra mr-[0.22em] inline-block" style={{ animationDelay: `${i * 70}ms` }}>
                {w}
              </span>
            ))}
          </h2>
          <Link key={`c-${chapter}`} href={c.cta.href} className="boton entra mt-7" style={{ animationDelay: "160ms" }}>
            {c.cta.text}
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Chapters: each segment fills with the film's playhead */}
      <div className="absolute inset-x-0 bottom-7 px-4 max-md:bottom-5 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl items-center gap-4">
          <div role="group" aria-label="Partes del video" className="flex flex-1 gap-2">
            {chapters.map((ch, i) => (
              <button key={ch.label} type="button" onClick={() => jump(i)} aria-current={i === chapter ? "true" : undefined} className="group flex min-h-11 flex-1 flex-col justify-center gap-2 text-left">
                <span className="etiqueta text-niebla transition-colors group-hover:text-tiza max-sm:sr-only">{ch.label}</span>
                <span className="block h-[3px] overflow-hidden rounded-full bg-white/25">
                  <span className="block h-full bg-senal" style={{ width: `${i < chapter ? 100 : i === chapter ? progress * 100 : 0}%` }} />
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={paused}
            aria-label={paused ? "Reanudar video" : "Pausar video"}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-white/60 hover:border-white"
          >
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 14 14" fill="currentColor">
              {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
