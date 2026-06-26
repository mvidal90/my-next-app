import SectionCard from "./section-card";

export type HomeSectionItem = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export default function SectionGrid({ sections }: { sections: HomeSectionItem[] }) {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {sections.map((section) => (
        <SectionCard key={section.title} section={section} />
      ))}
    </div>
  );
}
