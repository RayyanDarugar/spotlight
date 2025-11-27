"use client";

import { useMemo, useState } from "react";

import { FilterBar } from "@/components/discovery/filter-bar";
import { TopicGrid } from "@/components/discovery/topic-grid";
import { TopicBundle } from "@/types/presentation";

export function TopicFeed({ topics }: { topics: TopicBundle[] }) {
  const [filters, setFilters] = useState({
    region: "all",
    tag: "all",
    sort: "recent" as "recent" | "score",
  });

  const filtered = useMemo(() => {
    let result = topics;
    if (filters.region !== "all") {
      result = result.filter((topic) => topic.region === filters.region);
    }
    if (filters.tag !== "all") {
      result = result.filter((topic) => topic.tags.includes(filters.tag));
    }
    if (filters.sort === "recent") {
      result = [...result].sort(
        (a, b) =>
          new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime(),
      );
    } else {
      result = [...result].sort(
        (a, b) => b.reliability.score - a.reliability.score,
      );
    }
    return result;
  }, [topics, filters]);

  return (
    <div className="space-y-6">
      <FilterBar topics={topics} active={filters} onChange={setFilters} />
      <TopicGrid topics={filtered} />
    </div>
  );
}

