"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SocialPost } from "@/types/content";

interface SocialPostImporterProps {
  posts: SocialPost[];
  onAdd: (url: string) => Promise<void>;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<SocialPost>) => void;
}

export function SocialPostImporter({
  posts,
  onAdd,
  onRemove,
  onUpdate,
}: SocialPostImporterProps) {
  const [urlInput, setUrlInput] = useState("");
  const [importing, setImporting] = useState(false);

  const handleImport = async () => {
    if (!urlInput.trim()) return;
    setImporting(true);
    try {
      await onAdd(urlInput.trim());
      setUrlInput("");
    } catch (error) {
      console.error("Import error:", error);
    } finally {
      setImporting(false);
    }
  };

  const detectPlatform = (url: string): SocialPost["platform"] => {
    if (url.includes("twitter.com") || url.includes("x.com")) return "twitter";
    if (url.includes("instagram.com")) return "instagram";
    if (url.includes("tiktok.com")) return "tiktok";
    if (url.includes("youtube.com")) return "youtube";
    if (url.includes("threads.net")) return "threads";
    return "other";
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          type="url"
          placeholder="Paste social media post URL..."
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleImport();
            }
          }}
        />
        <Button onClick={handleImport} disabled={importing || !urlInput.trim()}>
          <Plus className="mr-2 size-4" />
          {importing ? "Importing..." : "Import"}
        </Button>
      </div>

      <div className="space-y-2">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{post.platform}</Badge>
                    <span className="text-sm font-medium">
                      @{post.authorHandle}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(post.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <div
                    className="text-sm"
                    dangerouslySetInnerHTML={{ __html: post.embedHtml }}
                  />
                  <div className="flex items-center gap-2">
                    <Label className="text-xs">Reliability Score:</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={post.reliabilityScore}
                      onChange={(e) =>
                        onUpdate(post.id, {
                          reliabilityScore: parseInt(e.target.value) || 0,
                        })
                      }
                      className="h-8 w-20"
                    />
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemove(post.id)}
                >
                  <X className="size-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center text-sm text-muted-foreground">
          No social posts added yet. Import posts by pasting their URLs above.
        </div>
      )}
    </div>
  );
}

