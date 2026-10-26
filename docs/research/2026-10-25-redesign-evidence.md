# Video redesign: evidence and current-state audit

Research date: 25 October 2026, Asia/Kolkata. Planning baseline: `8e2a897` on `main`. This is planning/research, not a second implementation or a certification that every existing route is defect-free.

## 1. Supplied video references

Private local sources; do not commit, upload, publish, or ship the videos, extracted frames, watermarks, brand names, or audio from them.

| ID | Source | Verified media properties |
|---|---|---|
| V1 | `C:/Users/divyo/Videos/WhatsApp Video 2026-10-25 at 23.22.17.mp4` | 1280×720, 30 fps, 230 frames, 7.667 seconds |
| V2 | `C:/Users/divyo/Videos/WhatsApp Video 2026-10-25 at 23.22.18.mp4` | 1280×720, 30 fps, 317 frames, 10.567 seconds |

Eight evenly sampled frames from each clip were decoded and visually inspected, followed by additional end/transition frames (including V2 at 10.0s). Local evidence lives in ignored `output/planning-2026-10-25/`. MP4 metadata contains audio/AAC markers in both files. The audio was **not auditioned**: exact timbre, loudness, and cue timing are not verified. The sound proposal is original, optional interaction feedback, not a claim to reproduce the soundtrack. Sol should audition the local clips before sound polish if a suitable playback tool is available.

### V1: Corbel Supply dashboard

| Time | Observed behavior | GFG adaptation |
|---|---|---|
| 0.00–0.96s | Floating capsule navigation; black vertical capsule dock; four rounded stat cards; number, bar and semicircle reveals | Rounded member shell, verified stats, measured on-entry motion |
| 1.92–3.83s | Active navigation background moves/stretches; analytics crossfade; metric cards with sparklines; chart tooltip and comparison line | Shared active-tab indicator; score/solved switch; truthful 7/30-day saved history |
| 4.79–5.75s | Transition into a board of task cards with progress and statuses | Sequential roadmap milestone cards; no drag-and-drop board required |
| 6.71s | Near-black theme, charcoal layered cards, fine borders, mint progress bars | Primary dark-theme material reference; replace neutral highlights with GFG green |

Frame examples: `video1-1-0.96s.jpg`, `video1-4-3.83s.jpg`, `video1-7-6.71s.jpg`.

### V2: Vessa inventory dashboard

| Time | Observed behavior | GFG adaptation |
|---|---|---|
| 0.00–1.32s | Large floating top bar, separate side capsules, greeting beside three spacious KPI cards, chart and radial panel | Member greeting, sync status, score/solved/rank cards and learning completion |
| 2.64–3.96s | Catalog cards, pill category filters, search, grid/list choice, rounded image regions | Learning catalog with course/tutorial/practice labels and clear provider identity |
| 5.28–6.60s | Report cards select a metric, charts draw in, hover tooltip, comparison toggle | A single meaningful score/solved chart; no invented historical comparison |
| 7.92–10.00s | Ranked location list with progress bars; theme control with circular transition; green-black dark view at 10.0s | Campus ranking rows and dark green surfaces; theme transition is optional |

Frame examples: `video2-1-1.32s.jpg`, `video2-3-3.96s.jpg`, `video2-5-6.60s.jpg`, `video2-7-9.25s.jpg`, `video2-10.0s.jpg`.

The videos provide dashboards, not a public hero, student onboarding, or mobile designs. Those are explicitly proposed designs in the specification. Clip transitions occasionally overlap old/new text; that is not a target behavior. Do not copy commercial inventory concepts, live-online counts, money, notifications, or example statistics into a campus product.

## 2. Current public flow: captured before judging

All captures are of the live site through the in-app browser on the research date. Files are local and ignored; the paths below are relative to `D:/Projects/gfgmiet`.

### Step 1 — Home: works, visual direction needs replacement

![Current hero](../../output/planning-2026-10-25/01-current-home.jpg)

The hero explains the community, but the olive/lime palette and flat rectangular preview differ from the new references. Its preview's empty metrics occupy the prime visual space and its miniature labels are hard to scan. Replace this with a useful, interactive three-path preview whose public content is complete without personal data. Existing event figures must remain sourced from the event document, not treated as current website member counts.

### Step 2 — Join: launch-blocked

![Current join](../../output/planning-2026-10-25/02-current-join.jpg)

The page visibly reports college Google setup in progress and offers no working signup CTA. `authReady()` checks `AUTH_READY`; the sign-in route rejects setup-disabled requests. This is an intentional configuration gate, not evidence of a broken password form. `docs/GOOGLE_SETUP.md` records the campus support-email eligibility blocker. Provider configuration was not changed during this planning task, and no real student was signed in.

### Step 3 — Leaderboard: public read works; member journey not verified

![Current leaderboard](../../output/planning-2026-10-25/03-current-leaderboard.jpg)

The two ranking modes and honest empty state render. No verified members are displayed. The complete signup → review → sync → published rank → opt-out flow remains a release test. Current SQL ranks by primary **and secondary** metrics; the new spec deliberately chooses shared ranks on the primary metric alone and deterministic display ordering separately. This is a product-rule clarification, not a claim that the current SQL fails its current tests.

### Step 4 — Resources: useful but shallow

![Current resources](../../output/planning-2026-10-25/04-current-resources.jpg)

Six curated links, two track filters, search and browser-local bookmarks exist. Structured roadmap pages, member completion, and a course catalog are absent. The resources page's main title is currently an `h2`; the redesign must supply a single page `h1`. Screenshots cannot prove keyboard behavior, contrast ratios or screen-reader quality; those need the implementation test matrix.

### Unavailable audit steps

Real member dashboard, real organizer queue, Google consent and reviewed GFG connection were not traversed as a real user. Existing development screenshots and source code are useful planning evidence, not proof of a hosted member session.

## 3. Current engineering evidence

- `npm run test`: **32 passed, 1 optional live test skipped**, freshly run during planning.
- `GFG_LIVE_SMOKE=1 npm run test -- tests/integration/gfg-live.test.ts`: **1 passed**, freshly run; read-only public `charlie03` profile; no database insertion.
- Supabase connector: existing `gfgmiet` project `bzrgpcokupledlqlvkxn`, `ACTIVE_HEALTHY`, ap-south-1, PostgreSQL 17.11.0.003. Health is not a load guarantee.
- Existing architecture already provides exact college-domain admission, private admin exception, RLS, reviewed linking, persistent refresh leases, compact solved-ID storage, 30 daily aggregates, and cached public projections. Keep those safeguards.
- The fetcher uses GFG-hosted public JSON endpoints, not GFG OAuth. No documented partner API, integration permission, private email field, historical submission timestamps, or official course enrollment feed was established by this research.
- Known code gaps to cover: lost post-login destination (`safeReturnPath` omits `/profile` and login does not propagate `next`); refresh always redirects to dashboard; link/review/sync states lack a cohesive onboarding flow; no supported organizer correction path for a legitimately decreased upstream total; current resource bookmarks do not sync between devices.
- Candidate failures to test, not yet proved bugs: response-body resource limits, a stale refresh failure racing a relink, private-admin Google account selection under the hosted-domain hint, two-account browser caching, 5,000-member global-lock contention.

## 4. External sources and constraints checked

| Source | Planning implication |
|---|---|
| [GFG main site](https://www.geeksforgeeks.org/) | GFG brand context, learning and practice navigation. Proposed hex tokens are design choices, not a claimed official brand specification. |
| [GFG terms](https://www.geeksforgeeks.org/legal/terms-of-use/) | Published restrictions include unauthorized automated systems/scripts. Confirm campus/partner authorization before student-scale automated synchronization. A successful HTTP response does not establish permission. |
| [Google consent branding](https://support.google.com/cloud/answer/15549049?hl=en) | Support address must be an eligible signed-in Google identity or a managed Google Group. Public support and private project/website administration are separate. |
| [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) | Use hosted Google provider, exact callback URLs and server-side PKCE/session handling. |
| [Supabase pricing](https://supabase.com/pricing) | Free currently includes 50,000 MAU, 500 MB database, 5 GB egress, 1 GB file storage, two active projects; inactivity can pause a project. Student count alone does not establish capacity. |
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | Free deployment is subject to non-commercial personal-use eligibility and usage limits. Confirm the campus project's eligibility; do not assume all institutional use qualifies. |
| [Vercel cron limits](https://vercel.com/docs/cron-jobs/usage-and-pricing) | Hobby schedules run at most daily per job and do not guarantee minute-level precision. Retain one bounded daily job; no rapid campus-wide polling. |
| [Supabase changelog](https://supabase.com/changelog) | Checked the markdown index. Relevant notices: [legacy TLS cipher retirement](https://supabase.com/changelog/cbc-tls-ciphers-deprecated) and [Postgres 17.11 changes](https://supabase.com/changelog/postgres-15-19-17-11-breaking-changes). Modern Node/browser clients are intended; recheck before build. No new extension-dependent design is required. |

Course sources checked: [CS50x](https://cs50.harvard.edu/x/), [Full Stack Open](https://fullstackopen.com/en/), [MDN learning](https://developer.mozilla.org/en-US/docs/Learn_web_development), [React Learn](https://react.dev/learn). The [freeCodeCamp catalog](https://www.freecodecamp.org/learn) resolved but its contents were not extractable through web research; inspect manually before adding specific courses. Link out to original material; distinguish free learning from optional paid certificates.

## 5. Evidence limits

No claim of a complete security audit, no production load test, no new login proof, and no claim that current free-tier limits remain unchanged forever. The prior 5,000-profile PGlite experiment in `docs/verification/capacity.md` is historical local evidence. New learning-state tables and hosted performance require fresh measurement during implementation.
