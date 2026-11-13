import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ListProvider } from "@/components/cart";
import { MobileTabBar, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { BRAND } from "@/lib/catalog";
import "./globals.css";

/** One family (Archivo, variable width + weight): wide 800 for display, normal for text. */
const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${BRAND.name}: ${BRAND.tagline}`, template: `%s | ${BRAND.name}` },
  description: "TriRig en Chile: hidratación entre los brazos y detrás del sillín, apoyabrazos, manubrios aero, frenos y accesorios para triatlón.",
  applicationName: BRAND.name,
  appleWebApp: { capable: true, title: BRAND.name, statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0e1311",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Identity round: `?tema=arcilla|alpino|velodromo` previews an alternative palette on the real site
 * and remembers it for the tab. Runs before paint so nothing flashes.
 */
const THEME_SCRIPT = `try{var t=new URLSearchParams(location.search).get("tema");var ok=["arcilla","alpino","velodromo"];if(t==="carbono"){sessionStorage.removeItem("trig.tema")}else if(ok.indexOf(t)>-1){sessionStorage.setItem("trig.tema",t)}var s=sessionStorage.getItem("trig.tema");if(s&&ok.indexOf(s)>-1)document.documentElement.dataset.tema=s}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-control focus:bg-tiza focus:px-4 focus:py-2 focus:text-tinta">
          Saltar al contenido
        </a>
        <ListProvider>
          <SiteHeader />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileTabBar />
        </ListProvider>
      </body>
    </html>
  );
}
