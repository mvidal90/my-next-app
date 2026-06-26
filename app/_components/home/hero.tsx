import Link from "next/link";
import FeatureCards from "@/app/_components/home/feature-cards";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(146,96,226,0.25),_transparent_35%),linear-gradient(180deg,_#0b1121_0%,_#111827_60%)]">
      <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-3xl rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-sm">
          <span className="inline-flex rounded-full bg-violet-500/20 px-4 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-violet-200">
            Cocina estelar
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Bienvenido a Estelar Resto
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Un restaurante gourmet con un ambiente moderno y platos inspirados en el universo. Vive una experiencia culinaria única donde cada sabor brilla con luz propia.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/menu/starter"
              className="inline-flex items-center justify-center rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              Ver menú
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/40 hover:bg-white/10"
            >
              Contacto
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-7xl">
          <FeatureCards />
        </div>
      </div>
    </section>
  );
}
