"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Topic } from "@/types/content";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter();
  const [results, setResults] = useState<{ topics: Topic[]; posts: any[] }>({
    topics: [],
    posts: [],
  });
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query: string) => {
    if (query.length < 2) {
      setResults({ topics: [], posts: [] });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/search?q=${encodeURIComponent(query)}`
      );
      if (!res.ok) {
        // If search fails, return empty results
        setResults({ topics: [], posts: [] });
        return;
      }
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Search error:", error);
      // On error, set empty results instead of crashing
      setResults({ topics: [], posts: [] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Search topics, articles, posts..."
        onValueChange={handleSearch}
      />
      <CommandList>
        {loading && (
          <div className="p-6 text-center text-sm text-muted-foreground">
            Searching...
          </div>
        )}
        {!loading && results.topics.length === 0 && results.posts.length === 0 && (
          <CommandEmpty>No results found.</CommandEmpty>
        )}
        {results.topics.length > 0 && (
          <CommandGroup heading="Topics">
            {results.topics.map((topic) => (
              <CommandItem
                key={topic.id}
                onSelect={() => {
                  router.push(`/topics/${topic.slug}`);
                  onOpenChange(false);
                }}
              >
                <Search className="mr-2 size-4" />
                <div className="flex flex-col">
                  <span className="font-medium">{topic.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {topic.summary.slice(0, 60)}...
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {results.posts.length > 0 && (
          <CommandGroup heading="Social Posts">
            {results.posts.map((post) => (
              <CommandItem
                key={post.id}
                onSelect={() => {
                  window.open(post.url, "_blank");
                  onOpenChange(false);
                }}
              >
                <Search className="mr-2 size-4" />
                <div className="flex flex-col">
                  <span className="font-medium">@{post.author_handle}</span>
                  <span className="text-xs text-muted-foreground">
                    {post.platform}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}

