"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Shared play/pause for everything that moves on its own (WCAG 2.2.2).
 * Starts paused when the person prefers reduced motion.
 */
const MotionContext = createContext<{ paused: boolean; toggle: () => void }>({ paused: false, toggle: () => {} });

export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => mq.matches && setPaused(true);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <MotionContext.Provider value={{ paused, toggle: () => setPaused((p) => !p) }}>
      <div data-paused={paused ? "true" : "false"}>{children}</div>
    </MotionContext.Provider>
  );
}

export const useMotion = () => useContext(MotionContext);
