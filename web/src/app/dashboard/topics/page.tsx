"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import { DashboardLayout } from "@/components/admin/dashboard-layout";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TopicEditor } from "@/components/admin/topic-editor";
import { Topic } from "@/types/content";

export default function TopicsPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/topics`
      );
      const data = await res.json();
      setTopics(data);
    } catch (error) {
      console.error("Error loading topics:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data: Partial<Topic>) => {
    try {
      const url = editingTopic
        ? `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/topics/${editingTopic.id}`
        : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/topics`;
      const method = editingTopic ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to save topic");
      await loadTopics();
      setEditingTopic(null);
    } catch (error) {
      console.error("Error saving topic:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this topic?")) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/topics/${id}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to delete topic");
      await loadTopics();
    } catch (error) {
      console.error("Error deleting topic:", error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              {editingTopic ? "Edit Topic" : "Topics"}
            </h1>
            <p className="text-muted-foreground">
              {editingTopic
                ? "Update topic details"
                : "Manage all topics"}
            </p>
          </div>
          {!editingTopic && (
            <Button onClick={() => setEditingTopic({} as Topic)}>
              <Plus className="mr-2 size-4" />
              New Topic
            </Button>
          )}
        </div>

        {editingTopic ? (
          <TopicEditor
            topic={editingTopic}
            onSave={handleSave}
            onCancel={() => setEditingTopic(null)}
          />
        ) : (
          <>
            {loading ? (
              <div className="text-center text-muted-foreground">Loading...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topics.map((topic) => (
                    <TableRow key={topic.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/topics/${topic.slug}`}
                          className="hover:underline"
                        >
                          {topic.title}
                        </Link>
                      </TableCell>
                      <TableCell>{topic.region}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            topic.status === "published" ? "default" : "secondary"
                          }
                        >
                          {topic.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(topic.lastUpdated).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingTopic(topic)}
                          >
                            <Edit className="size-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(topic.id)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

