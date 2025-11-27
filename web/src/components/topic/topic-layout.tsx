import { ArticlePanel } from "@/components/topic/article-panel";
import { SocialFeed } from "@/components/topic/social-feed";
import { Timeline } from "@/components/topic/timeline";
import { ReliabilityBadge } from "@/components/topic/reliability-badge";
import { AdSlotComponent } from "@/components/paywall/ad-slot";
import { TopicBundle } from "@/types/presentation";

export function TopicLayout({ topic }: { topic: TopicBundle }) {
  return (
    <div className="space-y-8">
      <header className="space-y-4 rounded-3xl border border-border/70 bg-card/70 p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              Spotlight Topic
            </p>
            <h1 className="text-3xl font-semibold leading-tight">
              {topic.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              Region: {topic.region} · Updated{" "}
              {new Date(topic.lastUpdated).toLocaleDateString()}
            </p>
          </div>
          <ReliabilityBadge score={topic.reliability.score} />
        </div>
        <p className="text-sm text-muted-foreground">{topic.summary}</p>
        <div className="flex flex-wrap gap-2">
          {topic.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/70 px-3 py-1 text-xs font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <ArticlePanel topic={topic} />
        <SocialFeed topic={topic} />
      </div>
      <Timeline topic={topic} />
      <AdSlotComponent placement="bottom" />
    </div>
  );
}

