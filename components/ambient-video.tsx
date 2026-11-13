"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/motion";

/** Decorative background clip: plays only while on screen and honors the shared pause. */
export function AmbientVideo({ id, className = "" }: { id: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const { paused } = useMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !paused) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [paused]);

  return (
    <video
      ref={ref}
      src={`https://assets.mixkit.co/videos/${id}/${id}-720.mp4`}
      poster={`https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={className}
    />
  );
}
