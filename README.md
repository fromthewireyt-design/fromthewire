# From the Wire

Source for [fromthewire.dev](https://fromthewire.dev). Grab popcorn. We're talking tech.

## Add a new post

1. Create a file in `posts/` named `YYYY-MM-DD-your-title.md`.
2. Start it with this header, then write in Markdown below it:

```
---
title: Your Post Title
date: 2026-12-20
description: One sentence shown on the home page.
tags: [networking, security]
---
```

3. Commit. Cloudflare rebuilds and publishes the site automatically.

If two posts share a date, add `order: 1`, `order: 2` and so on. The higher number shows first.

Add `draft: true` to the header to keep a post unpublished.

## Pages

Files in `pages/` become top-level pages (`pages/about.md` → `/about/`).

## Build locally

```
npm install
npm run build
```

The site is written to `dist/`.

## Cloudflare settings (Workers, static assets)

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`, serves `dist/`)
