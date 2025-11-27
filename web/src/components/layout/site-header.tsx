import Link from "next/link";
import { siteConfig } from "@/lib/constants/site";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { SearchTrigger } from "@/components/search/search-trigger";

export function SiteHeader() {
  return (
    <header className="border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-card shadow-card">
            <span className="text-primary">◎</span>
          </div>
          <div className="flex flex-col">
            <span>{siteConfig.name}</span>
            <span className="text-xs font-medium text-muted-foreground">
              Underreported News
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <SearchTrigger />
          <nav className="hidden items-center gap-4 md:flex">
            <Link href="/topics" className="hover:text-foreground">
              Topics
            </Link>
            <Link href="/dashboard" className="hover:text-foreground">
              Dashboard
            </Link>
            <Link href="/about" className="hover:text-foreground">
              About
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

