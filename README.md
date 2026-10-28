# GeeksforGeeks Campus Body MIET

A green-and-dark campus community website with an animated, responsive workspace, event stories, team previews, free courses, four roadmaps and private learning progress. Live: https://gfgmiet.vercel.app .

## Stack and free-service boundary

Next.js 16.4.2, React 19.3.1, Node.js 24, Supabase Free and Vercel Hobby. Public information is available without an account. No paid subscriptions, SMTP service, SMS, advertising trackers or realtime connections are required.

The target is 3,000+ registered students, checked with a 5,000-profile local database fixture including solved problems, history, learning and bounded review queues. This does not promise 3,000 simultaneous sessions or unlimited free traffic. See [current measured capacity](docs/verification/video-redesign-capacity.md), the [release record](docs/verification/video-redesign-release.md) and the earlier [quota model](docs/architecture/2026-10-22-free-tier-capacity.md). This Hobby release is ad-free; monetization is deferred.

## Current integration status

- Dedicated Supabase database, RLS, reviewed account linking and ranking functions are installed.
- The before-user-created hook rejects non-MIET addresses. A private administrator exception is held in server configuration and a non-exposed database allowlist, never in public UI.
- College Google OAuth is configured and production uses `AUTH_READY=true` after real admission checks. New checkouts keep the safe `false` default until their provider/callback configuration is verified. Public support is `gfg.campus.body.miet@gmail.com`; it is separate from the private administrator.
- GFG updates use complete student-submitted snapshots reviewed by an organizer. Independent profile-control and matching-college-email checks remain mandatory. Accepted totals/problems show **Verified import** provenance and review time; public usernames or unchecked browser totals are not proof.
- `GFG_SYNC_ENABLED=false`: automatic provider requests remain disabled pending authorized GFG access. No passwords, session cookies or private account exports are collected. Public ranking compares participating opt-in students by GFG coding score or solved count, with equal primary metrics sharing ranks.
- Courses link to original providers. The four roadmaps have 40 self-reported milestones in total; private progress/bookmarks never alter GFG scores or public ranks. Interface sounds are optional and off by default.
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

SQL/RLS integration tests use local PGlite PostgreSQL; they do not replace hosted OAuth testing. Browser fixtures use `.next-e2e` rather than the normal preview build cache and return 404 in production. `BASE_URL` selects an already-running local or hosted server. Live provider smoke checks require separate authorization and are not run merely to make the suite green. The bounded hosted ranking smoke is explicitly opt-in; ordinary tests seed no hosted users. Actual local/hosted/owner-run verification boundaries are in [acceptance](docs/verification/video-redesign-acceptance.md).

## Operations

Supabase migrations are versioned under `supabase/migrations`. Create future filenames with the Supabase CLI; inspect current schema and run tests/advisors before applying them. Server-only functions accept mutations through authenticated application routes with origin checks. The public leaderboard exposes no emails, auth IDs or review records.

The secret-protected daily job runs at 03:15 UTC. With the automatic adapter disabled, it performs maintenance without provider requests. If authorized fetching is enabled later, its bounded work attempts at most 100 stale profiles with concurrency 2 and a 40-second window; upstream requests have 8-second timeouts, member cooldown is 30 minutes, and failures preserve the last accepted snapshot. Review queues are private, bounded and expire automatically. A 500 MB free database budget is monitored; background work stops at 80% of that allowance.

Keep Supabase and Vercel on Free/Hobby. Free Supabase projects may pause after inactivity; public pages do not require the membership database. Keep encrypted database exports outside Git. Buying a domain or upgrading a plan is not authorized by the current project scope.

## Content

The completed Geeks2Code 2026 event uses the supplied event document as evidence. The original DOCX, private design references, redemption codes and private correspondence are not included in the published source/assets. Event facts are preserved in [the content source](docs/content/geeks2code-2026.md).

Edit team slots in `src/content/team.ts`, events in `src/content/events.ts`, the learning catalog in `src/content/learning.ts` and roadmaps in `src/content/roadmaps.ts`. Preserve stable learning IDs so saved progress keeps its meaning; the older resource slugs retain compatibility mappings. Contact/privacy copy must use the approved public support address and never the private admin email.
