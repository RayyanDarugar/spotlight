"use client";

import { useState } from "react";
import { Save, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CurationPublishBarProps {
  status: "draft" | "published";
  onSave: () => Promise<void>;
  onPublish: () => Promise<void>;
  onUnpublish: () => Promise<void>;
  saving?: boolean;
}

export function CurationPublishBar({
  status,
  onSave,
  onPublish,
  onUnpublish,
  saving = false,
}: CurationPublishBarProps) {
  const [publishing, setPublishing] = useState(false);

  const handlePublish = async () => {
    setPublishing(true);
    try {
      if (status === "published") {
        await onUnpublish();
      } else {
        await onPublish();
      }
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="sticky bottom-0 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 p-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant={status === "published" ? "default" : "secondary"}>
            {status === "published" ? "Published" : "Draft"}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onSave}
            disabled={saving || publishing}
          >
            <Save className="mr-2 size-4" />
            {saving ? "Saving..." : "Save Draft"}
          </Button>
          <Button
            onClick={handlePublish}
            disabled={saving || publishing}
            variant={status === "published" ? "outline" : "default"}
          >
            {status === "published" ? (
              <>
                <EyeOff className="mr-2 size-4" />
                {publishing ? "Unpublishing..." : "Unpublish"}
              </>
            ) : (
              <>
                <Eye className="mr-2 size-4" />
                {publishing ? "Publishing..." : "Publish"}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

