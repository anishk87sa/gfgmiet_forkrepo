# GFG MIET: video-led redesign specification

Date: 25 October 2026. Authoring role: GPT-6 Astra. Intended implementation role: GPT-6.1 Sol.

Status: complete design proposal for user review. The user requested a plan and delegated routine design choices; this document does not claim the new design has already been approved or built. It supersedes the 23 October **visual direction** when accepted, while preserving existing security/privacy constraints.

Read with [reference evidence and audit](../../research/2026-10-25-redesign-evidence.md), the [implementation plan](../plans/2026-10-25-video-redesign.md), and [Sol handoff](../../handoffs/2026-10-25-sol-build.md).

## Execution amendments — explicit user instructions on26 October2026

- Public support is now `gfg.campus.body.miet@gmail.com`, replacing all earlier `gfg@miet.ac.in` requirements in this document. The private admin identity stays separate. Use the existing Google project after signing the support Gmail into the connected browser; do not expose the personal owner address.
- The user has no confirmed GFG automated-integration authorization and asked for an alternative. Add an owner-submitted complete profile snapshot import: validate score/count/problem data, hold it in a bounded private review queue, and publish only after a current organizer verifies it against the student's GFG account. Label accepted data **Verified import** with its review timestamp, never Live sync. It does not replace the independent profile-control and same-email checks. Automatic adapter remains disabled pending authorized provider access.
- Import body cap3MiB UTF-8 JSON, maximum20,000 problems, one pending import/member, global pending queue20, TTL48h and storage-growth checks. Reject oversize/incomplete/duplicate data rather than truncating. Student payload may contain only username/score/solved/problems; no email/password/cookies or private account export. No arbitrary browser totals go directly into trusted ranking rows.
- Organizer approval is bound to immutable submission ID, link username/requested_at and the saved baseline revision (or first-snapshot absence). New syncs/relinks invalidate old submissions. Approval stores the exact reviewed candidate atomically, marks provenance, audits minimal totals/reason, and consumes it. These invariants apply to first import as well as reviewed decreases.

## 1. Product promise and priorities

GFG MIET should feel like a well-crafted student community with a useful learning workspace: discover a path, practice on GFG, connect a verified profile, understand progress, and compare fairly with participating students.

**P0:** trustworthy college login, secure profile linking, accurate synchronization, privacy-safe ranking, functional mobile navigation and honest service/error states.

**P1:** reference-led public hero and member shell, courses, four actionable roadmaps, saved learning progress, consistent motion and accessible interactions.

**P2:** optional sound, quick navigation/search and personal learning milestones. P2 polish cannot replace a missing P0 test. Sound is included as a small enhancement, not a separate media project.

Success means a real student can complete the hosted journey with no developer intervention after the documented organizer review. A populated mockup and passing mocked tests alone are not launch acceptance.

## 2. Approaches considered

| Approach | Tradeoff | Decision |
|---|---|---|
| Another CSS overlay on the current theme | Fast but perpetuates overlapping globals/premium rules and awkward hierarchy | Reject as the main approach |
| Incremental experience rebuild in existing Next.js app | Reuses working auth/data contracts; each route can be reviewed and tested independently | **Recommended planner choice** |
| Replace the app/framework/auth stack | Adds migration risk, new service decisions and no benefit to the OAuth eligibility problem | Reject |

Reuse the existing packages and backend. Build one coherent token/component system and migrate affected selectors into it; do not append a third override stylesheet. Keep old rules until their consumers migrate, then remove only obsolete rules. Use a feature branch and keep the existing site available until release gates pass.

## 3. Fixed constraints

- Free Supabase and eligible Vercel Hobby use only; no billing activation, paid API, paid SMTP, AI service or new hosted database.
- Target 3,000+ registered students; evaluate 5,000 synthetic members locally. Do not promise 3,000 simultaneous hosted users.
- Students must have verified Google identities with the exact `miet.ac.in` email domain. Preserve the private server-controlled admin exception.
- Public support: `gfg@miet.ac.in`. Never render the private admin email in public HTML, client bundles, public APIs, consent contact fields or screenshots.
- Student GFG profile must pass profile-control and matching-college-email verification independently. A typed handle is not ownership proof.
- Public leaderboard membership is opt-in. Never publish college emails, internal IDs, private solved lists or another student's private history.
- Do not fabricate accounts, scores, trends, online-member counts, testimonials, team names/photos, events, courses, badges or signup success.
- Source videos, screenshots and audio remain local private references. Create original interface assets/cues; retain existing approved campus branding.
- Preserve confirmed Geeks2Code event content and Core team/Volunteers sections. Their unknown people remain clearly labeled placeholders until supplied.

## 4. Visual system: dark GFG, softer geometry

The final dark sequence of V1 is the primary material reference. V2 supplies spacious card grouping, capsule navigation, catalog filters, warm hierarchy and a green-black dark view near 10.0s. Do not reproduce its pale retail storefront or V1's black/white palette literally.

### Proposed tokens

| Token | Value / role |
|---|---|
| Canvas | `#0B0F0D` |
| Surface / raised / hover | `#141B17` / `#1A241E` / `#202E25` |
| Fine border / strong boundary | `#2B3A30` / `#56705D` |
| GFG brand green | `#2F8D46`; logo/emphasis, not small text on dark |
| Primary action | `#4ADE80` with `#07140C` label |
| Accent text / muted green | `#86EFAC` / `#A4B8A9` |
| Main / secondary / muted text | `#F2F7F3` / `#B9C7BD` / `#93A69A` |
| Warning / error | `#F5C66A` / `#FF9A9A`, always with text/icon |
| Card / inner-card / control radius | 24px / 16px / 12px; pills 999px |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 96px |

These are planner-selected values requiring contrast checks in the actual design, not certified GFG brand tokens. Green is a purposeful accent; remove the current yellow-lime cast. Use restrained shadows and visible boundaries. No rainbow gradients, giant ambient glows, repetitive glass cards, stock finance art or full-screen particle field.

Retain locally hosted **Geist Variable** for body/UI and **Plus Jakarta Sans Variable** for headings; the issue is hierarchy/spacing, not the number of font families. Body 16px/1.6, secondary text at least 13px, micro-labels at least 11px. H1 64–72px desktop, 40–44px mobile, weight 600–700, tracking no tighter than -0.045em. UI labels 14px, numeric emphasis 32–40px with tabular numerals. Avoid all-caps paragraphs. Logos stay crisp; use the existing Lucide library for ordinary controls.

## 5. Information architecture

### Public

`/` Home; `/events` and existing event detail; `/team#core-team`, `/team#volunteers`; `/leaderboard`; `/courses`; `/roadmaps`; `/roadmaps/[slug]`; `/resources`; `/join`; `/sign-in`; `/privacy`.

Public header: brand, Community menu (About/Events/Our team with Core team and Volunteers), Learn menu (Courses/Roadmaps/Resources), Leaderboard, and Join/Sign in. Signed-in account destination must be discoverable without turning every static public page into a private database-rendered route. A “My workspace” link can always resolve server-side to login or dashboard.

### Private

`/dashboard` Overview; `/profile` personal GFG profile; `/learning` saved items and roadmap progress; `/settings` privacy/connection/preferences; `/admin` organizer verification queue. Existing public leaderboard remains public; returning to the workspace stays obvious.

Desktop member shell: floating top capsule at 16–24px inset, vertical dock approximately 64px wide with labels on hover **and focus**, main content beginning around 112px. At 768–1099px use compact header/rail and two-column panels. Below 768px use a 56–64px top bar and bottom navigation: Overview, Learn, Ranks, More; More provides Profile, Settings, Help, Sign out and organizer queue only for authorized admins. Four items minimum 44×44px, safe-area padding, no hover dependency. Do not create two competing navigation systems on a private page.

## 6. Public home: exact hero brief

**Headline:** “Your next breakthrough starts at MIET.”

**Supporting copy:** “Practice DSA, build real projects, and learn with the GeeksforGeeks Campus Body at MIET.”

**Eyebrow:** “GEEKSFORGEEKS CAMPUS BODY · MIET”

At desktop, use a 5/7 split within a maximum 1240px content width. Left: eyebrow, 2–3 line headline, short supporting copy, primary “Join with MIET email”, secondary “Explore learning paths”, and a quiet college-only/free-learning note. Right: a **live interactive path preview**, not a blank dashboard or a video embedded as the whole hero.

The preview has a capsule switch “Practice / Build / Community”, one dominant rounded card, and two smaller supporting cards. Each tab has actual static content:

- Practice: “Start with arrays” roadmap milestone, “Practice on GFG” external action, “Connect your profile” explanation. No invented student metric.
- Build: web-foundations roadmap milestone, a small original project brief (“Build a responsive campus event page”), and “Explore free courses”.
- Community: confirmed Geeks2Code recap with its documented participation figures and a link to the event story; invitation to view the team. Do not imply those figures are current registered website members.

A subtle stagger introduces the cards once. Hover raises a card by at most 4px; selection changes the meaningful content. The public preview is labeled “Explore your campus workspace”. Personalized numbers appear only in a real authenticated view; a separate development fixture remains production-inaccessible.

Mobile: headline and primary CTA precede the preview; 20px side margins; no horizontal carousel hiding the main CTA; preview cards stack. At 390×844 the headline and join action must be visible without scrolling. Do not shrink type just to preserve desktop line breaks.

Following sections, in order: three practical community benefits → four roadmap cards → featured confirmed event → leaderboard invitation with honest empty/available state → core/volunteer teaser linking to full running rows → free-learning catalog teaser → final join/support footer. Keep the homepage useful when auth or GFG is down. No database query for static learning/event sections.

## 7. Dashboard and profile behavior

Greeting and short “next action” row, then four KPI cards: GFG coding score, problems solved, campus rank (or opt-in prompt), and roadmap completion. Completion is self-reported learning activity and never affects GFG ranking. The selected metric card may use a green tint; other cards stay charcoal.

Main grid: saved progress chart approximately 2/3 width; difficulty distribution/connection panel approximately 1/3. Next row: continue-learning card, practice CTA, verified connection/sync feedback. Solved-problem list remains searchable/paginated. Profile adds identity, verified handle, link status and privacy controls; do not expose a public student profile route in this release.

Use the current 7/30-day history contract. `today` must be computed once server-side in UTC and passed to client charts to avoid clock-dependent hydration and differing date windows. Each chart point is a stored cumulative snapshot, not submissions on that day. Missing dates remain gaps, one snapshot shows no change, and delta describes first-to-last observed values in the selected window. No 90-day/12-month toggle while only 30 days are retained. Do not add streaks/heatmaps inferred from sync dates.

Every async action has idle, pending, success, cooldown, unavailable and actionable error states. A successful refresh reports the actual last-sync time; a blocked refresh must not animate fake new values. Announce stable results through an accessible live region. Keep real values in accessible text during visual count animation. No essential data disappears if motion or JS is disabled.

## 8. Login repair and launch gate

Existing `AUTH_READY=false` is a deliberate safeguard. Fix the provider configuration, not just this flag. Reconfirm the actual account state before changing anything.

1. Authorized campus operator makes `gfg@miet.ac.in` eligible as the signed-in Google account or an already managed organizational group for project `nomadic-groove-512418-b7`. Do not substitute the private owner address.
2. Complete branding, audience and minimal scopes (`openid email profile`), exact Google → Supabase callback and Supabase → site callback. The college external audience cannot remain limited to manually listed test users at launch. Confirm school policy permits the app.
3. Place credentials directly in provider settings through the authorized account flow; never put them in chat, repo, logs, browser screenshots or public environment variables. Any new credential entry/account permission step requiring the owner must be handed off specifically.
4. Add safe post-login destinations: `/dashboard`, `/profile`, `/learning`, `/settings`, `/admin`; `/join` and arbitrary external paths are not return destinations. Preserve the validated destination through login and PKCE callback. College identity and current active membership are checked server-side, not just in the account-picker hint.
5. Test an actual MIET identity, returning session, logout, rejected outside-domain identity, expired/cancelled callback, private allowlisted admin and denied non-admin access. The hosted-domain Google hint must not strand the approved private admin; if needed, omit that hint while retaining server/database admission checks.
6. Enable `AUTH_READY` for a controlled test only after config is verified. Launch requires the real hosted journey to pass. If campus setup is pending, ship no claim that login is fixed; continue independent design work and record the specific operator task.

Never silently switch to public email/password, fake OTP, anonymous membership or a permissive domain suffix to make tests green. Do not create a new Google/Supabase project to evade an existing setup problem.

## 9. GFG connection and sync contract

Connection state: unlinked → pending review → approved or rejected → relink resets verification. Preserve snapshot-bound review (`username` plus `requested_at`) and uniqueness of a claimed handle.

The student submits a canonical handle/profile URL, sees a public-profile preview if provider access is authorized, and confirms it is the account created with their college email. This assertion alone does not approve anything. The organizer verifies profile control and matching email in a consented live screen-share/in-person session, recording the method/outcome without passwords, cookies, codes, or retained settings screenshots. A public GFG profile does not prove its private email. Publish a clear verification help page/section; do not promise automatic instant approval or a response SLA that the campus team has not agreed to.

Automated token-in-bio ownership proof is a later optimization only after a spike establishes an editable public field and permitted read access. It does not replace the matching-email check. Manual review capacity is an operational launch dependency at thousands of students.

Keep `fetchGfgSnapshot(username, signal)` isolated in the existing adapter. Before student-scale use, obtain/confirm GFG authorization or a documented supported integration route. Published terms restrict unauthorized automation; neither campus branding nor user consent alone proves provider permission. If permission is unresolved, configure `GFG_SYNC_ENABLED=false` for deployment, show “GFG sync awaiting setup”, and retain public practice links. This is a limited preview, not fulfillment of the core sync launch gate. Do not add proxy rotation, CAPTCHA bypass, third-party scraping APIs or user-password collection.

When authorized: per-member refresh cooldown 30 minutes, persistent lease, two upstream requests in parallel with 8-second timeouts, overall caller deadline 15 seconds, no automatic refresh loop. Validate body sizes (profile 256 KiB, solved-list 8 MiB proposed caps), safe non-negative integers, supported difficulty keys, slug/title bounds, no duplicate problems and complete count agreement. Test the caps against a realistic 20,000-problem fixture before adopting; if the allowed contract differs, document and adjust the cap, never truncate silently.

Save a full accepted snapshot atomically. Preserve the last good data on timeout, rate limit, HTML/challenge response, schema drift or incomplete list. Error/lease cleanup must be conditional on the same link version/lease token so an old failure cannot mark a newly linked profile stale. Expose `nextAllowedAt` from the lease in a private response; a cooldown is informational, not an unexplained generic error. Use `GFG coding score` as the score label; do not invent a new weighted DSA formula.

Current code rejects decreased totals indefinitely. Add a deliberate organizer correction path: fetch a fresh complete candidate server-side after checking authorization, show old/new totals and handle/version to the organizer, require a reason and explicit confirmation, then apply once in a transaction bound to that fetched candidate and link version. Also bind the candidate to the saved snapshot revision (`fetched_at` plus old totals) shown during preparation: if a successful normal sync or another correction changed that revision, reject approval and require a fresh candidate. Serialize approval with normal writes under the existing lock; an older candidate must never overwrite a newer accepted snapshot. Do not accept arbitrary score fields from the browser. Keep one pending candidate per member, TTL 15 minutes, max 20,000 problems and the same size cap; it is private and excluded from rankings until accepted. Delete expired candidates during the existing daily maintenance. Audit only old/new totals, reason, actor and timestamp (no duplicate solved lists), retain these correction audit records for 90 days and remove them on member deletion. Normal sync still rejects unexplained decreases. If this is not implemented, the product must explicitly state correction needs a maintainer and cannot claim full self-service recovery.

## 10. Leaderboard and comparison

Two modes only: coding score and problems solved. Rank by the chosen primary metric using competition rank (100,100,90 → 1,1,3). Display ordering additionally uses the secondary metric descending then canonical username ascending; these secondary fields must not change the displayed shared rank. Label the policy in plain text. Keep 50-row keyset pages, globally computed ranks and explicit oldest/newest displayed sync dates; the newest row is not evidence that every row was refreshed then.

Eligible rows: active, verified MIET student, approved current GFG link, both verification checks true, valid saved snapshot, public visibility enabled, **not private admin**. Exclude private admins from student ranks even if public visibility was accidentally enabled. Opt-out/deletion/relink must invalidate the application cache immediately; avoid external CDN caching of public personal rows beyond invalidation control.

Top three presentation is generated from actual rows and shared-rank rules, never a fake podium. Include signed-in “Your rank” without exposing private identity to public visitors. A two-student comparison drawer uses only public projection fields; maximum two handles, no private history/problem-list fetch. Revalidate visibility when opening or refreshing comparison and remove rows that have opted out. Weekly improvement rankings, department/batch filters and friend graphs are deferred because the required data is absent.

## 11. Courses, resources and roadmaps

`/courses` is a curated catalog of external free learning, **not a hosted LMS**. Card fields: stable ID, title, provider, kind (`course`, `tutorial`, `practice`), track, level, prerequisites, short original summary, canonical HTTPS URL, free-access/certificate note, reviewed date and optional verified duration. No invented ratings, discounts, enrollments or certificates. Use provider text/authorized logos and original topic imagery if available; avoid copying thumbnails without permission.

Launch catalog starts with existing GFG tutorials/practice, CS50x, MDN, React Learn and Full Stack Open. Classify them honestly; documentation is not a course. The course filter must include the genuinely structured course entries. Add more only after verifying free access and source metadata. Filters/search share URL state; bookmarking gives visible feedback. `/resources` remains a working compatibility route for existing `track`/`q` links.

Four roadmaps, each with 8–12 milestones and a concrete deliverable:

1. `dsa-foundations`: language basics → complexity → arrays/strings → searching/sorting → hashing → linked lists → stacks/queues → trees → graph basics → recap/practice.
2. `dsa-interview`: foundation prerequisite → two pointers/sliding window → binary search patterns → recursion/backtracking → trees/BST → heaps → graphs → greedy → dynamic programming → mixed interview practice.
3. `web-foundations`: HTML semantics → CSS/layout → responsive design → accessibility → JS basics → DOM/events → async/fetch → Git → deploy a static project.
4. `react-projects`: JS prerequisite → components/props → state/events → forms → effects/data → routing → accessibility/testing → build a campus event app → deploy/retrospective.

Every milestone has a stable globally unique ID, goal, 1–3 verified learning links and a completion checklist. Completion is explicitly self-reported and never modifies GFG statistics. Readers can explore all steps without login. Visitors can keep local bookmarks/progress; members can save across devices. Offer an explicit one-time “Import this browser's saved learning” action after login; never silently copy one person's local progress into another account on a shared device.

Use typed Git content, capped at 128 milestones and 100 bookmarkable items for this release. Two small owner-scoped tables: `learning_progress(member_id, milestone_id, completed_at)` and `member_bookmarks(member_id, resource_id, created_at)`, each with composite primary key and cascading member deletion. Catalog keys are validated by server code against the current content registry; clients cannot invent IDs, owner IDs or totals. Only completed rows are stored; unchecking deletes that row. Authenticated reads are owner-only; writes go through authenticated same-origin server routes, like existing member mutations. No Realtime or hosted video storage.

`/learning` shows Continue learning, saved items, roadmap completion and an honest next unfinished milestone. Completion percentages are based on the current published roadmap's active IDs, excluding retired IDs. IDs must not be recycled for unrelated lessons. Keep course completion local/manual; do not claim external provider enrollment synchronization.

## 12. Motion, sound and accessibility contract

| Interaction | Target |
|---|---|
| Button press | 100–140ms, scale no smaller than 0.98; transform only |
| Card hover/focus | 160–200ms, raise ≤4px; keyboard equivalent |
| Capsule selection | 220–280ms shared indicator; no navigation delay |
| Section/card entrance | 360–480ms, 12px maximum travel, 40–60ms stagger capped at 280ms |
| Panel/route content | 180–240ms opacity/8px move; stable headings, no overlapping duplicate copy |
| Chart reveal | 500–700ms once per real dataset/range change; do not animate continuous refetches |
| Drawer | 220–280ms; native dialog focus, Escape/backdrop/close, scroll lock and restored trigger |

Use installed Motion and CSS; no GSAP/Three.js dependency just for these effects. All essential content exists without waiting for animation. Reduced-motion removes translate/scale/count-up/path drawing and leaves immediate readable content. Page visibility pauses loops; team rows have pause controls and stop on hover/focus. No scroll hijacking or pointer-following cursor.

Sound is off by default. A visible “Interface sounds” control in preferences toggles a local preference; no audio context starts before explicit user activation. Original quiet select cue 40–70ms and successful milestone cue 100–160ms, master gain ≤0.08 and ≥120ms between cues. No hover, scrolling, typing, load, error or background-sync sound. Resume only from a gesture, suspend when hidden/muted, catch unsupported/blocked audio without breaking actions. Sound never carries exclusive meaning. Prefer a tiny Web Audio implementation over a new sound library or copied music.

Focus must remain visible; ordinary targets ≥44×44px; AA contrast; no color-only status; one h1 per page. Charts provide a text summary and accessible table/values. Compare, mobile More, search and connection dialogs get focus/escape tests. At 200% zoom no action disappears. Skeletons never masquerade as real metrics. New async controls must disable duplicate submission but recover after failure.

## 13. Free-tier and performance design

Static/typed content for public learning, events and team. Authenticated data stays private/no-store. Public leaderboard uses existing 60-second server cache with mutation invalidation; fetch 51 rows to render 50 plus a cursor. Avoid Realtime, polling, mirrored media, background imports of every GFG account, and database writes for every click.

Retain one once-daily bounded cron: at most 100 candidates, concurrency 2, existing 40-second start deadline/60-second function limit, continuation cursor and persistent leases. It cannot refresh all 3,000 accounts daily. Primary freshness comes from member-requested refresh, and the UI must say when data was last fetched. Add maintenance for expiring correction candidates within the same job without starving it; allow this cleanup even when growth is paused.

Storage thresholds remain 350,000,000-byte warning and 400,000,000-byte pause for background growth; target total measured test database <300 MB including added tables/indexes and documented hosted overhead. Preserve 30 aggregate days and shared problem catalog. Benchmark 5,000 users with 40 completed milestones and 20 saved items each, plus existing 1,000 solved IDs/user dataset. Include corrections in stress sizing. Cap pending correction candidates globally to 20 and reject additional requests with a visible queue message to avoid burst storage growth; expected normal operation uses very few.

Before production release, confirm Vercel Hobby eligibility for this particular campus site and the actual free accounts/quotas. If it does not qualify, report the constraint; do not auto-upgrade or label an ineligible deployment “free production ready”. No additional free project slots assumed, and do not disturb StarAct/miet-love-point.

Performance budgets to measure: homepage initial compressed JS ≤300 KiB including framework/route imports; private workspace ≤450 KiB; combined Latin font payload ≤120 KiB; no video/3D runtime on the landing route; reserve image/chart space. Target Lighthouse mobile median of three runs ≥90 performance and ≥95 accessibility; lab LCP ≤2.5s, CLS ≤0.1. INP ≤200ms is a field target, not something to claim from a single Lighthouse run. Record hardware, throttling, route and actual results; investigate budget misses rather than hiding them.

## 14. Release gates and retained scope

Required: baseline test triage; component/design checks at 360/390/768/1280/1440; keyboard/reduced-motion/200% zoom; genuine auth and both-user data isolation; authorized live GFG snapshot; stale/relink/correction races; global ranks beyond 1,000; opt-out/deletion; learning persistence; free-budget measurements; source/asset/license checks; clean build/lint/types; independent review; production smoke and rollback record.

Real test accounts must be owner-approved; do not impersonate students or populate production with synthetic rankings. Local/mock tests and live acceptance are separate reports. `/preview/workspace` and any new fixture routes must return 404 in production. If login, GFG permission or required account checks remain blocked, publish only a clearly labeled limited preview with the core feature disabled; do not report the full student platform complete.

Extra features chosen for this release: Continue learning, two-person public comparison, optional sound, and a lightweight quick-navigation dialog backed by a static route/content index. Deferred: chat/social feed, AI tutor, paid course hosting, contests/problem judge, fake streaks, external enrollment sync, scraped event feeds, advanced 3D scenes and uncontrolled live notifications.

The builder may choose small component names/implementation details where not specified, refine spacing within the token scale, and replace inaccessible chart details. They may not silently change admission, privacy, provider authorization, ranking rules, data retention, paid-service boundaries or reference direction.
