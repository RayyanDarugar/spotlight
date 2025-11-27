"use client";

import { useMemo } from "react";
import { Funnel, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TopicBundle } from "@/types/presentation";

interface FilterState {
  region: string;
  tag: string;
  sort: "recent" | "score";
}

interface FilterBarProps {
  topics: TopicBundle[];
  active: FilterState;
  onChange: (next: FilterState) => void;
}

const sortOptions = [
  { label: "Most recent", value: "recent" },
  { label: "Highest score", value: "score" },
];

export function FilterBar({ topics, active, onChange }: FilterBarProps) {
  const regions = useMemo(
    () => Array.from(new Set(topics.map((topic) => topic.region))),
    [topics],
  );
  const tags = useMemo(
    () => Array.from(new Set(topics.flatMap((topic) => topic.tags))),
    [topics],
  );

  const update = (patch: Partial<FilterState>) =>
    onChange({ ...active, ...patch });

  return (
    <div className="rounded-3xl border border-border/70 bg-card/60 p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Funnel className="size-4" />
        Filter overlooked coverage
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField
          label="Region"
          value={active.region}
          onChange={(value) => update({ region: value })}
          options={["all", ...regions]}
        />
        <SelectField
          label="Tag"
          value={active.tag}
          onChange={(value) => update({ tag: value })}
          options={["all", ...tags]}
        />
        <SelectField
          label="Sort"
          value={active.sort}
          onChange={(value) => update({ sort: value as FilterState["sort"] })}
          options={sortOptions.map((option) => option.value)}
          renderLabel={(value) =>
            sortOptions.find((option) => option.value === value)?.label || value
          }
        />
        <Button
          variant="outline"
          className="mt-6 w-full"
          onClick={() => onChange({ region: "all", tag: "all", sort: "recent" })}
        >
          <RefreshCw className="mr-2 size-4" />
          Reset filters
        </Button>
      </div>
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  renderLabel?: (value: string) => string;
}

function SelectField({
  label,
  value,
  options,
  onChange,
  renderLabel,
}: SelectFieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-muted-foreground">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "rounded-2xl border border-border/70 bg-background/80 px-3 py-2 font-semibold text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        )}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {renderLabel ? renderLabel(option) : option}
          </option>
        ))}
      </select>
    </label>
  );
}

