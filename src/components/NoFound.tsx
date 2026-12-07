import { Link } from "react-router-dom";

function NoFound() {
  return (
    <section className="relative w-full min-h-[80vh] overflow-hidden bg-white px-4 py-16 flex items-center justify-center">
      <span className="pointer-events-none absolute left-[10%] top-12 text-7xl font-black text-slate-900/5 rotate-[-15deg]">
        ₿
      </span>
      <span className="pointer-events-none absolute right-[12%] top-24 text-8xl font-black text-slate-900/5 rotate-12">
        Ξ
      </span>
      <span className="pointer-events-none absolute left-[20%] bottom-12 text-6xl font-black text-slate-900/5">
        $
      </span>

      <div className="relative w-full max-w-xl text-center">
        <div
          className="flex items-center justify-center gap-3 text-8xl sm:text-9xl font-black tracking-tight text-slate-900"
          aria-hidden="true"
        >
          <span>4</span>
          <span className="flex h-24 w-24 sm:h-32 sm:w-32 animate-spin items-center justify-center rounded-full border-4 border-slate-900 bg-yellow-400 text-5xl sm:text-6xl text-[#087F78] [animation-duration:4s]">
            ₿
          </span>
          <span>4</span>
        </div>

        <h1 className="mt-8 text-2xl sm:text-3xl font-bold text-slate-900">
          Esta página se fue <span className="text-[#087F78]">to the moon</span> 🚀
        </h1>

        <p className="mt-3 text-slate-500">
          Buscamos en toda la blockchain y no encontramos ningún bloque con esta
          dirección. Puede que nunca haya sido minada.
        </p>

        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-1.5 text-xs font-semibold text-slate-900">
          <span>Error 404</span>
          <span>·</span>
          <span>Transacción rechazada 🍍</span>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-block rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-slate-700"
          >
            HODL y volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NoFound;
