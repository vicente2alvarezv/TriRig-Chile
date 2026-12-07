"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ListButton, ListIcon, useList } from "@/components/cart";
import { Logo } from "@/components/logo";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { KIND_LABEL, type Kind } from "@/lib/catalog";
import { WHATSAPP, whatsappUrl } from "@/lib/contact";

const NAV = [
  { href: "/arma-tu-bici", label: "Arma tu bici", match: (p: string) => p === "/arma-tu-bici" },
  { href: "/tienda?tipo=hidratacion-delantera", label: "Hidratación", match: (p: string, q: string) => p === "/tienda" && q.includes("hidratacion") },
  { href: "/tienda?tipo=apoyabrazos", label: "Apoyabrazos", match: (p: string, q: string) => p === "/tienda" && q.includes("apoyabrazos") },
  { href: "/tienda", label: "Tienda", match: (p: string, q: string) => p === "/tienda" && !q.includes("hidratacion") && !q.includes("apoyabrazos") },
];

/**
 * Floating header. Over the home video it starts transparent and becomes a capsule
 * of carbon glass once the page scrolls; everywhere else it is a capsule from the start.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const overVideo = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setQuery(window.location.search); // eslint-disable-line react-hooks/set-state-in-effect -- reads the URL after navigation
  }, [pathname]);

  const solid = scrolled || !overVideo;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 rounded-full pl-5 pr-1.5 text-tiza transition-[background-color,box-shadow,border-color] duration-500 ${
          solid ? "border border-linea bg-fondo/80 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl" : "border border-transparent"
        }`}
      >
        <Link href="/" className="inline-flex min-h-11 items-center text-[1.35rem]" aria-label="TriRig Chile, inicio">
          <Logo priority />
        </Link>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => {
              const active = n.match(pathname, query);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-bold transition-colors hover:bg-white/10 lg:px-4 ${active ? "text-senal" : ""}`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <ListButton />
      </div>
    </header>
  );
}

/** Phone tab bar: the main destinations plus the list, always under the thumb. */
export function MobileTabBar() {
  const pathname = usePathname();
  const { count, open } = useList();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const tabs = [
    { href: "/", label: "Inicio", icon: <HomeIcon />, active: pathname === "/" },
    { href: "/tienda", label: "Tienda", icon: <GridIcon />, active: pathname === "/tienda" || pathname.startsWith("/producto") },
    { href: "/arma-tu-bici", label: "Arma tu bici", icon: <BikeIcon />, active: pathname === "/arma-tu-bici" },
  ];

  return (
    <nav
      aria-label="Accesos rápidos"
      data-typing={typing ? "true" : "false"}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-linea bg-fondo/90 pb-[env(safe-area-inset-bottom)] text-tiza backdrop-blur-xl transition-transform duration-300 data-[typing=true]:translate-y-full md:hidden"
    >
      <ul className="grid h-[4.25rem] grid-cols-4">
        {tabs.map((t) => (
          <li key={t.href}>
            <Link
              href={t.href}
              aria-current={t.active ? "page" : undefined}
              className={`flex h-full flex-col items-center justify-center gap-1 text-[0.7rem] font-bold ${t.active ? "text-senal" : "text-niebla"}`}
            >
              {t.icon}
              {t.label}
            </Link>
          </li>
        ))}
        <li>
          <button type="button" onClick={open} className="relative flex h-full w-full flex-col items-center justify-center gap-1 text-[0.7rem] font-bold text-niebla">
            <ListIcon />
            Tu lista
            {count > 0 && (
              <span className="cifras absolute right-[24%] top-2 grid min-w-5 place-items-center rounded-full bg-senal px-1 text-[0.7rem] text-senal-tinta">{count}</span>
            )}
          </button>
        </li>
      </ul>
    </nav>
  );
}

const FOOTER_KINDS: Kind[] = ["hidratacion-delantera", "hidratacion-trasera", "apoyabrazos", "cockpit", "frenos", "accesorios"];

export function SiteFooter() {
  return (
    <footer className="carbono border-t border-linea">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center text-3xl" aria-label="TriRig Chile, inicio">
            <Logo />
          </Link>
          <p className="mt-4 max-w-sm text-niebla">Distribuidor TriRig en Chile. Componentes aero, hidratación y apoyabrazos para triatlón y contrarreloj.</p>
        </div>
        <div>
          <p className="etiqueta text-niebla">Productos</p>
          <ul className="mt-3">
            {FOOTER_KINDS.map((k) => (
              <li key={k}>
                <Link className="inline-flex min-h-11 items-center hover:text-senal" href={`/tienda?tipo=${k}`}>
                  {KIND_LABEL[k]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="etiqueta text-niebla">Ayuda</p>
          <ul className="mt-3">
            <li>
              <Link className="inline-flex min-h-11 items-center hover:text-senal" href="/arma-tu-bici">
                Arma tu bici
              </Link>
            </li>
            <li>
              <a className="inline-flex min-h-11 items-center gap-2 hover:text-senal" href={whatsappUrl("Hola TriRig Chile, tengo una consulta:")} rel="noopener" target="_blank">
                <WhatsAppIcon size={18} />
                WhatsApp {WHATSAPP.display}
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-11 items-center hover:text-senal" href="https://tririg.com" rel="noopener" target="_blank">
                TriRig global (inglés)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-linea">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-niebla sm:px-8">
          Sitio en preparación: precios en pesos y stock por confirmar. Fotos y videos de producto: TriRig.
        </p>
      </div>
    </footer>
  );
}

function HomeIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z" />
    </svg>
  );
}
function GridIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}
function BikeIcon() {
  return (
    <svg aria-hidden="true" width="24" height="22" viewBox="0 0 26 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5.5" cy="16" r="4" />
      <circle cx="20.5" cy="16" r="4" />
      <path d="M5.5 16 10 8h8l2.5 8M10 8l3.5 8h-8M18 8l1-3h3" />
    </svg>
  );
}
