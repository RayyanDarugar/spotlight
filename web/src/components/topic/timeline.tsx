import { TopicBundle } from "@/types/presentation";

export function Timeline({ topic }: { topic: TopicBundle }) {
  return (
    <section className="space-y-4 rounded-3xl border border-border/70 bg-background/80 p-6 shadow-inner">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Coverage Timeline
        </p>
        <h2 className="text-lg font-semibold">Signal vs silence</h2>
      </div>
      <ol className="space-y-4">
        {topic.timeline.map((event) => (
          <li key={event.id} className="relative pl-6">
            <span className="absolute left-0 top-2 size-2 rounded-full bg-primary" />
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {new Date(event.date).toLocaleDateString()}
            </p>
            <p className="text-sm font-semibold">{event.title}</p>
            <p className="text-sm text-muted-foreground">{event.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

