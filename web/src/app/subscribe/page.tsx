"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SubscribePage() {
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/subscribe/create-checkout`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );
      const data = await res.json();
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      }
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">Subscribe to Spotlight</h1>
          <p className="text-lg text-muted-foreground">
            Unlock full access to underreported news and curated content
          </p>
        </div>

        <div className="mt-12 flex justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-2xl">Premium Plan</CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold">$5</span>
                <span className="text-muted-foreground">/month</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ul className="space-y-3">
                {[
                  "Full access to all topic pages",
                  "Curated social media content",
                  "Reliability scores and analysis",
                  "Timeline and key facts",
                  "Ad-free experience",
                  "Support independent journalism",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="size-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                size="lg"
                onClick={handleSubscribe}
                disabled={loading}
              >
                {loading ? "Processing..." : "Subscribe Now"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Cancel anytime. No hidden fees.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
  );
}

