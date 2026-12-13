# DESIGN.md · youtube-lite

> If this file and the code disagree, the code wins until the person decides. Note the conflict under Open questions.

## Product
Minimalist YouTube interface. The user walks in, watches what they came for, and leaves — no recommendation feeds, no endless scrolling, no purposeless consumption. Four screens: Home, Search, Player, and an API-key setup tutorial (English UI).

- **Home** — entry point, focused on getting to a video fast.
- **Search** — results for what the user typed, and nothing else.
- **Player** — the most-used screen. Its one job: display exactly the video the user asked for, "no more and no less."
- **API setup** — step-by-step tutorial to configure the YouTube API key (required for search).

## Audience and voice
The person who built it plus "people like me": users who know they waste time on YouTube and want out of the loop. Technical level: basic with notions — they know what an API key is, copy and paste carefully, but don't write code. UI language: **English** throughout, including the setup tutorial. The tutorial must not assume they know what "quota" means; it may assume they can copy and paste.

## Mood
Words: **calm, focused, dark/cinematic**. Never like: YouTube's **layout and density** (thumbnail grids, crowded nav, recommendation rails), a generic SaaS dashboard, a social network (likes, counters, feeds), an ad site (banners, screaming colors).
The red accent is a **conscious borrow** from YouTube for familiarity — the prohibition is about layout, not colour (see Decisions log).

## Brand
No existing brand assets — proposals below, all **(assumed)** until confirmed:
- Base: **black** surfaces, light grey text (cinema-room feel) — **(assumed)**
- Light variant: soft off-white surfaces, same layout (assumed)
- One accent only: **red**, close to YouTube's red for familiarity — exact hex defined in `craft-system` **(assumed)**
- Font: **Inter** (confirmed), restrained sizes, no shouting headlines
- Icons: **Lucide** (outline set) — confirmed
- Logo/wordmark: none yet; text "youtube-lite" is enough — **(assumed)**

## References
- Letterboxd — take: dark base, a single accent colour; avoid: social layer (likes, reviews, followers), column density, gamification.
- MUBI — take: one focus per screen, minimal nav; avoid: sales-landing layout, photo-as-only-content, shouted typography.
- Vimeo — take: player philosophy only — "no competitor distractions or random suggestions"; avoid: the whole SaaS landing, corporate visual, CTA on every section.

## Constraints
- Responsive: must work on **desktop and mobile** (both are primary).
- Theme: **dark by default + light variant** — real reason: use in bright light/sun, where dark screens are hard to read.
- Icons: **Lucide** (outline, thin stroke) — confirmed
- Motion: minimal, only where it clarifies a transition; nothing decorative — **(assumed)**
- Accessibility baseline (focus visible, contrast, keyboard) — **(assumed)**

## Decisions log
- 2026-12-13 — No recommendation feed, ever — product exists to stop purposeless consumption; this rules out related-videos rails, autoplay chains, and infinite scroll by design, not by taste.
- 2026-12-13 — UI in English — decided in interview; user's choice over pt-BR.
- 2026-12-13 — Dark + light themes — user first chose dark only (mood: cinematic), then light too; justified with a real use case: bright light/sun makes dark screens unreadable. Dark stays the default.
- 2026-12-13 — 4 screens, not 3 — the API-key tutorial is its own screen, confirmed by the user.
- 2026-12-13 — References: Letterboxd, MUBI, Vimeo (take/avoid recorded above).
- 2026-12-13 — Red accent on black, not amber — user wants familiarity with YouTube; this **amends the Mood "never" rule**: YouTube's layout/density stays forbidden, its red is a deliberate borrow.
- 2026-12-13 — Icons: Lucide — user's choice, replaces the assumed "outline set".
- 2026-12-13 — Typeface: Inter — user confirmed.
- 2026-12-13 — Foundations approved and registered as pen.dev variables (dark + light themes); interaction rules approved (bordered/borderless/primary).
- 2026-12-13 — State lists for all 4 screens approved. Open questions settled: Home shows search + setup link only (link when key missing); Player = embed + title + channel + back; Search without query shows a prompt, no redirect.
- 2026-12-13 — Home layout: option A "Centered hero" picked from a 3-option explore round (vs top-bar, type-anywhere) — calmest, least YouTube-like structure; mobile variants follow the pick.
- 2026-12-13 — Setup re-entry: key icon in the Home header (option a). A light/dark toggle is also planned.
- 2026-12-13 — Split confirmed: theme toggle **global** (all screens), key icon **Home only**. Home keeps the inline no-key "Set up" link alongside the header icon. Setup step 3 gains a key-restriction line (HTTP referrer).
- 2026-12-13 — Search field hover uses the **focus color** for its border (not `border-hover`); the text caret is always the focus color. Amends the states matrix in the Search field guide.
- 2026-12-13 — Search gained 2 missing states (flagged in code review, copy approved by user): **no results** = search icon + "No videos found." (muted), **error** = circle-alert + "Something went wrong. Try again." (both in danger). Boards `iz6ng` / `yxUGR`; content area only — field/banner unchanged. No mobile duplicates (text-only diff, layout identical).
- 2026-12-13 — Search field shows the **normal** border in no-results/error states (results-like states), focus border only on initial empty load — matches the results board. Content states are gated on a stored key: missing key + query in URL shows banner + empty body, never "No videos found."

## Open questions
- Motion rules were never discussed in the interview — baseline "minimal, transitions only" is **(assumed)**.
