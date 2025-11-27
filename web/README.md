## Spotlight Web

This package contains the Next.js 16 frontend for Spotlight, an underreported news platform inspired by Ground News. It ships with Tailwind CSS v4, shadcn/ui, and a neutral newsroom palette geared toward metadata-heavy layouts.

### Tech Stack

- Next.js App Router (TypeScript)
- Tailwind CSS v4 + shadcn/ui
- next-themes powered dark/light switching

### Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to view the marketing splash page scaffold that validates theming, layout, and component wiring.

### Key Directories

- `src/app` – App Router routes, layout, and global providers.
- `src/components` – layout primitives, marketing components, shadcn/ui exports.
- `src/lib` – configuration and helpers (`siteConfig`, utilities).
- `src/types` – shared content models (Topic, Article, SocialPost, etc.).

### Next Steps

1. Build the discovery feed, topic split view, and admin dashboard experiences.
2. Hook up REST/Elastic endpoints for topics, search, and reliability scoring.
3. Layer in auth, subscriptions, and ad slot management as described in the product spec.
