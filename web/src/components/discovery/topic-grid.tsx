import { TopicBundle } from "@/types/presentation";
import { TopicCard } from "@/components/discovery/topic-card";

interface TopicGridProps {
  topics: TopicBundle[];
}

export function TopicGrid({ topics }: TopicGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {topics.map((topic) => (
        <TopicCard key={topic.id} topic={topic} />
      ))}
    </div>
  );
}

