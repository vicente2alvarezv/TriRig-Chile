import Image from "next/image";
import { getProduct } from "@/lib/catalog";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

/** A static picture of what "Tu lista" looks like, built from real products (purely illustrative). */
const SAMPLE: { slug: string; option?: string; qty: number }[] = [
  { slug: "beta-system", option: "Saddle Clamp", qty: 1 },
  { slug: "hydra-carbon-aero-bottle", option: "Negra, completa", qty: 1 },
  { slug: "high-side-evo-arm-cups", option: "Abierta", qty: 1 },
];

export function QuoteListPreview() {
  return (
    <figure className="relative mx-auto w-full max-w-md" aria-label="Ejemplo de una lista para cotizar">
      <div aria-hidden="true" className="absolute -inset-4 -rotate-2 rounded-[1.75rem] bg-tinta/5" />
      <div className="relative rotate-1 rounded-tarjeta border border-linea-clara bg-white p-5 shadow-[0_30px_60px_-30px_rgb(14_19_17/0.45)]">
        <div className="flex items-center justify-between">
          <p className="display text-2xl">Tu lista</p>
          <span className="cifras rounded-full bg-tinta px-2.5 py-0.5 text-sm font-bold text-tiza">3</span>
        </div>
        <ul className="mt-4 divide-y divide-linea-clara">
          {SAMPLE.map((s) => {
            const p = getProduct(s.slug)!;
            return (
              <li key={s.slug} className="flex items-center gap-3 py-3">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-control border border-linea-clara bg-white">
                  <Image src={p.images[0]} alt="" fill sizes="56px" className="object-contain p-1" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{p.name}</span>
                  <span className="block text-sm text-tinta-suave">{s.option}</span>
                </span>
                <span className="cifras text-sm font-bold text-tinta-suave">× {s.qty}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25d366] py-3 font-extrabold text-[#06180d]">
          <WhatsAppIcon size={20} />
          Enviar cotización por WhatsApp
        </div>
        <p className="mt-3 rounded-control bg-tiza p-3 font-mono text-xs leading-relaxed text-tinta-suave">
          Hola TriRig Chile, quiero cotizar:
          <br />• 1 × Beta System (Saddle Clamp)
          <br />• 1 × Hydra Carbon Aero Bottle (Negra, completa)
          <br />• 1 × High Side EVO Arm Cups (Abierta)
        </p>
      </div>
      <figcaption className="sr-only">Así se ve la lista con tres productos y el mensaje que llega por WhatsApp.</figcaption>
    </figure>
  );
}
