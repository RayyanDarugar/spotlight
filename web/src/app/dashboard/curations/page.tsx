"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/admin/dashboard-layout";
import { TopicEditor } from "@/components/admin/topic-editor";
import { ArticlePicker } from "@/components/admin/article-picker";
import { SocialPostImporter } from "@/components/admin/social-post-importer";
import { CurationPublishBar } from "@/components/admin/curation-publish-bar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Topic, Article, SocialPost } from "@/types/content";

export default function CurationsPage() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!topic) return;
    setSaving(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/curation`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topic_id: topic.id,
            article_id: selectedArticle?.id,
            social_post_ids: socialPosts.map((p) => p.id),
          }),
        }
      );
      if (!res.ok) throw new Error("Failed to save curation");
    } catch (error) {
      console.error("Error saving curation:", error);
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!topic) return;
    setSaving(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/topics/${topic.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "published" }),
        }
      );
      if (!res.ok) throw new Error("Failed to publish");
      setTopic({ ...topic, status: "published" });
    } catch (error) {
      console.error("Error publishing:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleUnpublish = async () => {
    if (!topic) return;
    setSaving(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/topics/${topic.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "draft" }),
        }
      );
      if (!res.ok) throw new Error("Failed to unpublish");
      setTopic({ ...topic, status: "draft" });
    } catch (error) {
      console.error("Error unpublishing:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleAddPost = async (url: string) => {
    // In production, this would call the backend to import the post
    const newPost: SocialPost = {
      id: Date.now().toString(),
      platform: "twitter",
      postId: "temp",
      url,
      authorHandle: "unknown",
      timestamp: new Date().toISOString(),
      embedHtml: `<a href="${url}">${url}</a>`,
      mediaUrls: [],
      reliabilityScore: 50,
      tags: [],
    };
    setSocialPosts([...socialPosts, newPost]);
  };

  const handleRemovePost = (id: string) => {
    setSocialPosts(socialPosts.filter((p) => p.id !== id));
  };

  const handleUpdatePost = (id: string, updates: Partial<SocialPost>) => {
    setSocialPosts(
      socialPosts.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Create Curation</h1>
          <p className="text-muted-foreground">
            Build a topic page with article and social posts
          </p>
        </div>

        <Tabs defaultValue="topic" className="space-y-6">
          <TabsList>
            <TabsTrigger value="topic">Topic</TabsTrigger>
            <TabsTrigger value="article">Article</TabsTrigger>
            <TabsTrigger value="posts">Social Posts</TabsTrigger>
          </TabsList>

          <TabsContent value="topic">
            <TopicEditor
              topic={topic || undefined}
              onSave={async (data) => {
                // Save topic logic
                setTopic(data as Topic);
              }}
              onCancel={() => {}}
            />
          </TabsContent>

          <TabsContent value="article">
            <ArticlePicker
              selectedArticleId={selectedArticle?.id}
              onSelect={setSelectedArticle}
            />
          </TabsContent>

          <TabsContent value="posts">
            <SocialPostImporter
              posts={socialPosts}
              onAdd={handleAddPost}
              onRemove={handleRemovePost}
              onUpdate={handleUpdatePost}
            />
          </TabsContent>
        </Tabs>

        {topic && (
          <CurationPublishBar
            status={topic.status || "draft"}
            onSave={handleSave}
            onPublish={handlePublish}
            onUnpublish={handleUnpublish}
            saving={saving}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

