"use client";

import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface PaywallGuardProps {
  children: React.ReactNode;
  requiresSubscription?: boolean;
}

export function PaywallGuard({
  children,
  requiresSubscription = true,
}: PaywallGuardProps) {
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAccess();
  }, []);

  const checkAccess = async () => {
    try {
      // Check if we're in development mode - allow access without subscription
      const isDevelopment = process.env.NODE_ENV === "development";
      
      // Try to get auth token from localStorage
      const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
      
      if (!token && isDevelopment) {
        // In development, allow access without authentication
        setHasAccess(true);
        setLoading(false);
        return;
      }
      
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/auth/me`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );
      if (res.ok) {
        const user = await res.json();
        setHasAccess(user.subscription?.active || false);
      } else if (isDevelopment) {
        // In development, allow access even if not authenticated
        setHasAccess(true);
      }
    } catch (error) {
      console.error("Access check error:", error);
      // In development, allow access on error
      if (process.env.NODE_ENV === "development") {
        setHasAccess(true);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (requiresSubscription && !hasAccess) {
    return (
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
            <Lock className="size-6 text-muted-foreground" />
          </div>
          <CardTitle>Subscription Required</CardTitle>
          <CardDescription>
            Access to full topic pages requires an active subscription.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Subscribe for $5/month to access:
            </p>
            <ul className="space-y-1 text-sm">
              <li>• Full topic pages with curated content</li>
              <li>• Reliability scores and analysis</li>
              <li>• Timeline and key facts</li>
              <li>• Ad-free experience</li>
            </ul>
          </div>
          <Button
            className="w-full"
            onClick={() => {
              window.location.href = "/subscribe";
            }}
          >
            Subscribe Now
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              window.location.href = "/topics";
            }}
          >
            Browse Free Topics
          </Button>
        </CardContent>
      </Card>
    );
  }

  return <>{children}</>;
}

