import Image from "next/image";
import { BRAND } from "@/lib/catalog";

/**
 * Official TriRig wordmark + "Chile". The wordmark is the brand's own file (hotlinked until the
 * distributor sends the brand kit); "Chile" is set in the site font so it never fakes the logo.
 */
export function Logo({ className = "", tone = "white", priority = false }: { className?: string; tone?: "white" | "black"; priority?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-[0.45em] leading-none ${className}`}>
      <Image
        src={tone === "white" ? BRAND.logoWhite : BRAND.logoBlack}
        alt="TriRig"
        width={600}
        height={143}
        priority={priority}
        className="h-[1em] w-auto"
      />
      <span className="etiqueta !text-[0.42em] !tracking-[0.3em] text-senal">Chile</span>
    </span>
  );
}
