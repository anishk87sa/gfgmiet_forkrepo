# GeeksforGeeks Campus Body MIET

A black-and-green campus community website with event stories, team previews, free learning resources and a protected GFG practice hub.

## Stack and free-service boundary

Next.js 16.4.2, React 19.3.1, Node.js 24, Supabase Free and Vercel Hobby. Public information is available without an account. No paid subscriptions, SMTP service, SMS, advertising trackers or realtime connections are required.

The target is 3,000+ registered students, checked with a 5,000-profile local database fixture. This does not promise 3,000 simultaneous sessions or unlimited free traffic. See [measured capacity](docs/verification/capacity.md) and [quota model](docs/architecture/2026-10-22-free-tier-capacity.md).

## Current integration status

- Dedicated Supabase database, RLS, reviewed account linking and ranking functions are installed.
- The before-user-created hook rejects non-MIET addresses. A private administrator exception is held in server configuration and a non-exposed database allowlist, never in public UI.
- College Google OAuth is intentionally gated by `AUTH_READY=false` until the required campus support address is eligible in Google, OAuth configuration is completed and a real login is verified. The public support address is `gfg@miet.ac.in`.
- Public GFG profile/statistics endpoints were verified without passwords or session cookies. Profile control and matching private GFG email require organizer review; a public username alone is not proof.
- Team portraits and names are explicit preview slots awaiting approved content. No student scores, names, event photos or future event details are fabricated.

## Local development

Use Node.js 24. Copy `.env.example` to `.env.local` and populate values through your authenticated service consoles. Never commit `.env.local` or put the server secret/admin email in `NEXT_PUBLIC_` variables.

```sh
npm ci
npm run dev
```

The local site is at `http://localhost:3100`.

```sh
npm test
npm run test:e2e
npm run typecheck
npm run lint
npm run test:capacity
npm run build
```

SQL/RLS integration tests use local PGlite PostgreSQL because the available Docker daemon was not running. They do not replace hosted OAuth testing. Browser fixtures use `.next-e2e` rather than the normal preview build cache. `BASE_URL` selects an already-running local or hosted server for browser tests. Live GFG smoke checks are opt-in with `GFG_LIVE_SMOKE=1`.

## Operations

Supabase migrations are versioned under `supabase/migrations`. Create future filenames with the Supabase CLI; inspect current schema and run tests/advisors before applying them. Server-only functions accept mutations through authenticated application routes with origin checks. The public leaderboard exposes no emails, auth IDs or review records.

The daily GFG job runs at 03:15 UTC, uses a secret, attempts at most 100 stale profiles with concurrency two, and stops within a 40-second work window. Each public upstream request has an 8-second timeout. Member refreshes are limited to one per 30 minutes and preserve last-good statistics after failure. A 500 MB free database budget is monitored; background work stops at 80% of that allowance.

Keep Supabase and Vercel on Free/Hobby. Free Supabase projects may pause after inactivity; public pages do not require the membership database. Keep encrypted database exports outside Git. Buying a domain or upgrading a plan is not authorized by the current project scope.

## Content

The completed Geeks2Code 2026 event uses the supplied event document as evidence. The original DOCX, private design references, redemption codes and private correspondence are not included in the published source/assets. Event facts are preserved in [the content source](docs/content/geeks2code-2026.md).

Edit team slots in `src/content/team.ts`, events in `src/content/events.ts`, and curated resources in `src/content/resources.ts`. Contact and privacy copy should remain consistent with the campus body's approved support address.
