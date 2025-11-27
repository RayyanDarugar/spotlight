import { TopicBundle } from "@/types/presentation";
import { SocialPostCard } from "@/components/topic/social-post-card";

export function SocialFeed({ topic }: { topic: TopicBundle }) {
  return (
    <section className="space-y-4 rounded-3xl border border-border/70 bg-card/60 p-6 shadow-card">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Eyewitness Stream
        </p>
        <h2 className="text-xl font-semibold leading-tight">
          Perspectives from the ground
        </h2>
        <p className="text-sm text-muted-foreground">
          {topic.perspectiveSummary}
        </p>
      </div>
      <div className="space-y-4">
        {topic.socialPosts.map((post) => (
          <SocialPostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

