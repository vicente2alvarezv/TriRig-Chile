/** Small corner badge for products TriRig marks as new. */
export function NewTag() {
  return <span className="etiqueta absolute left-3 top-3 z-10 rounded-full bg-senal px-2.5 py-1 !text-[0.65rem] text-senal-tinta">Nuevo</span>;
}

/** Explains, once per page, what is still pending before selling. */
export function DemoNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`rounded-control border border-dashed border-current/30 px-4 py-3 text-sm ${className}`}>
      <strong>Sitio en preparación.</strong> Productos y fotos oficiales de TriRig; precios en pesos, stock y despacho en Chile por confirmar. Todavía no se puede comprar: arma tu lista y pide cotización.
    </p>
  );
}
