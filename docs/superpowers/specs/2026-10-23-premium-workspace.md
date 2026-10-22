# Approved premium workspace refresh

User approval: the graphite/lime direction was approved in chat before implementation. This note records the approved scope when resuming the paused work.

## Scope
- Adapt the supplied compact dashboard reference to GFG practice, with Geist body text and Plus Jakarta Sans headings.
- Dense graphite surfaces, lime emphasis, responsive icon rail/mobile navigation, purposeful hover/reveal/chart motion, and useful user-triggered dialogs.
- Private profile for registered members: identity, real linked GFG metrics, difficulty mix, saved daily history, and searchable solved problems.
- Apply the same visual language to the public hero and existing community pages.
- Work on `codex/premium-dashboard`, verify, review, then merge and push to `main` and update the existing Vercel site.

## Acceptance and implementation sequence
1. Define snapshot-window behavior with RED/GREEN unit tests; preserve missing days and never invent earlier activity.
2. Add private dashboard/profile UI using existing authenticated owner-scoped Supabase reads; no new schema or service.
3. Add dialogs and motion with native modal focus behavior and reduced-motion support.
4. Extend public theme and interactive preview, then compare local rendered desktop/mobile screens to the supplied references.
5. Verify empty/pending/rejected states, profile search, organizer-only navigation, signed-out redirects, accessibility, production preview exclusion, and existing regressions.
6. Review, fix findings, commit feature branch, merge with history into `main`, verify attribution/remote parity, deploy and verify hosted public routes.

## Boundaries
- No new paid service or expanded database storage model. Existing Supabase Free/Vercel Hobby approach retained.
- Production charts use stored daily aggregates only. Missing days remain blank; fewer than two snapshots show an empty state.
- Development-only sample fixture is labeled and returns 404 under production NODE_ENV.
- Public support remains the campus address; the private administrator identity stays server-only.
- OAuth remains disabled pending eligible campus Google consent support setup. A real hosted student sign-in/link/sync journey is an outstanding requirement, not a verified result of this refresh.
