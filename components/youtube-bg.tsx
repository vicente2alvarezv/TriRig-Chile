"use client";

import { useEffect, useRef, useState } from "react";

/* Minimal typing for the bits of the YouTube IFrame API we use. */
interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  seekTo(s: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  unloadModule(name: string): void;
  setOption(module: string, option: string, value: unknown): void;
  getIframe(): HTMLIFrameElement;
  destroy(): void;
}
interface YTNamespace {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer;
  PlayerState: { PLAYING: number; ENDED: number };
}
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function noCaptions(p: YTPlayer) {
  try {
    p.setOption("captions", "track", {});
    p.unloadModule("captions");
    p.unloadModule("cc");
  } catch {
    /* captions module not loaded yet */
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve(window.YT!);
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

interface Props {
  id: string;
  /** [start, end] in seconds: only this part plays. */
  segment: [number, number];
  /** Play while true; created lazily the first time it becomes true. */
  playing: boolean;
  /** Image shown until the clip plays (YouTube thumbnails carry big titles, so we never use them). */
  poster?: string;
  /** Create the player ahead of time (paused) so it is ready when its slide comes up. */
  prepare?: boolean;
  className?: string;
}

/**
 * A muted YouTube clip used as a cover background (privacy-enhanced domain, no captions, no controls).
 * Shows the video's own thumbnail until it really plays, so a slow network never shows a black box.
 */
export function YouTubeBg({ id, segment, playing, poster, prepare = false, className = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const [created, setCreated] = useState(false);
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const want = useRef(playing);
  const [from, to] = segment;
  useEffect(() => {
    want.current = playing;
  }, [playing]);

  // Cover: the 16:9 frame always overfills the box (and a bit more, to hide YouTube's edges).
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      // 1.4× pushes YouTube's title bar and bottom strip outside the visible box.
      const w = Math.max(width, (height * 16) / 9) * 1.4;
      setSize({ w, h: (w * 9) / 16 });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if ((playing || prepare) && !created) setCreated(true); // eslint-disable-line react-hooks/set-state-in-effect -- lazy create on first need
  }, [playing, prepare, created]);

  useEffect(() => {
    const el = mount.current;
    if (!created || !el) return;
    let alive = true;
    let timer = 0;
    let reveal = 0;
    loadApi().then((YT) => {
      if (!alive) return;
      // YouTube replaces its target node: give it one React doesn't own.
      const host = document.createElement("div");
      el.replaceChildren(host);
      player.current = new YT.Player(host, {
        host: "https://www.youtube-nocookie.com",
        videoId: id,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          playsinline: 1,
          iv_load_policy: 3,
          cc_load_policy: 0,
          start: Math.floor(from),
          end: Math.ceil(to),
        },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            const f = e.target.getIframe();
            f.setAttribute("tabindex", "-1");
            f.setAttribute("aria-hidden", "true");
            f.title = "Video de fondo";
            e.target.mute();
            if (want.current) e.target.playVideo();
            else e.target.pauseVideo();
          },
          onApiChange: (e: { target: YTPlayer }) => noCaptions(e.target),
          onStateChange: (e: { target: YTPlayer; data: number }) => {
            if (e.data === YT.PlayerState.PLAYING) {
              // Captions can load late: switch them off a few more times, then reveal the clip
              // once YouTube's own start-up overlay has faded.
              noCaptions(e.target);
              [400, 1000, 2000].forEach((ms) => window.setTimeout(() => noCaptions(e.target), ms));
              window.clearTimeout(reveal);
              // Touch screens show YouTube's overlay for a few seconds; mouse screens don't.
              const touch = window.matchMedia("(pointer: coarse)").matches;
              reveal = window.setTimeout(() => setVisible(true), touch ? 3000 : 700);
            }
            if (e.data === YT.PlayerState.ENDED) {
              e.target.seekTo(from, true);
              if (want.current) e.target.playVideo();
            }
          },
        },
      });
      // Keep it inside the segment even if YouTube ignores "end".
      timer = window.setInterval(() => {
        const p = player.current;
        if (p && typeof p.getCurrentTime === "function" && p.getCurrentTime() >= to) p.seekTo(from, true);
      }, 250);
    });
    return () => {
      alive = false;
      window.clearInterval(timer);
      window.clearTimeout(reveal);
      player.current?.destroy();
      player.current = null;
      el.replaceChildren();
    };
  }, [created, id, from, to]);

  useEffect(() => {
    const p = player.current;
    if (!p || typeof p.playVideo !== "function") return;
    if (playing) {
      p.seekTo(from, true);
      p.playVideo();
    } else {
      p.pauseVideo();
    }
  }, [playing, from]);

  return (
    <div ref={box} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden bg-fondo ${className}`}>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: size.w || "100%", height: size.h || "100%" }}
      >
        {created && <div ref={mount} className="size-full [&>iframe]:size-full" />}
      </div>
      {/* Cover until the clip is really playing (and YouTube's start-up overlay is gone) */}
      <div
        className={`absolute inset-0 bg-fondo bg-cover bg-center transition-opacity duration-700 ${visible ? "opacity-0" : "opacity-100"}`}
        style={poster ? { backgroundImage: `url(${poster})` } : undefined}
      />
    </div>
  );
}
