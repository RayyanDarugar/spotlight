"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ReliabilityBadge } from "@/components/topic/reliability-badge";
import { cn } from "@/lib/utils";
import { TopicBundle } from "@/types/presentation";

interface TopicCardProps {
  topic: TopicBundle;
  className?: string;
}

export function TopicCard({ topic, className }: TopicCardProps) {
  return (
    <article
      className={cn(
        "relative flex flex-col gap-4 rounded-3xl border border-border/70 bg-card/80 p-6 shadow-card",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-primary">
            {topic.region}
          </p>
          <h3 className="mt-1 text-xl font-semibold leading-tight">
            {topic.title}
          </h3>
        </div>
        <ReliabilityBadge score={topic.reliability.score} />
      </div>

      <p className="text-sm text-muted-foreground">{topic.summary}</p>

      <dl className="grid gap-2 text-xs">
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Primary Outlet</dt>
          <dd className="font-medium text-ink-700">{topic.article.source}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Updated</dt>
          <dd>{new Date(topic.lastUpdated).toLocaleDateString()}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-2">
        {topic.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border/70 px-3 py-1 text-xs font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      <Link
        href={`/topics/${topic.slug}`}
        className="group inline-flex items-center justify-between rounded-2xl border border-border/70 px-4 py-3 text-sm font-semibold hover:border-primary"
      >
        Dive deeper
        <ArrowUpRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </article>
  );
}

