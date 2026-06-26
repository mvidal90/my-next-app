const features = [
  {
    title: "Ambiente espacial",
    description:
      "Un espacio moderno, elegante y relajado pensado para disfrutar con amigos, familia o en una cita especial.",
  },
  {
    title: "Sabores premium",
    description:
      "Ingredientes frescos y técnicas cuidadas para ofrecer una experiencia gastronómica memorable en cada plato.",
  },
  {
    title: "Servicio atento",
    description:
      "Atención personalizada y rápida en cada visita, con el detalle perfecto para que disfrutes sin preocupaciones.",
  },
];

export default function FeatureCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {features.map((feature) => (
        <article
          key={feature.title}
          className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 backdrop-blur-sm"
        >
          <h2 className="text-2xl font-semibold text-white">{feature.title}</h2>
          <p className="mt-4 text-slate-300">{feature.description}</p>
        </article>
      ))}
    </div>
  );
}
