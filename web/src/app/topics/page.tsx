import { TopicFeed } from "@/components/discovery/topic-feed";
import { getTopicBundles } from "@/lib/data/mock-topics";

export default function TopicsPage() {
  const topics = getTopicBundles();
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Spotlight Discovery
        </p>
        <h1 className="text-3xl font-semibold leading-tight">
          Underreported topics
        </h1>
        <p className="text-sm text-muted-foreground">
          Browse curated conflicts, humanitarian crises, and climate events with
          transparent sourcing.
        </p>
      </header>
      <TopicFeed topics={topics} />
    </div>
  );
}

