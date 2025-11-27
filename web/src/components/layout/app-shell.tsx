import { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-gradient-to-b from-background via-background/95 to-background px-6 py-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

