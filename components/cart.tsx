"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getProduct } from "@/lib/catalog";
import { whatsappUrl } from "@/lib/contact";
import { addLine, lineKey, listCount, MAX_QTY, quoteText, setQty, type ListLine } from "@/lib/domain/money";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const STORAGE_KEY = "tririg-cl.lista.v1";

interface ListApi {
  lines: ListLine[];
  count: number;
  add: (line: ListLine) => void;
  update: (key: string, qty: number) => void;
  open: () => void;
  close: () => void;
  /** Bumps when something is added, so the button can pulse. */
  bump: number;
}

const ListContext = createContext<ListApi | null>(null);

export function useList() {
  const c = useContext(ListContext);
  if (!c) throw new Error("useList outside ListProvider");
  return c;
}

function readStored(): ListLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l): l is ListLine =>
        typeof l === "object" &&
        l !== null &&
        typeof l.slug === "string" &&
        !!getProduct(l.slug) &&
        (l.option === null || typeof l.option === "string") &&
        Number.isInteger(l.qty) &&
        l.qty > 0 &&
        l.qty <= MAX_QTY,
    );
  } catch {
    return [];
  }
}

/** The quote list: like a cart, but without prices or payment until those exist (PLAN R2). */
export function ListProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<ListLine[]>([]);
  const [bump, setBump] = useState(0);
  const loaded = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const stored = readStored();
    loaded.current = true;
    if (stored.length) setLines(stored); // eslint-disable-line react-hooks/set-state-in-effect -- one-time hydration from storage
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* private mode: the list just won't persist */
    }
  }, [lines]);

  const open = useCallback(() => dialog.current?.showModal(), []);
  const close = useCallback(() => dialog.current?.close(), []);

  const api = useMemo<ListApi>(
    () => ({
      lines,
      count: listCount(lines),
      add: (line) => {
        setLines((ls) => addLine(ls, line));
        setBump((b) => b + 1);
      },
      update: (key, qty) => setLines((ls) => setQty(ls, key, qty)),
      open,
      close,
      bump,
    }),
    [lines, open, close, bump],
  );

  return (
    <ListContext.Provider value={api}>
      {children}
      <dialog
        ref={dialog}
        className="cajon"
        aria-labelledby="lista-titulo"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <ListPanel />
      </dialog>
    </ListContext.Provider>
  );
}

function ListPanel() {
  const { lines, update, close, count } = useList();
  const [copied, setCopied] = useState<"ok" | "error" | null>(null);

  const text = quoteText(lines, (slug) => getProduct(slug)?.name);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      setCopied("error");
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-linea-clara px-5 py-4">
        <h2 id="lista-titulo" className="display text-2xl">
          Tu lista {count > 0 && <span className="cifras text-tinta-suave">({count})</span>}
        </h2>
        <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-tiza-2" aria-label="Cerrar lista">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
            <path d="m4 4 10 10M14 4 4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="font-semibold">Todavía no hay nada en tu lista.</p>
          <p className="max-w-xs text-sm text-tinta-suave">Agrega productos y pide una cotización con todo junto.</p>
          <Link href="/tienda" onClick={close} className="boton">
            Ver productos
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-linea-clara overflow-y-auto px-5">
            {lines.map((l) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              const key = lineKey(l);
              return (
                <li key={key} className="flex gap-4 py-4">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-control border border-linea-clara bg-white">
                    <Image src={p.images[0]} alt="" fill sizes="80px" className="object-contain p-1" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold leading-tight">{p.name}</p>
                    <p className="text-sm text-tinta-suave">{l.option ?? p.tagline}</p>
                    <div className="mt-2 inline-flex items-center rounded-full border border-linea-clara">
                      <button type="button" className="grid size-11 place-items-center" onClick={() => update(key, l.qty - 1)} aria-label={`Quitar uno de ${p.name}`}>
                        −
                      </button>
                      <span className="cifras w-6 text-center font-bold" aria-live="polite">
                        {l.qty}
                      </span>
                      <button
                        type="button"
                        className="grid size-11 place-items-center disabled:opacity-30"
                        onClick={() => update(key, l.qty + 1)}
                        disabled={l.qty >= MAX_QTY}
                        aria-label={`Agregar uno de ${p.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-linea-clara px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4">
            <p className="text-sm text-tinta-suave">
              Se abre WhatsApp con tu lista ya escrita: solo tienes que enviarla. Te respondemos con precio en pesos, stock y despacho dentro de Chile.
            </p>
            <a className="boton whatsapp mt-4 w-full" href={whatsappUrl(text)} target="_blank" rel="noopener">
              <WhatsAppIcon />
              Enviar cotización por WhatsApp
            </a>
            <button type="button" className="boton-linea mt-3 w-full" onClick={copy}>
              Copiar lista
            </button>
            <p className="mt-2 min-h-5 text-center text-sm font-semibold" aria-live="polite">
              {copied === "ok" && "Lista copiada. Pégala donde quieras."}
              {copied === "error" && "No se pudo copiar. Usa el botón de WhatsApp."}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export function ListButton({ className = "" }: { className?: string }) {
  const { count, open, bump } = useList();
  return (
    <button
      type="button"
      onClick={open}
      className={`relative inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-bold hover:bg-white/10 ${className}`}
      aria-label={count ? `Abrir tu lista, ${count} ${count === 1 ? "producto" : "productos"}` : "Abrir tu lista"}
    >
      <ListIcon />
      <span className="hidden text-sm lg:inline">Tu lista</span>
      {count > 0 && (
        <span key={bump} className="entra cifras grid min-w-6 place-items-center rounded-full bg-senal px-1.5 text-sm text-senal-tinta">
          {count}
        </span>
      )}
    </button>
  );
}

export function ListIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12v18l-6-4-6 4z" />
      <path d="M9 8h6M9 12h4" />
    </svg>
  );
}
