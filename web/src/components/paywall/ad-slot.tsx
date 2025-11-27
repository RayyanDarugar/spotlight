"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AdSlot } from "@/types/content";

interface AdSlotProps {
  placement?: "sidebar" | "bottom";
}

export function AdSlotComponent({ placement = "bottom" }: AdSlotProps) {
  const [ad, setAd] = useState<AdSlot | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAd();
  }, []);

  const loadAd = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/ads?placement=${placement}&active=true`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.length > 0) {
          setAd(data[0]);
        }
      }
    } catch (error) {
      console.error("Error loading ad:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !ad) {
    return null;
  }

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="p-6">
        <div className="space-y-3">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            Supported by
          </div>
          <div>
            <h3 className="font-semibold">{ad.organization}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{ad.copy}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(ad.ctaUrl, "_blank")}
            className="w-full"
          >
            {ad.ctaLabel}
            <ExternalLink className="ml-2 size-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

