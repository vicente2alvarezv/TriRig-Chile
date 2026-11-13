import Link from "next/link";

export default function NotFound() {
  return (
    <div className="carbono cuadricula grid min-h-[80vh] place-items-center px-4 pt-24 text-center">
      <div>
        <p className="display cifras text-[6rem] text-senal sm:text-[9rem]">DNF</p>
        <h1 className="display mt-2 text-3xl sm:text-5xl">Esta página no llegó a la meta</h1>
        <p className="mx-auto mt-4 max-w-sm text-niebla">No existe o cambió de lugar.</p>
        <Link href="/" className="boton mt-8">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
