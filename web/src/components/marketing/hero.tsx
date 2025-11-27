import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="grid gap-6 rounded-3xl border border-border/70 bg-card/60 p-8 shadow-card backdrop-blur md:grid-cols-[2fr_1fr]">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Coming Soon
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Resurface underreported stories with trusted context and eyewitness
          media.
        </h1>
        <p className="text-base text-muted-foreground">
          Spotlight pairs longform reporting with curated ground-level footage,
          reliability intelligence, and transparent sourcing inspired by Ground
          News.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/topics">Explore Topics</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/dashboard">Curation Dashboard</Link>
          </Button>
        </div>
      </div>
      <div className="rounded-2xl border border-border/50 bg-gradient-to-br from-brand-50 to-white p-4 text-sm text-muted-foreground shadow-inner">
        <ul className="space-y-3">
          <li>
            <span className="font-semibold text-ink-700">Discovery feed</span>{" "}
            surfaces overlooked conflicts with bias indicators.
          </li>
          <li>
            <span className="font-semibold text-ink-700">
              Topic split view
            </span>{" "}
            pairs trusted articles with curated social testimony.
          </li>
          <li>
            <span className="font-semibold text-ink-700">
              Reliability lab
            </span>{" "}
            scores provenance, credibility, and verification assets.
          </li>
          <li>
            <span className="font-semibold text-ink-700">
              Admin curation tools
            </span>{" "}
            streamline article/post ingestion and publishing.
          </li>
        </ul>
      </div>
    </section>
  );
}

