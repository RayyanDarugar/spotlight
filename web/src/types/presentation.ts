import {
  Article,
  ReliabilitySnapshot,
  SocialPost,
  Topic,
} from "@/types/content";

export interface TopicBundle extends Topic {
  article: Article;
  socialPosts: SocialPost[];
  reliability: ReliabilitySnapshot;
  highlightImage: string;
  perspectiveSummary: string;
}

