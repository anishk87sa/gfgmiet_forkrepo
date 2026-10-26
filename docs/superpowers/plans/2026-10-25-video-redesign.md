# GFG MIET Video Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Use subagent-driven-development only if the user chooses that execution method. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the approved video-inspired GFG campus site with working college authentication, verified GFG progress/ranking, and a structured free learning experience.

**Architecture:** Incrementally rebuild the existing Next.js App Router experience while preserving its Supabase authorization and compact statistics model. Static learning/event content stays in Git; private member progress and verified snapshots stay in Supabase. Separate public discovery from the member workspace and isolate provider dependencies behind explicit readiness checks.

**Tech Stack:** Existing pinned Node 24.x, Next 16.4.2, React 19.3.1, TypeScript 5.9, Supabase JS/SSR, Motion 14.6.0, Recharts 3.10.1, Lucide, locally hosted Geist/Jakarta, Vitest/PGlite and Playwright. Recheck package compatibility/security before execution; do not perform unrelated major upgrades.

**Spec:** `docs/superpowers/specs/2026-10-25-video-redesign-design.md`. Read it and `docs/research/2026-10-25-redesign-evidence.md` before starting. This is a reviewed proposal, not product implementation. User design review is the first execution gate.

## Global constraints

- Free Supabase and eligible Vercel Hobby use only; no billing activation, paid API, paid SMTP, AI service or new hosted database.
- Students must have verified Google identities with the exact `miet.ac.in` email domain. Preserve the private server-controlled admin exception.
- Public support: `gfg@miet.ac.in`; never expose the private admin email.
- Preserve separate GFG ownership and matching-email checks; typed handles are not proof.
- Public visibility is opt-in; no private history or identity in public projections.
- Reference videos/frames/audio stay local and outside Git/deployments. No copied soundtrack/watermark or fake student data.
- Keep the 30-minute cooldown, 30 saved aggregate days, 20,000 solved-ID cap, 50-row public pages, one bounded daily cron and budget thresholds in the spec.
- No implementation-stage claim of “login fixed”, “GFG integrated” or “fully launched” without the corresponding real hosted acceptance evidence.
- Existing URLs/content remain valid. Preserve event facts and unknown team placeholders honestly.

## Review focus

1. **A successful Google callback without a valid active member:** reject outside-domain/unverified identities and inactive membership; verify private admin path without broadening signup. Tests: Task 2.
2. **Two tabs, relinks and a slow upstream reply:** a response/failure/correction from an old link or snapshot must not change the new one. Tests: Tasks 3–4.
3. **Ties, cursors and privacy changes between requests:** global primary-metric rank stays correct; opted-out/deleted/admin rows disappear, including comparison caches. Tests: Tasks 5 and 12.
4. **Shared devices and user-editable content IDs:** local imports require consent, database writes derive owner from session, retired IDs do not inflate progress. Tests: Tasks 9–11.
5. **Reduced motion, blocked audio/storage and stale provider data:** core controls remain usable and honest; no sound before opt-in, no invented progress or fake success. Tests: Tasks 8 and 13–14.

## Phases, dependencies and exit gates

| Phase | Tasks | Exit gate |
|---|---|---|
| 0 — Baseline and launch dependencies | 1 | Reproducible baseline; named operator/provider blockers |
| 1 — Membership and trusted practice | 2–5 | Auth contracts and data races tested; real account/provider gates tracked separately |
| 2 — Design system and public identity | 6–7 | Reference-led desktop/mobile home and shell reviewed |
| 3 — Member workspace | 8 | Real-data, empty, stale, pending and rejected states usable |
| 4 — Learning content and persistence | 9–11 | Four complete roadmaps, catalog, owner-safe cross-device progress |
| 5 — Public competition | 12 | Real public ranks/comparison and privacy invalidation verified |
| 6 — Motion and optional polish | 13 | Reduced-motion, audio and keyboard contract passed |
| 7 — Acceptance and release | 14–15 | Functional, visual, capacity and hosted gates all pass |

Tasks 6–7 and static content in 9 can proceed while a campus operator resolves Google setup. Fixture-backed UI can proceed while provider permission is pending. Dependent real-account acceptance cannot be replaced with mocks. Do not run product/database changes from this planning handoff without the user's next execution approval.

## File structure and ownership

**Keep:** existing `src/lib/auth`, `src/lib/gfg`, `src/lib/supabase`, public routes, `src/content/events.ts`, `team.ts`, SQL migration history and test infrastructure.

**Extend:** `src/lib/types.ts` for public rank DTO only; `src/lib/workspace-types.ts` for private workspace DTO; `src/lib/gfg/store.ts` for lease/version-aware synchronization; `src/lib/leaderboard.ts` for safe public reads; `src/components/dialog.tsx`/`motion.tsx` for common behavior.

**Create focused modules:**
- `src/lib/gfg/contracts.ts`: sync/readiness/link-version result types, safe status codes.
- `src/lib/gfg/corrections.ts`: server-only correction preparation/application; never exported to a client component.
- `src/styles/tokens.css`, `public.css`, `workspace.css`, `learning.css`: final cohesive style owners. `globals.css` retains reset/base/accessibility only; remove `premium.css` after all its consumers migrate.
- `src/components/ui/segmented-control.tsx`, `stat-card.tsx`, `empty-state.tsx`: small shared primitives; no generic design-system framework.
- `src/components/home/path-preview.tsx`: public truthful hero interaction.
- `src/content/learning.ts`, `roadmaps.ts`; `src/lib/learning/types.ts`, `progress.ts`, `store.ts`: static catalog, validation and private progress.
- `src/components/learning/*`, `src/components/leaderboard/compare-dialog.tsx`, `src/components/preferences/*`: scoped views and interaction helpers.
- `docs/verification/video-redesign-*.md`: launch gates, visual evidence, QA and capacity results.

File names below are intended paths; adjust a small component split only when it improves responsibility boundaries. Do not rename existing routes or rewrite unrelated services.

## Task 1 — Establish baseline and an honest launch ledger

**Files:** Read `AGENTS.md`, `package.json`, `next.config.ts`, `.vercelignore`, `docs/GOOGLE_SETUP.md`, the spec/evidence and existing migrations. Create `docs/verification/video-redesign-launch-gates.md`. No product edits.

**Interfaces:** Consumes current repo/services. Produces a gate table with `gate`, `owner`, `state: pending|passed|blocked`, `evidence`, `nextAction`, `checkedAt`. No secrets or private account identifiers in evidence.

- [ ] Confirm user approved this design/build; inspect clean status and remote `main`. Create `codex/video-redesign-build` (or reuse the matching active branch) from the current approved base; follow applicable worktree guidance. Do not run two writers in the same checkout.
- [ ] Read relevant bundled Next docs for layouts, server/client boundaries, cookies, proxy and cache invalidation. Record package versions and existing app behavior, not remembered APIs.
- [ ] Run `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, `npm audit --omit=dev`; run existing browser suite on isolated `.next-e2e` output. Record exact failures as issues; classify inherited failures rather than suppressing them.
- [ ] Record gates: Google campus-support eligibility; OAuth client/audience/redirect configuration; real MIET/private-admin/denied-user tests; GFG integration permission/access contract; matching-email verification operation; Vercel Hobby eligibility; current Supabase quotas. The current repo's signup-disabled state is expected until these pass.
- [ ] Confirm existing project identities (`gfgmiet`, Supabase `bzrgpcokupledlqlvkxn`, Google `nomadic-groove-512418-b7`, Vercel `prj_uvItVkP0QN7DTbSOPAmKMN21N2So`). Do not create replacements or manipulate unrelated projects.
- [ ] Commit only the baseline/gate ledger: `docs: record redesign baseline and launch dependencies`.

## Task 2 — Repair the complete login/return path

**Files:** Modify `src/lib/auth/domain.ts`, `member.ts`, `src/app/auth/sign-in/route.ts`, `callback/route.ts`, `/join/page.tsx`, `/sign-in/page.tsx`, `src/proxy.ts`, `src/lib/config.ts`, `docs/GOOGLE_SETUP.md`. Tests: `tests/unit/auth.test.ts`, `domain.test.ts`, `tests/e2e/auth.spec.ts`; add `tests/integration/auth-routes.test.ts` if route-contract testing needs separation.

**Interfaces:** Keep `safeReturnPath(value: string | null): string`; allowed values become exactly `/dashboard`, `/profile`, `/learning`, `/settings`, `/admin`. OAuth URLs preserve only a validated path. `getMember/requireMember/requireAdmin` remain server-authoritative.

- [ ] Write RED cases for destination round-trip, cancelled/expired/missing code, denied identities, missing backend config and active-membership revalidation. Required assertions:

```ts
expect(safeReturnPath('/profile')).toBe('/profile');
expect(safeReturnPath('/learning')).toBe('/learning');
expect(safeReturnPath('//attacker.example')).toBe('/dashboard');
expect(safeReturnPath('/admin?next=https://attacker.example')).toBe('/dashboard');
// Route test: /auth/sign-in?next=/profile supplies an exact local callback carrying next=/profile.
// Callback test: outside-domain identity is signed out and never creates an active member.
```

- [ ] Run `npm run test -- tests/unit/auth.test.ts tests/unit/domain.test.ts tests/integration/auth-routes.test.ts` (omit nonexistent split file until created); require the new meaningful cases to fail for their intended reason.
- [ ] Implement safe destination propagation, actionable setup/provider/verification messages, and private/no-store responses on auth/session-sensitive paths. Extend proxy coverage to `/learning` when that route is added. Preserve cookie security and admission hook/current membership checks.
- [ ] Resolve provider setup with the authorized campus operator using the exact procedure in the spec. If missing, record the precise action and continue independent tasks. Never substitute public admin email or set `AUTH_READY=true` merely to display a button. Controlled tests can use one explicitly configured hosted preview callback, with production still disabled; remove temporary callbacks afterward.
- [ ] Verify private admin Google account selection under `hd`. If the hint prevents it, remove the hint while keeping backend enforcement; never expose the admin allowlist to the client.
- [ ] Run targeted unit/route/browser tests. Real account acceptance requires consenting owner-controlled identities: MIET success/new profile, returning session, private admin allowed, unrelated domain denied, logout and direct `/admin` denial. Store redacted outcomes only.
- [ ] Commit: `fix: complete college login and safe workspace return flow`.

## Task 3 — Make GFG refresh observable, bounded and race-safe

**Files:** Modify `src/lib/gfg/source.ts`, `parse.ts`, `store.ts`, `src/app/api/gfg/refresh/route.ts`, `src/app/api/cron/gfg/route.ts`, `src/lib/workspace.ts`, `workspace-types.ts`; create `src/lib/gfg/contracts.ts`. Create migration with `supabase migration new gfg_refresh_versions` (use generated filename; never edit applied migrations). Tests: `tests/unit/gfg-source.test.ts`, new `tests/integration/gfg-refresh.test.ts`, existing `tests/integration/database.test.ts`.

**Interfaces:**

```ts
type LinkVersion = { username: string; requestedAt: string };
type SyncResult = {
  status: 'updated' | 'cooldown' | 'unavailable' | 'blocked';
  lastSyncedAt: string | null;
  nextAllowedAt: string | null;
  message: string;
};
// Preserve caller signal support; cron and member route consume the same contract.
refreshMember(member: Member): Promise<SyncResult>;
fetchGfgSnapshot(username: string, signal: AbortSignal): Promise<GfgSnapshot>;
```

`GFG_SYNC_ENABLED` is server-only. JSON POST to `/api/gfg/refresh` uses same-origin + authenticated member checks, returns the DTO with private/no-store: 200 updated, 429 cooldown with `Retry-After`, 503 unavailable/blocked, 401 unauthenticated, 403 unverified. Preserve ordinary form POST behavior using a safe `/dashboard` or `/profile` return field; `Accept: application/json` selects JSON explicitly.

- [ ] Add failing tests for 429/HTML/malformed/oversize upstream responses, incomplete and duplicate-count mismatch, negative/unsafe integers, concurrent refresh acquisition, and a late failure after relink. Assert no good snapshot is replaced and no new link status is poisoned. Assert disabled sync makes zero upstream calls.
- [ ] Run targeted Vitest tests and confirm RED. Use synthetic response fixtures, not repeated production calls.
- [ ] Implement response-body bounds before JSON parsing; reject both declared-length excess and actual streamed excess. Keep existing timeouts and canonical URL allowlists. No client-provided external fetch URL.
- [ ] Extend lease RPC to return an acquisition token/version and cooldown expiry; finish/fail operations condition on that token and link `username/requested_at`. Reuse existing atomic store validation and global lock initially; release only the owned lease. Update all callers, including cron, together so structured failure results count as failures.
- [ ] Include `lastSyncedAt/nextAllowedAt` and link version in the private workspace DTO. UI cooldown is based on server data, not a client clock that authorizes requests. Do not cache authenticated DTOs publicly.
- [ ] Run the contract and database tests. Only after the provider-access gate passes, perform one opt-in public live smoke and a real verified member sync from the hosted environment; compare score/count/list completeness with the actual public GFG view. A local endpoint pass alone is insufficient.
- [ ] Commit: `fix: make GFG sync bounded and version safe`.

## Task 4 — Add controlled recovery for legitimate score corrections

**Files:** Create `src/lib/gfg/corrections.ts`, `src/app/api/admin/gfg-correction/route.ts`, `src/components/workspace/correction-review.tsx`; modify `src/app/admin/page.tsx`, daily maintenance route and database tests. Generate migration `supabase migration new gfg_snapshot_corrections`.

**Interfaces:** Server-only `prepareCorrection(admin: Member, memberId: string): Promise<CorrectionPreview>` and `applyCorrection(admin: Member, candidateId: string, reason: string): Promise<void>`. Preview includes candidate ID, handle/link version, old/new score/solved, fetched/expiry timestamps; it excludes the full candidate payload and any private email.

Private candidate table: random ID, unique member ID, link version, baseline `fetched_at`/score/solved, server-fetched payload, expiry and preparer ID. No anon/authenticated grants; service-only functions recheck active organizer. Private audit table contains only actor/member IDs, old/new totals, reason and timestamp. Do not persist the corrected full list in the audit.

- [ ] Write RED tests: candidate expired, link changed, newer normal sync on the same link, candidate already used, non-admin, missing reason, arbitrary browser totals, and concurrent 21st global candidate. A valid correction applies atomically and recalculates ranking/history; ordinary sync still rejects decreases.
- [ ] Run `npm run test -- tests/integration/database.test.ts tests/integration/gfg-refresh.test.ts`; require intended failures.
- [ ] Implement prepare from an authorized fresh complete provider response; require reason 10–500 characters and explicit organizer confirmation. Candidate TTL 15 minutes, one/member, at most 20 globally under transaction lock. Enforce the solved bound and 8 MiB serialized payload cap; measure actual PostgreSQL size and reject preparation if the storage budget would be exceeded.
- [ ] Under the same write lock, compare current link **and saved snapshot baseline** to the candidate, apply once and consume candidate. Reject stale approval with “Data changed; fetch a new comparison”. No browser `allowDecrease` flag or arbitrary score mutation API.
- [ ] Expire candidates through existing daily maintenance even when growth is paused; keep correction audit 90 days, deleting older rows through the same bounded maintenance. Cascading member deletion removes candidates and related private audit entries.
- [ ] Verify transactional rollback and successful retry behavior with PGlite, then controlled staging/hosted organizer test using an explicitly authorized test account. Do not lower a real student's stats for demonstration.
- [ ] Commit: `feat: add reviewed GFG snapshot correction recovery`.

## Task 5 — Pin ranking and privacy semantics in SQL

**Files:** Generate migration `supabase migration new student_rank_semantics`; modify `src/lib/leaderboard.ts`, `src/lib/types.ts`, `src/lib/workspace.ts`, `src/app/api/leaderboard/route.ts`, `src/app/leaderboard/page.tsx` (update freshness DTO consumer now, visual rebuild in Task 12); tests `tests/integration/database.test.ts`, new `tests/unit/leaderboard.test.ts`.

**Interfaces:** Preserve `getLeaderboard(order: 'score'|'solved', cursor: string|null): Promise<Page<PublicLeaderboardRow>>`. Add `getPublicComparison(handles: string[]): Promise<PublicLeaderboardRow[]>` (max two canonical handles, explicit narrow projection). Extend page DTO with `oldestUpdatedAt/latestUpdatedAt` rather than implying freshest-row time describes all rows. Private `myRank` is looked up by current member on the server, not by exposing member IDs in public reads.

- [ ] RED SQL assertions: equal score/different solved share score rank; equal solved/different score share solved rank; output sort remains deterministic. Example score 100/100/90 produces `[1,1,3]`. Active public-visible private admin is excluded. Test >1,000 members and page boundaries.
- [ ] RED cache/API cases: malformed/mode-mismatched cursor, forged member ID, opt-out/deletion/relink between page and comparison requests, no public email/internal ID field. Cursor includes its ranking mode or must be rejected/reset when mode changes.
- [ ] Run targeted tests, implement globally computed primary-only competition rank and existing secondary sort/indexes. Add mode validation to cursors. Keep 51-row fetch/50-row render.
- [ ] Preserve immediate cache invalidation on trusted sync, correction, review, opt-out, relink and deletion. Comparison must use current visibility; do not reuse an unbounded client object as a public-profile cache.
- [ ] Pass tests and record explicit ranking examples in user-facing help. Commit: `fix: define fair student ranks and privacy-safe comparison reads`.

## Task 6 — Build one reference-led design system and responsive shell

**Files:** Create `src/styles/tokens.css`, `public.css`, `workspace.css`, `learning.css`, `src/components/ui/{segmented-control,stat-card,empty-state}.tsx`. Modify `src/app/layout.tsx`, `globals.css`, `premium.css`, `src/components/site-header.tsx`, `site-footer.tsx`, `site-frame.tsx`, `workspace/shell.tsx`, `dialog.tsx`. Tests: `tests/e2e/responsive.spec.ts`, new `tests/e2e/navigation.spec.ts`.

**Interfaces:** `SegmentedControl<T extends string>({value, options: {value:T,label:string}[], onChange, label})`; `StatCard({label, value: string|number|null, note, status?})`; shared dialog retains open/onClose/title contract. Final CSS ownership is documented in the spec; avoid additional libraries for basic controls.

- [ ] Add meaningful RED keyboard/mobile cases: More contains Settings/Sign out; active navigation identifiable; menu closes on selection/Escape; focus restores; 200% zoom retains primary controls; admin link absent for a student. Do not write tests that merely assert color hex literals.
- [ ] Run targeted Playwright tests. Build the specified dark green tokens, 24px cards, capsule header/dock and mobile layout. Keep fonts local; use semantic links/buttons, visible labels/tooltips, aria-current/pressed.
- [ ] Migrate existing public and workspace selectors into their owning sheets; remove the old `premium.css` import/file only when no consumer depends on it. Do not leave duplicate conflicting definitions. Keep `globals.css` base/reset/accessibility.
- [ ] Update `SiteFrame` for new private/nested routes without substring mistakes (e.g., `/learningish` must not inherit private shell behavior). Preserve public pages and private authorization checks independently.
- [ ] Capture 1440/768/390/360 layouts through the chosen browser and compare to V1 final dark frame and V2 catalog spacing. Verify contrast/focus/target sizes and no horizontal page overflow. Record results in `docs/verification/video-redesign-visual.md`.
- [ ] Commit: `feat: establish GFG dark capsule navigation and card system`.

## Task 7 — Replace the public hero and connect the community story

**Files:** Modify `src/components/hero.tsx`, `product-preview.tsx`, `src/app/page.tsx`, `team/page.tsx`, `src/components/team-row.tsx`, `event-card.tsx`; create `src/components/home/path-preview.tsx`. Existing `src/content/events.ts`/`team.ts` are factual sources, not a license to invent content. Tests: `tests/e2e/public.spec.ts`, `community.spec.ts`.

**Interfaces:** `PathPreview()` exposes Practice/Build/Community selection with static real destination cards. It does not fetch member data. Existing “preview workspace” interaction may become this richer preview; update tests for intended behavior rather than retaining duplicate tours.

- [ ] RED acceptance: exact new hero title, path selection changes content/link destination, join and roadmap CTA usable on mobile, no fake personal score/online count, essential hero/events/resources visible without JS, both team subsections reachable.
- [ ] Run targeted tests; implement hero copy/layout from spec. Link the four roadmap teasers to planned stable slugs; do not render broken links at a production release boundary (complete Task 11 before release).
- [ ] Add meaningful section transitions and source-backed event story. Correct resource/public page heading hierarchy where touched. Keep team sliders independently controllable and user placeholders honest.
- [ ] Capture desktop/mobile first screen and lower sections; ensure the main CTA is above the fold on 390×844. No public reference video embeds, giant empty dashboard, fake reviews or fabricated counts.
- [ ] Commit: `feat: introduce the MIET learning and community hero`.

## Task 8 — Make the dashboard/profile a complete practice workflow

**Files:** Modify `src/components/workspace/view.tsx`, `progress-chart.tsx`, `difficulty.tsx`, `src/lib/workspace.ts`, `workspace-types.ts`, `src/lib/progress.ts`, `src/app/dashboard/page.tsx`, `profile/page.tsx`, `settings/page.tsx`; add `connection-panel.tsx` and `solved-problems.tsx` if needed to split the large view. Tests: `tests/e2e/workspace.spec.ts`, `tests/unit/progress.test.ts`.

**Interfaces:** Workspace DTO gains `todayUtc`, `myRank`, `sync: SyncResult|null`, current link version and later `learningSummary`. `ProgressChart({history,todayUtc,unavailable})` no longer decides the date from each client render. Unavailable learning summary initially renders a neutral link until Task 11, not fake completion.

- [ ] RED cases: unlinked/pending/rejected/approved, zero data vs unavailable, cooldown, sync timeout retaining numbers, duplicate click, late success after navigation, profile search/pagination retains route. Fixed-day tests verify timezone midnight and missing dates; one snapshot yields no trend.
- [ ] Run unit/browser tests. Implement greeting/KPIs/chart/difficulty/continue-learning/solved list with the soft card proportions from the videos. Reuse actual data; count animation cannot announce intermediate false totals to assistive technology.
- [ ] Wire sync to Task 3's result contract, visible last-sync/cooldown, pending button and toast/live region. Keep progressive form fallback. Connection steps explain organizer review and matching email; no automatic verification claim.
- [ ] Add accessible chart value summary/table and confirm keyboard focus on meaningful controls. No heatmap/streak/90-day selector without underlying data.
- [ ] Extend development fixture states only behind production 404 guard; test no fixture data enters production. Verify stale timestamps visually and no chart overflow at 360px.
- [ ] Commit: `feat: complete the personal GFG practice workspace`.

## Task 9 — Define a truthful learning catalog and four roadmaps

**Files:** Create `src/lib/learning/types.ts`, `src/content/learning.ts`, `src/content/roadmaps.ts`, `src/lib/learning/progress.ts`; adapt existing `src/content/resources.ts` to a compatibility export or shared catalog. Add `tests/unit/learning-content.test.ts` and `learning-progress.test.ts`.

**Interfaces:**

```ts
type LearningItem = { id:string; title:string; provider:string;
  kind:'course'|'tutorial'|'practice'; track:'dsa'|'development';
  level:'beginner'|'intermediate'; prerequisites:string[]; summary:string;
  url:string; accessNote:string; reviewedAt:string; durationLabel?:string };
type Milestone = { id:string; title:string; goal:string;
  resourceIds:string[]; checklist:string[] };
type Roadmap = { slug:string; title:string; summary:string;
  prerequisites:string[]; milestones:Milestone[] };
summarizeRoadmap(roadmap: Roadmap, completedIds: readonly string[]):
  {completed:number; total:number; percent:number; nextMilestoneId:string|null};
```

- [ ] RED content tests: exactly the four spec slugs; 8–12 milestones each; unique stable milestone IDs; every linked item exists; URLs are HTTPS; reviewedAt valid; no blank checklist. Progress test with retired/duplicate IDs counts only current unique milestones and rounds percent consistently (nearest integer).
- [ ] Run tests; implement curated original summaries/checklists and verified provider links. Classify docs/practice honestly. Do not fill missing duration/rating/image fields with inventions. Keep release bounds ≤128 milestones and ≤100 bookmarkable entries.
- [ ] Recheck external destination/free access, prerequisites and optional certificate pricing in official sources; mark unverified links unpublished until reviewed. Preserve existing resource slugs/bookmarks through a stable mapping.
- [ ] Verify tests and a manual content read by someone able to follow each path. Commit: `feat: add curated courses and actionable learning roadmaps`.

## Task 10 — Persist private learning progress and bookmarks

**Files:** Generate migration `supabase migration new member_learning_state`; create `src/lib/learning/store.ts`, `src/app/api/learning/progress/route.ts`, `bookmarks/route.ts`, `import/route.ts`; add `tests/integration/learning-database.test.ts`, `learning-routes.test.ts`. Modify existing deletion tests to cover cascading new data.

**Interfaces:** Private `LearningState={completedIds:string[];bookmarkIds:string[]}`. Server-only `getLearningState(memberId:string): Promise<LearningState>`; POST progress `{milestoneId,completed:boolean}`, bookmarks `{resourceId,saved:boolean}`, import `{completedIds:string[],bookmarkIds:string[]}`. Owner is always session-derived. JSON returns current state/summary or a safe error; requests are private/no-store.

- [ ] RED tests: anonymous denied, cross-owner reads denied, forged owner ignored/rejected, unknown/oversized IDs rejected, oversized import rejected, idempotent duplicate completion, concurrent set/unset, member deletion cascade, and client cannot write scores/admin flags.
- [ ] Run tests; create the two exact tables from the spec, owner-only RLS SELECT, explicit grants and service-only mutation path after `getMember`/same-origin/body validation. Bound JSON body ≤16 KiB and arrays to the published 128/100 caps. Reject unknown IDs rather than silently storing arbitrary values.
- [ ] Use idempotent set/unset operations (upsert/delete), not “toggle” requests that invert twice on retry. Import validates and merges only explicitly requested IDs in a transaction; use a small service-only RPC if atomicity spans both tables. No permissive SECURITY DEFINER shortcut.
- [ ] Return server-confirmed state; UI can optimistically update only with rollback/error handling. User A's cached state must not be served to user B; all SSR/server fetches private.
- [ ] Apply migration to isolated test database first; verify SQL security advisors/current grants when applying hosted with approved execution scope. Do not reset a hosted database or seed fake members there.
- [ ] Commit: `feat: persist owner-scoped learning progress and bookmarks`.

## Task 11 — Ship catalog, roadmap and Continue learning pages

**Files:** Create `src/app/courses/page.tsx`, `roadmaps/page.tsx`, `roadmaps/[slug]/page.tsx`, `learning/page.tsx`, and `src/components/learning/{catalog,roadmap-progress,continue-learning,import-prompt}.tsx` and `src/lib/learning/local-state.ts` for bounded visitor state and old-key import. Modify `resources/page.tsx`, `bookmark.tsx`, `workspace/view.tsx`, `workspace.ts`, shell/proxy coverage as required. Tests: new `tests/e2e/learning.spec.ts` plus content/progress unit tests.

**Interfaces:** URL filters `track`, `kind`, `level`, `q`, with a bounded query string; public content consumes Task 9. Authenticated learning widgets consume Task 10. Unknown roadmap slug returns 404. `/resources?track=development&q=...` remains valid.

- [ ] RED journeys: guest filters/bookmarks and reload; member completes milestone then sees it on another session/device; uncheck persists; refused localStorage remains usable; shared-browser local import is opt-in; no GFG score/rank changes after completing a lesson.
- [ ] Implement catalog pill filters and spacious cards from V2; roadmap numbered milestones/progress from V1 board semantics; Continue learning shows first active unfinished milestone. Do not implement drag-and-drop dependency changes or external course playback.
- [ ] Keep public catalog/roadmaps static; load member state only in authenticated/private surfaces or bounded private requests. Guests can read every learning step and follow provider links without an account.
- [ ] Preserve existing local bookmark keys via explicit import/migration mapping; present “Saved in this browser” to guests and “Saved to your account” only after server acknowledgement. Do not merge another browser user's progress silently.
- [ ] Run `npm run test:e2e -- tests/e2e/learning.spec.ts` and targeted unit/SQL tests. Capture mobile milestone controls and error recovery. Commit: `feat: deliver courses roadmaps and continue learning`.

## Task 12 — Build a useful, honest leaderboard and comparison drawer

**Files:** Modify `src/app/leaderboard/page.tsx`, create `src/components/leaderboard/compare-dialog.tsx` and `src/app/api/leaderboard/compare/route.ts`; use Task 5's public read functions. Tests: `tests/e2e/leaderboard.spec.ts`, integration privacy tests.

**Interfaces:** GET `/api/leaderboard/compare?handles=a,b` accepts one or two canonical unique handles and returns only current public projection fields. Invalid/>2 handles →400; opted-out/absent handles omitted with a neutral unavailable explanation; no internal membership existence disclosure. Responses no-store; shared 60-second cache is allowed only when all privacy mutation paths invalidate it correctly.

- [ ] RED tests: both ranking modes/tie labels, paginated ranks remain global, select at most two, comparison visible keyboard/Escape, private/opted-out user cannot be added by URL, admin excluded, freshness text is per-row/accurate.
- [ ] Implement real top rows, table/card responsive layouts, accessible comparison and signed-in own-rank link. Do not auto-create a public profile route or expose individual solved lists/history. Empty state offers practice/learning while signup is unavailable.
- [ ] Verify opt-out after initial selection removes comparison data on reopening/refetch, and member deletion invalidates public results even when Auth account cleanup reports a retry condition.
- [ ] Run targeted browser/SQL/API checks; commit: `feat: add fair campus leaderboard comparisons`.

## Task 13 — Finish motion, quick navigation and opt-in sounds

**Files:** Modify `src/components/motion.tsx`, `dialog.tsx`, shared controls; create `src/lib/interface-sounds.ts`, `src/components/preferences/sound-toggle.tsx`, `src/components/quick-navigation.tsx`; wire shell/settings/explicit learning completion. Tests: `tests/e2e/motion-preferences.spec.ts` and small `tests/unit/interface-sounds.test.ts` only for nontrivial gating/rate limiting.

**Interfaces:** `playInterfaceSound(cue:'select'|'complete'): void`, `setInterfaceSoundsEnabled(enabled:boolean): void`, `getInterfaceSoundsEnabled(): boolean` (SSR-safe false default), preference key `gfgmiet:interface-sounds:v1` default false, activation from a user event only. Quick navigation uses static known routes/catalog labels and a dialog; no external search API or personal search logs.

- [ ] Write RED tests: no audio context before opt-in; no cue on hover/load/scroll; muted/hidden/reduced-motion paths keep actions usable; unsupported AudioContext/storage failure does not throw; dialog Escape/focus restore and keyboard shortcuts avoid active text fields.
- [ ] Implement spec timings and ≤0.08 gain/≥120ms cue interval. Audition the original local clips for feel if possible, but create original cues; no copied soundtrack. Treat sound as optional, locally persisted, and independent of ranking/data truth.
- [ ] Use reduced-motion immediate states; avoid route exit animations that keep two h1s visible. Native dialog remains responsible for focus. No universal “every click makes noise” listener.
- [ ] Verify 200% zoom, touch and keyboard, no audio after switching off, no animation-triggered requests. Run targeted tests. Commit: `feat: polish accessible motion and optional interface sounds`.

## Task 14 — Prove security, visual fidelity and free capacity

**Files:** Extend `scripts/capacity-check.ts`, relevant existing tests; create `docs/verification/video-redesign-acceptance.md`, `video-redesign-capacity.md`, complete `video-redesign-visual.md` and launch gates. Review scope is the whole feature branch against approved base.

**Interfaces:** Acceptance matrix records test ID, environment, expected outcome, actual evidence, passed/blocked and blocker owner. No fabricated green checks.

- [ ] Run lint/typecheck/unit+SQL/build and the full browser suite; production fixture paths return 404. Run live GFG check only within the provider-access gate. Retest any failures after root-cause fixes.
- [ ] Test two real consenting accounts across browser sessions when available: member isolation, private admin restriction, linked profile ownership/email, sync, rank publication, opt-out, relink and deletion. Use designated disposable accounts for destructive cleanup, with appropriate confirmation. Never simulate a real identity to remove this gate.
- [ ] Locally measure 5,000 users, 1,000 solved IDs each, 40 completed milestones and 20 bookmarks each, 20 bounded correction candidates; include all indexes/row overhead. Require documented storage target <300MB or investigate/change design before launch. Current code's historical ~41.78MiB experiment alone does not cover new tables.
- [ ] Run 100 queued local readers for 60s and mixed sync/write contention with no correctness failures; measure lock wait and p95, target public local SQL p95<1s. Label PGlite evidence local; perform bounded hosted smoke, not production load testing. Do not claim concurrent-user guarantees.
- [ ] Measure compressed route JS/font payloads and three mobile Lighthouse runs per home/dashboard. Record actual budgets and route/auth state. Check references and implementation side-by-side at comparable content regions; record each P0/P1/P2 fix with new captures. Screenshots of an inaccessible member page are not substitutes for a real session.
- [ ] Verify mobile/desktop, 200% zoom, axe serious/critical=0, keyboard, reduced motion, disabled JS essentials, blocked audio/storage, image failures and backend pause. Ensure the public site remains useful while member services are unavailable.
- [ ] Request an independent whole-branch code review using the applicable skill; fix Important/Critical findings and rerun affected tests. Confirm no secrets/private references or paid dependencies in the diff.
- [ ] Commit: `test: verify redesigned student journeys privacy and free budgets`.

## Task 15 — Merge and release with evidence and rollback

**Files:** Final verification reports and any required existing deployment config only. Preserve root-anchored `.vercelignore` rules; `/supabase/` must not exclude `src/lib/supabase/`.

**Interfaces:** Release record includes tested commit, deployed commit, Vercel deployment ID/URL, remote-main SHA, required service readiness, migration versions and rollback point.

- [ ] Re-read all launch gates. If auth, provider permission, real identity verification or hosting eligibility is blocked, stop the full launch claim and explain the specific action. Keep independent completed code reviewable; do not silently treat a partial preview as the requested complete platform.
- [ ] Before merging, inspect whether Git pushes trigger production deployments. Apply required additive migrations before the merge, with dependent features disabled, and verify backward compatibility with the currently deployed app. Do not let an automatic main deployment race an unapplied migration.
- [ ] Apply additive reviewed migrations before enabling dependent UI. Back up existing data through an authorized secure process; no secrets/backups in Git. Never edit an already-applied migration or use a destructive reset. Document schema rollback limitations; disabling a feature is safer than deleting new populated tables.
- [ ] Verify clean diff, intended Git author attribution and private origin. Push the feature branch, merge into `main` preserving history per the user's request, run appropriate tests on the merged tree and push main. No empty commits to inflate contribution counts. If a PR is created, attach it to the chat.
- [ ] Deploy exact tested application to existing gfgmiet Vercel project, with correct team/project, readiness flags and encrypted secrets. No new paid plan/project. Verify alias `https://gfgmiet.vercel.app`, runtime logs, auth URLs, headers, public/private/cache behavior and end-to-end member journey.
- [ ] Run hosted smoke/browser checks and record limitations. If critical acceptance fails, roll back the deployment to the recorded previous working release; retain compatible additive schema and disable affected feature flags. Do not leave a broken release while claiming success.
- [ ] Final response: live URL, screenshots, meaningful commits/merge, test evidence, real-account readiness and any remaining owner action. Include exact distinction between preview and full launch if relevant.

## Plan self-review and requirement coverage

| Requirement | Owning tasks |
|---|---|
| Both video references; GFG dark green; hero; cards; responsive shell | 6–8, 13–14 |
| Login errors and honest availability | 1–2, 14–15 |
| Connect verified same-email GFG, sync and recover errors | 3–4, 8, 14 |
| DSA score/solved ranking and comparison | 5, 12 |
| Courses/resources/four roadmaps/saved progress | 9–11 |
| Optional sound and purposeful motion | 13 |
| Free deployability and 3,000+ registration target | 1, 3–5, 10, 14–15 |
| Privacy/admin identity/opt-out/deletion | 2–5, 10, 12, 14 |
| GitHub contribution/commits and release | Every task's real deliverable ; 15 |

Builder-check question resolved: correction approval now compares the saved snapshot baseline as well as link version, preventing an older candidate from overwriting a newer same-link sync. Other design questions were judged sufficiently specified. New feature functions/types are named above; where an existing helper is preserved, its contract is intentionally reused. Product code has not been written as part of this plan.
