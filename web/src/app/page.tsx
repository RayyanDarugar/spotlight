import { Hero } from "@/components/marketing/hero";
import { TopicGrid } from "@/components/discovery/topic-grid";
import { getTopicBundles } from "@/lib/data/mock-topics";

const roadmap = [
  {
    heading: "Discovery Feed",
    copy: "Card-based feed with filters for region, topic, and recency powered by Elastic search.",
  },
  {
    heading: "Dual-Pane Topic Pages",
    copy: "Left column for trusted longform, right column for curated social eyewitness reporting.",
  },
  {
    heading: "Reliability Lab",
    copy: "Automated scoring system logging provenance, credibility, consistency, and verification assets.",
  },
  {
    heading: "Curation Dashboard",
    copy: "Admin tooling for topic CRUD, social ingestion, publishing workflow, and ad slot controls.",
  },
];

export default function Home() {
  const topics = getTopicBundles().slice(0, 2);
  return (
    <div className="space-y-10">
      <Hero />
      <section className="grid gap-4 md:grid-cols-2">
        {roadmap.map((item) => (
          <article
            key={item.heading}
            className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold tracking-tight">
              {item.heading}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{item.copy}</p>
          </article>
        ))}
      </section>
      <section className="space-y-4">
        <header>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Featured topics
          </p>
          <h2 className="text-2xl font-semibold">What Spotlight tracks now</h2>
        </header>
        <TopicGrid topics={topics} />
      </section>
    </div>
  );
}
