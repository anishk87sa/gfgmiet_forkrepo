# Implementation status

## Implemented and checked locally

Public community pages, Geeks2Code archive, two independent team preview rows, resources/search/bookmarks, responsive navigation, reduced-motion mode and no-JavaScript essential homepage content. Protected member/admin routes, server-led Google PKCE callback, exact-domain admission, the private admin exception, current membership checks, origin checks, reviewed GFG linking, persistent refresh leases, compact problem storage and ranked public projections are implemented.

SQL/RLS tests run against real local PostgreSQL semantics through PGlite. The hosted Supabase migration and hook configuration are installed; direct hosted Auth signup returned `403` for a non-MIET address before disabling unused email signup. All public database tables have RLS; reviews and leases deliberately have no client policies because access is server-only. Supabase security advisors reported only those two informational default-deny notices.

Public GFG endpoints returned a real public profile and its solved list. No real student was enrolled, impersonated, ranked or assigned fabricated progress during development. The 5,000-profile storage/concurrency fixture runs locally only.

## Requirements still needing real account verification

Google's mandatory consent-screen support selector currently offers only the developer's signed-in personal address. The user requires public support `gfg@miet.ac.in` and a hidden private admin identity. The personal address was not used as public OAuth support. `AUTH_READY=false` keeps signup unavailable until an eligible campus support address, Google client configuration and real college/admin sign-in are verified. No credential is requested through chat.

GFG profile control and matching private email are independent from college Google sign-in. The organizer review interface records both checks and a method, but a real student's reviewed linking → sync → leaderboard → opt-out hosted journey has not yet been demonstrated. Do not describe the whole student hub as production-verified until that passes.

## Deliberate implementation rulings

- The premium workspace refresh uses `codex/premium-dashboard`, as explicitly requested, before merging its history into `main`.
- Local PGlite SQL/RLS checks replace unavailable local Docker/pgTAP; this verifies PostgreSQL policies and functions but not the entire Supabase gateway/Auth stack.
- Solved-problem pages use bounded numeric offsets inside one member's maximum 20,000-ID set. Public rankings use deterministic keyset cursors and globally computed competition ranks.
- Public leaderboard backend reads are cached for 60 seconds; mutation handlers expire the tag immediately for opt-out/deletion. Final HTML/API responses are not shared-cached, preventing an external CDN from retaining personal visibility changes.
- Administrator admission is an explicit user-requested exception to MIET-only student admission; the allowlist is private and roles are not derived from user metadata.
- Core package versions were verified against npm. ESLint 9.39.5 is used because the current Next ESLint plugins declare compatibility through ESLint 9; production dependency audit reported zero known vulnerabilities.
- Formatter-only changes improve reviewability and do not alter the approved visual direction.
