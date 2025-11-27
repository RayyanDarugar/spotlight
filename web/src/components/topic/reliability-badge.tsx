import { Gauge } from "lucide-react";

interface ReliabilityBadgeProps {
  score: number;
  compact?: boolean;
}

export function ReliabilityBadge({ score, compact }: ReliabilityBadgeProps) {
  const label = reliabilityLabel(score);
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/90 px-3 py-1 text-xs font-semibold">
      <Gauge className="size-3 text-primary" />
      {!compact && <span className="text-muted-foreground">Reliability</span>}
      <span className="text-primary">{score}</span>
      {!compact && <span className="text-muted-foreground">{label}</span>}
    </div>
  );
}

const reliabilityLabel = (score: number) => {
  if (score >= 80) return "High confidence";
  if (score >= 60) return "Moderate";
  return "Needs review";
};

