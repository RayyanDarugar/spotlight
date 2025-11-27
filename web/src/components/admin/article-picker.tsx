"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Article } from "@/types/content";

interface ArticlePickerProps {
  selectedArticleId?: string;
  onSelect: (article: Article) => void;
}

export function ArticlePicker({
  selectedArticleId,
  onSelect,
}: ArticlePickerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchQuery.length >= 3) {
      handleSearch();
    }
  }, [searchQuery]);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/articles?q=${encodeURIComponent(searchQuery)}`
      );
      const data = await res.json();
      setArticles(data);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search articles by title or source..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {loading && (
        <div className="text-center text-sm text-muted-foreground">
          Searching...
        </div>
      )}

      <div className="space-y-2">
        {articles.map((article) => (
          <Card
            key={article.id}
            className={`cursor-pointer transition-colors ${
              selectedArticleId === article.id
                ? "border-primary bg-primary/5"
                : "hover:bg-accent"
            }`}
            onClick={() => onSelect(article)}
          >
            <CardHeader>
              <CardTitle className="text-sm">{article.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {article.source} • {new Date(article.publicationDate).toLocaleDateString()}
              </p>
              <p className="mt-2 text-sm">{article.summary}</p>
              <Button
                variant="link"
                className="mt-2 h-auto p-0 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(article.url, "_blank");
                }}
              >
                View article →
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {!loading && searchQuery.length >= 3 && articles.length === 0 && (
        <div className="text-center text-sm text-muted-foreground">
          No articles found. You can add a new article manually.
        </div>
      )}
    </div>
  );
}

