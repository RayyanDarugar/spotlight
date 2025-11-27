import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { TopicBundle } from "@/types/presentation";

export function ArticlePanel({ topic }: { topic: TopicBundle }) {
  const { article } = topic;
  return (
    <section className="space-y-6 rounded-3xl border border-border/70 bg-card/70 p-6 shadow-card">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Trusted Article
        </p>
        <h2 className="mt-2 text-2xl font-semibold leading-tight">
          {article.title}
        </h2>
        <p className="text-sm text-muted-foreground">
          {article.source} ·{" "}
          {new Date(article.publicationDate).toLocaleDateString()}
          {article.paywalled && (
            <span className="ml-2 rounded-full border border-border/60 px-2 py-0.5 text-xs">
              Paywalled
            </span>
          )}
        </p>
      </div>
      <p className="text-sm text-muted-foreground">{article.summary}</p>
      <div className="grid gap-4 rounded-2xl border border-border/60 bg-background/70 p-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Key Facts
        </h3>
        <ul className="space-y-3 text-sm">
          {topic.keyFacts.map((fact) => (
            <li key={fact} className="flex gap-2">
              <span className="mt-1 size-1.5 rounded-full bg-primary/70" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>
      <Link
        href={article.url}
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read on {article.source}
        <ExternalLink className="size-4" />
      </Link>
    </section>
  );
}

