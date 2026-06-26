type PromiseItem = {
  title: string;
  description: string;
};

const promiseItems: PromiseItem[] = [
  {
    title: "Sabores creativos",
    description:
      "Menú pensado para sorprender con presentaciones modernas y combinaciones equilibradas.",
  },
  {
    title: "Diseño acogedor",
    description:
      "Un espacio contemporáneo con detalles cálidos que invitan a quedarse.",
  },
];

export default function PromiseCard() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {promiseItems.map((item) => (
        <article
          key={item.title}
          className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20"
        >
          <h3 className="text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-slate-300">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
