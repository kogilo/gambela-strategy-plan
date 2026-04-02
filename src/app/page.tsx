import Hero from "@/components/Hero";
import SectionCard from "@/components/SectionCard";

const sections = [
  {
    title: "Vision",
    description:
      "Build a peaceful, safe, and economically stable Gambela where indigenous communities live without fear and displaced people return safely to their ancestral land.",
  },
  {
    title: "Strategic Map",
    description:
      "Connect learning, internal capacity, indigenous people outcomes, and sustainable resources into one long-term strategic framework.",
  },
  {
    title: "Balanced Scorecard",
    description:
      "Track progress using clear objectives, measures, targets, and initiatives across four perspectives.",
  },
];

export default function HomePage() {
  return (
    <main className="bg-slate-50">
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
            Strategic Framework
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            A complete roadmap for protection, peace, and sustainable development
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            The platform combines non-violent strategy, community protection,
            lawful advocacy, economic resilience, and long-term institutional reform.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {sections.map((section) => (
            <SectionCard
              key={section.title}
              title={section.title}
              description={section.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}