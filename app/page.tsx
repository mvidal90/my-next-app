import { Metadata } from "next";

import Hero from "@/app/_components/home/hero";
import SectionGrid, { HomeSectionItem } from "@/app/_components/home/section-grid";
import SectionHeading from "@/app/_components/home/section-heading";
import PromiseCard from "@/app/_components/home/promise-card";

export const metadata: Metadata = {
  title: "Inicio - Estelar Resto",
  description:
    "Descubre Estelar Resto: un restaurante gourmet con platos inspirados en el universo y un ambiente moderno para disfrutar en cada visita.",
};

const sections: HomeSectionItem[] = [
  {
    title: "Entradas cósmicas",
    description:
      "Comienza tu viaje con bocados únicos, combinaciones frescas y sabores que despiertan los sentidos.",
    image:
      "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&w=1200&q=80",
    href: "/menu/starter",
  },
  {
    title: "Platos principales",
    description:
      "Platos contundentes y refinados, creados para que cada cena sea una experiencia memorable.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    href: "/menu/main",
  },
  {
    title: "Bebidas brillantes",
    description:
      "Cócteles y bebidas inspiradas en la galaxia, perfectas para acompañar con estilo.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    href: "/menu/drinks",
  },
  {
    title: "Postres del universo",
    description:
      "Dulces finales con texturas suaves y presentación elegante, para cerrar con broche de oro.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    href: "/menu/dessert",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-zinc-950 text-slate-100">
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Descubre nuestras secciones"
          title="Explora lo que hace único a Estelar Resto"
          description="Cada categoría está diseñada para ofrecer sabores distintos, con imágenes evocadoras que conectan la experiencia del lugar con el menú."
        />

        <SectionGrid sections={sections} />
      </section>

      <section className="border-t border-white/10 bg-slate-950/80 py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Nuestra promesa"
              title="Siente el sabor. Vive el momento."
              description="En Estelar Resto la cocina, el ambiente y el servicio se unen para crear una experiencia deliciosa, moderna y memorable."
            />
          </div>
          <PromiseCard />
        </div>
      </section>
    </main>
  );
}
