"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Topic, TopicStatus } from "@/types/content";

interface TopicEditorProps {
  topic?: Topic;
  onSave: (data: Partial<Topic>) => Promise<void>;
  onCancel: () => void;
}

export function TopicEditor({ topic, onSave, onCancel }: TopicEditorProps) {
  const [formData, setFormData] = useState({
    title: topic?.title || "",
    slug: topic?.slug || "",
    summary: topic?.summary || "",
    region: topic?.region || "",
    tags: topic?.tags || [],
    keyFacts: topic?.keyFacts || [],
    status: topic?.status || "draft",
    primaryArticleId: topic?.primaryArticleId || "",
  });
  const [tagInput, setTagInput] = useState("");
  const [factInput, setFactInput] = useState("");
  const [saving, setSaving] = useState(false);

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tag),
    });
  };

  const handleAddFact = () => {
    if (factInput.trim() && !formData.keyFacts.includes(factInput.trim())) {
      setFormData({
        ...formData,
        keyFacts: [...formData.keyFacts, factInput.trim()],
      });
      setFactInput("");
    }
  };

  const handleRemoveFact = (fact: string) => {
    setFormData({
      ...formData,
      keyFacts: formData.keyFacts.filter((f) => f !== fact),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(formData);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="slug">Slug</Label>
        <Input
          id="slug"
          value={formData.slug}
          onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          value={formData.summary}
          onChange={(e) =>
            setFormData({ ...formData, summary: e.target.value })
          }
          rows={4}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="region">Region</Label>
        <Input
          id="region"
          value={formData.region}
          onChange={(e) => setFormData({ ...formData, region: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Tags</Label>
        <div className="flex gap-2">
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddTag();
              }
            }}
            placeholder="Add tag"
          />
          <Button type="button" onClick={handleAddTag} variant="outline">
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="ml-2 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Key Facts</Label>
        <div className="flex gap-2">
          <Textarea
            value={factInput}
            onChange={(e) => setFactInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.metaKey) {
                e.preventDefault();
                handleAddFact();
              }
            }}
            placeholder="Add key fact"
            rows={2}
          />
          <Button type="button" onClick={handleAddFact} variant="outline">
            Add
          </Button>
        </div>
        <ul className="space-y-1">
          {formData.keyFacts.map((fact) => (
            <li key={fact} className="flex items-center justify-between rounded border p-2 text-sm">
              <span>{fact}</span>
              <button
                type="button"
                onClick={() => handleRemoveFact(fact)}
                className="text-destructive hover:underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={formData.status}
          onValueChange={(value: TopicStatus) =>
            setFormData({ ...formData, status: value })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="published">Published</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Topic"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

