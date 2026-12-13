# AGENTS.md · youtube-lite

> Technical and architecture decisions live here. Layout, flow and product decisions live in `DESIGN.md`. When this file and the code disagree, the code wins until the person decides; note the conflict under Open questions.

## Stack (decided)
- **Vite + Vue 3 + TypeScript**
- **Vitest** for tests, from the start (stores + API logic first)
- **Pinia** for state, **Vue Router** for routing
- Icons: Lucide (matches the design system in pen.dev)

## Architecture decisions
- **2026-12-13 — API key persisted in `localStorage`** (survives tab close; sessionStorage rejected because it dies with the tab). Key **validated on Save** in Setup (API call at save time), not on first search. Copy in the Setup screen ("Your key is stored in this browser only") depends on this staying true.
- **2026-12-13 — Pinia, 3 stores:** `settings` (theme dark/light, persisted), `key` (apiKey + status missing/valid/invalid, persisted, `save()` validates via API), `search` (query, results, loading, error — transient, not persisted).
- **2026-12-13 — Vue Router, routes:** `/` Home, `/search` Search, `/watch/:id` Player, `/setup` Setup. **No route guards** — a missing key is a designed state (banner/link), not a block; `/watch/:id` works without a key (the embed does not use the API). Search query lives in the URL (`/search?q=`) so back/forward navigate between searches.
- **2026-12-13 — Setup links** ("Open Cloud Console", "Open API library") must point to the real Google Cloud URLs in code.

## Open questions
- (none yet)
