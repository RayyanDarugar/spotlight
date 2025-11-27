"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopicCard } from "@/components/discovery/topic-card";
import { Topic } from "@/types/content";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [results, setResults] = useState<{ topics: Topic[]; posts: any[] }>({
    topics: [],
    posts: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length >= 2) {
      handleSearch(query);
    } else {
      setResults({ topics: [], posts: [] });
    }
  }, [query]);

  const handleSearch = async (q: string) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/search?q=${encodeURIComponent(q)}`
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
    <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8">
          <h1 className="mb-4 text-3xl font-bold">Search</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search topics, articles, posts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {loading && (
          <div className="text-center text-muted-foreground">Searching...</div>
        )}

        {!loading && query.length >= 2 && (
          <>
            {results.topics.length > 0 && (
              <div className="mb-8">
                <h2 className="mb-4 text-xl font-semibold">Topics</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {results.topics.map((topic) => (
                    <TopicCard key={topic.id} topic={topic} />
                  ))}
                </div>
              </div>
            )}

            {results.posts.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold">Social Posts</h2>
                <div className="space-y-4">
                  {results.posts.map((post) => (
                    <Card key={post.id}>
                      <CardHeader>
                        <CardTitle className="text-sm">
                          @{post.author_handle} on {post.platform}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          {post.content?.slice(0, 200)}...
                        </p>
                        <a
                          href={post.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 text-xs text-primary hover:underline"
                        >
                          View original →
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {results.topics.length === 0 && results.posts.length === 0 && (
              <div className="text-center text-muted-foreground">
                No results found for &quot;{query}&quot;
              </div>
            )}
          </>
        )}

        {query.length < 2 && (
          <div className="text-center text-muted-foreground">
            Enter at least 2 characters to search
          </div>
        )}
      </div>
  );
}

