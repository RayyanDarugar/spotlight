import { notFound } from "next/navigation";
import { TopicLayout } from "@/components/topic/topic-layout";
import { PaywallGuard } from "@/components/paywall/paywall-guard";
import { getTopicBySlug as getMockTopicBySlug } from "@/lib/data/mock-topics";
import { TopicBundle } from "@/types/presentation";

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

async function getTopicBySlug(slug: string): Promise<TopicBundle | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/topics/${slug}`,
      { next: { revalidate: 60 } }
    );
    if (res.ok) {
      const topic = await res.json();
      // TODO: Transform API response to TopicBundle format when API is fully implemented
      // For now, fall back to mock data
    }
  } catch {
    // Fall through to mock data
  }
  
  // Fallback to mock data for development
  return getMockTopicBySlug(slug) || null;
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = await getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <PaywallGuard requiresSubscription={true}>
        <TopicLayout topic={topic} />
      </PaywallGuard>
    </div>
  );
}

