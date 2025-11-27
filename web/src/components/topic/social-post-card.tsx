import { Globe, LinkIcon, Play } from "lucide-react";
import Link from "next/link";

import { ReliabilityBadge } from "@/components/topic/reliability-badge";
import { SocialPost } from "@/types/content";
import { ReactNode } from "react";

interface SocialPostCardProps {
  post: SocialPost;
}

const platformIcon: Record<SocialPost["platform"], ReactNode> = {
  twitter: <Globe className="size-4" />,
  instagram: <Globe className="size-4" />,
  tiktok: <Play className="size-4" />,
  youtube: <Play className="size-4" />,
  threads: <Globe className="size-4" />,
  other: <Globe className="size-4" />,
};

export function SocialPostCard({ post }: SocialPostCardProps) {
  return (
    <article className="space-y-3 rounded-2xl border border-border/70 bg-background/80 p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <div className="flex items-center gap-2">
          {platformIcon[post.platform]}
          <span>{post.platform}</span>
        </div>
        <ReliabilityBadge score={post.reliabilityScore} compact />
      </div>
      <div className="text-sm font-semibold">@{post.authorHandle}</div>
      <p className="text-sm text-muted-foreground">
        {new Date(post.timestamp).toLocaleString()}
      </p>
      {post.mediaUrls.length > 0 && (
        <div className="rounded-xl border border-border/70 bg-card/70 p-3 text-xs text-muted-foreground">
          Media attachments ({post.mediaUrls.length})
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border/50 px-3 py-1 text-xs font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
      <Link
        href={post.url}
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em]"
        target="_blank"
        rel="noopener noreferrer"
      >
        View source
        <LinkIcon className="size-3.5" />
      </Link>
    </article>
  );
}

