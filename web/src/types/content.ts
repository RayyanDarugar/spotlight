export type TopicStatus = "draft" | "published";

export interface Article {
  id: string;
  title: string;
  source: string;
  url: string;
  summary: string;
  publicationDate: string;
  fullText?: string;
  paywalled: boolean;
}

export interface SocialPost {
  id: string;
  platform: "twitter" | "instagram" | "tiktok" | "youtube" | "threads" | "other";
  postId: string;
  url: string;
  authorHandle: string;
  timestamp: string;
  embedHtml: string;
  mediaUrls: string[];
  reliabilityScore: number;
  tags: string[];
}

export interface ReliabilitySnapshot {
  score: number;
  factors: string[];
  updatedAt: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  evidenceLinks?: string[];
}

export interface Topic {
  id: string;
  title: string;
  slug: string;
  summary: string;
  region: string;
  tags: string[];
  primaryArticleId: string;
  lastUpdated: string;
  status: TopicStatus;
  keyFacts: string[];
  timeline: TimelineEvent[];
  metadata: {
    coverageBias?: string;
    casualties?: string;
    humanitarianStatus?: string;
  };
}

export interface Curation {
  id: string;
  topicId: string;
  articleId: string;
  socialPostIds: string[];
  curatorId: string;
  notes?: string;
  publishedAt?: string;
}

export interface AdSlot {
  id: string;
  organization: string;
  copy: string;
  ctaLabel: string;
  ctaUrl: string;
  active: boolean;
}

