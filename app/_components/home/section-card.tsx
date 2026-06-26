import Link from "next/link";
import type { HomeSectionItem } from "./section-grid";

export default function SectionCard({ section }: { section: HomeSectionItem }) {
  return (
    <Link
      href={section.href}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/90 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-violet-500/40"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={section.image}
          alt={section.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-white">{section.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{section.description}</p>
        <span className="mt-6 inline-flex text-sm font-semibold text-violet-300">Ver sección →</span>
      </div>
    </Link>
  );
}
