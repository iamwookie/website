@AGENTS.md

# Project Guidelines

## Conventions & Code Style

- Use `cn()` for class merging (lib/utils.ts) and Tailwind v4 `@theme`/`@layer` patterns (app/globals.css).
- SVG imports: component via `@public/.../icon.svg`, URL via `@public/.../icon.svg?url`.
- Prefer one-line statements when they improve readability; use blocks when the logic needs multiple statements or a single line would be hard to scan.
- Base UI requires `.root` wrapper in app/globals.css.

### Motion

- Motion imports: client uses `motion/react`, server uses `motion/react-client`; wrap Base UI primitives with `motion.create()` (see app/components/ui/Button.tsx).
- Load-in sequence is driven by phase variant labels (`thought` → `socials` → `hero` → `chrome`, or `direct` for first loads off `/`) propagated from app/components/Orchestrator.tsx; components declare variants via `variantsFor` (app/components/variants.ts) instead of their own `initial`/`animate` or delays.

### Redis

- Redis keys should follow the format: `web:<scope>:<name>` (examples in lib/limiter.ts, app/components/thoughts/Thought.tsx).
- Define Redis constants in caps and prefix with `R_` (examples in app/components/thoughts/Thought.tsx).

## Design (will be replaced with DESIGN.md in the future)

- Use hex values for colours where possible (examples in app/globals.css).
- Use Tailwind classes with the `@apply` in css files where possible (examples in app/globals.css).
- Add animation timing comments with total durations near the top of animated components that have load-in animations (examples in app/components/Spotify.tsx, app/components/Footer.tsx).

## Architecture

- Redis is used as the primary database due to flexibility (examples in app/components/Views.tsx, app/thoughts/actions.ts, app/components/thoughts/Thought.tsx).

### Spotify

- Spotify flow: lib/spotify.ts manages currently playing + token refresh logic; caching is not used; client widget polls with SWR in app/components/Spotify.tsx.
- Spotify refresh token lives in Redis (`web:spotify:refresh_token`) and expires 6 months after authorization; re-authorize and update it in Redis when it does.

## Security

- Required env vars are defined in env.d.ts.

## Build and Test

- `ANALYZE=true pnpm build` (bundle analysis)

## Review

- Read REVIEW.md before reviewing code or proposing cleanups.
