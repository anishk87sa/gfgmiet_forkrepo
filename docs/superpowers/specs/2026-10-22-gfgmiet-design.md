# GFG MIET website design and product specification

Date: 22 October 2026

Status: Product direction accepted by the user, with the free-only capacity revision below. Detailed implementation plan review precedes product implementation.

## Purpose and success criteria

Build the GeeksforGeeks Campus Body MIET website as a polished public community home and a trusted student practice hub. Visitors can learn about the community, explore past events, meet the team and find free learning resources without signing in. Verified MIET students can become members, link their own GFG profile, see their available practice history and participate in a public leaderboard.

The user explicitly requested a classic black and green theme, premium cards and smooth motion, separate Core Team and Volunteers carousels, a Geeks2Code archive based on the supplied document, MIET email restrictions, GFG statistics and solved problems, practice links, free DSA/development resources, desktop/Android compatibility, a private GitHub repository named `gfgmiet` with commits on `main`, and deployment to `gfgmiet.vercel.app` if available. A custom domain can be added later.

The project starts in an empty workspace. Use the Superpowers specification and TDD workflow and Ponytail's preference for small, native solutions. References are inspiration, not templates to copy. Do not publish the supplied screenshots or the source DOCX; publish only the event facts needed for the website.

## Budget and capacity decision

The user requires all initial services to remain free and at least 2,000–3,000+ students to be able to register. Choose **Supabase Free + Next.js on Vercel Hobby + college Google sign-in**. The user authorized pausing StarAct to release an existing free project slot. No paid plan, billing activation, trial that converts to paid, paid email service, paid add-on or domain purchase is authorized. Custom-domain purchase is outside the current free scope.

Design for 3,000 registered students, with a synthetic 5,000-member dataset for headroom verification. Registration count is not a promise of 3,000 simultaneous users or unlimited traffic. Initial load-test target is 100 concurrent simulated readers with public leaderboard caching; report measured results rather than guaranteed free-tier throughput.

## Remaining integration dependencies

1. **College Google sign-in is the zero-email-cost path.** Public DNS for `miet.ac.in` currently routes mail through Google. This supports the recommendation but does not prove every student's account can authorize this app. Verify a real MIET account and production OAuth audience/configuration before claiming registration is ready. Do not silently fall back to unverified email signup if the college blocks OAuth.
2. **GFG same-email verification is a separate requirement from MIET email verification.** No supported GFG method for verifying the private account email has been established in research. The proposed fallback is organizer-reviewed verification, with pending accounts excluded from the leaderboard. This is a proposed operational dependency, not an implemented or automated capability.
3. `gfgmiet.vercel.app` is a requested hostname, not a confirmed reservation. Confirm availability during project setup and report a collision rather than silently picking a different production address.

## Architecture options

| Option | Advantages | Limitations | Recommendation |
| --- | --- | --- | --- |
| Next.js on Vercel Hobby plus Supabase Free and Google OAuth | Free signup hook can reject other domains; relational ranking and atomic linking; avoids verification-email delivery cost | 500 MB database, shared compute and free usage limits; inactivity pausing; requires college OAuth acceptance | Selected after the user's budget revision |
| Firebase Spark | Free Auth and larger database storage allowance; workable membership checks | Provider-level domain blocking needs paid functions; verification email quotas and per-document read budget need management | Fallback only if Supabase or college OAuth proves unsuitable; discuss any security trade-off |

## Visual direction

Use an original, restrained campus-tech identity with the composition cues from the supplied references: strong type on black, green functional accents, deep charcoal cards, and tall team portraits. Avoid stock finance widgets, fabricated activity, excessive glow, large gradient backgrounds, heavy shaders, cursor effects, and distracting scroll behavior.

| Token | Proposed value | Use |
| --- | --- | --- |
| Canvas | `#090B0A` | Main background |
| Surface | `#131815` | Main cards |
| Raised surface | `#1C2420` | Hover and nested surfaces |
| Primary green | `#2FAD65` | Primary actions and brand accents |
| Bright green | `#58DF8C` | Focus, selected labels and small highlights |
| Primary text | `#F3F7F4` | Headings and content |
| Muted text | `#A9B8AE` | Secondary readable text |
| Border | `#2A352E` | Subtle structure |

Use dark text on bright green buttons; verify actual contrast combinations. Use a locally served sans-serif such as Manrope for headings/body and a restrained monospace for coding labels. Headings should be confident and readable rather than distressed. Cards use 18–24 px radii, thin borders, and generous internal space. Desktop content width is approximately 1200 px with fluid mobile gutters.

### Hero concept

Desktop: a roughly 55/45 composition. On the left, a compact campus-body identity, the heading **Your campus. Your coding community.**, a short explanation of learning, building and practicing together, and two actions: **Join with MIET email** and **Explore the community**. On the right, a designed coding workspace illustration using local SVG/CSS and small cards for Practice, Build, and Community. Illustrative code is labeled as an example; do not show invented member statistics, live activity, rankings, or testimonials.

Below the hero, show a factual Geeks2Code impact strip: **2,250 registrations**, **731 registered teams**, **online hackathon**. Label these as event metrics, not current website membership.

Mobile: content first, two stacked actions where necessary, then a simplified illustration. No overflowing decorative cards. The first viewport must communicate the community and primary action without needing animation.

### Motion

Use short 160–240 ms button/card interactions and gentle entrance movement of 12–20 px. Prefer transforms and opacity. Team rows may move slowly over approximately 35–45 seconds per cycle, with a visible pause/resume control, pause on pointer hover and keyboard focus, and touch scrolling. Hide duplicated carousel items from assistive technology and prevent duplicate tab stops. Under reduced motion, render a static, horizontally scrollable row and disable entrance movement and smooth scrolling. Content remains visible without animation or JavaScript.

## Navigation and routes

Main navigation: **Home**, **About**, **Events**, **Our Team** with **Core Team** and **Volunteers**, **Leaderboard**, **Resources**, and **Join / Dashboard**. Use keyboard-operable disclosure navigation on desktop and an accessible menu on mobile. Preserve navigation to public content when signed out.

| Route | Content and behavior |
| --- | --- |
| `/` | Hero, community introduction, practice/build/community cards, featured event, team preview, resource preview, membership CTA, footer |
| `/#about` | Community purpose and what students can do |
| `/events` | Past events; upcoming events only when real details exist |
| `/events/geeks2code-2026` | Full event story, factual metrics, timeline, results and historical partners |
| `/team#core-team` | Core Team heading and moving portrait-card row |
| `/team#volunteers` | Separate Volunteers heading and moving portrait-card row |
| `/leaderboard` | Public ranking of eligible members, sorting, pagination, refresh time and empty/error states |
| `/resources` | Searchable/filterable free DSA and development resources with working external links |
| `/join` and `/sign-in` | College Google registration/sign-in, verified-email admission and clear error states; password recovery remains with the Google account provider |
| `/dashboard` | Protected student statistics, linked GFG account, solved-problem list and practice actions |
| `/settings` | Display name, public visibility, account linking and membership deletion |
| `/admin` | Minimal protected verification queue; server-assigned administrators only |
| `/privacy` | What data is stored, what is public, and account removal |

No invented social/contact/registration links. Omit unavailable links or explain their status visibly. Do not introduce chat, paid courses, AI tutors, certificates, an online judge, or a full content management system in this release.

## Team presentation

Create separate content collections for Core Team and Volunteers, with six clearly labeled preview slots per row initially. A placeholder has an abstract silhouette and **Member details coming soon**, without fabricated names, roles, photographs or active LinkedIn links. Its visual height and bottom caption area follow the supplied organizer-card reference. Desktop shows several cards with partial next-card visibility; Android supports swipe scrolling. Real names, roles, photos and optional links can later replace content without rewriting components.

## Geeks2Code archive

Use `docs/content/geeks2code-2026.md` as the checked source for public copy. Present it as a completed September 2026 event. Registration is closed. The title, organizer, collaborator, participation, dates, team size and result names come from the supplied DOCX.

Do not invent event photographs, project descriptions, prize values or participant testimonials. Show XYZ, CodeCrafters and InterviewBuddy as historical supporters of this event, not automatically as current campus sponsors. Do not publish private correspondence, the sponsorship redemption code, or limited-time benefits as an active website offer. The team named **TBD** appears in the supplied results and is not a missing placeholder.

## MIET membership and authentication

Use Supabase Auth with college Google OAuth and only the `openid`, email and basic profile scopes. Keep email/password, magic links, phone login and anonymous sign-in disabled for the initial release. This avoids a required SMTP provider: Supabase's default email sender is not a production registration service. Users manage password recovery through their college Google account. Use the supported Supabase SSR/PKCE flow with secure cookie handling; verify the provider identity and email assurance from trusted server-validated data, never client-editable `user_metadata`.

Normalize whitespace and email casing, then require an actual parsed domain equal to `miet.ac.in`. Reject subdomains and lookalikes such as `miet.ac.in.attacker.com`, `notmiet.ac.in`, and addresses merely containing the suffix. A verified address establishes control of a MIET mailbox; it does not independently prove current enrollment or a student rather than staff role. Copy should say **MIET email verified**. Stricter enrollment verification needs a college roster or institute identity service.

Every protected server endpoint validates the Supabase session, verified email, exact domain, current membership and relevant authorization. PostgreSQL row-level security protects private data; code using the server secret must independently authorize requests because it bypasses RLS. Never authorize using client-editable `user_metadata`. Do not rely on client form validation or a Google hosted-domain picker hint. Require provider-verified Google identity; validate the signed hosted-domain claim where it is used as evidence rather than trusting a request parameter. Use secure session cookies, CSRF/origin checks on mutations, logout/revocation handling and persistent rate limiting for sensitive operations. Select the server-only auth approach consistently with current Supabase SSR documentation rather than mixing browser and server token models.

**Provider admission:** configure the free PostgreSQL Before User Created hook to reject any parsed email domain other than exactly `miet.ac.in` before inserting an Auth user. Restrict execution to the auth service role and fail closed on invalid/missing fields. Keep alternative signup providers disabled; deny email-change paths that could bypass the domain rule and recheck the domain on every private request. Test a direct Auth API signup, not just the form. Revoke hook execution from public roles. No Firebase billing-enabled blocking function is needed.

## GFG account linking and statistics

Keep three separate checks: MIET mailbox verified, GFG profile control verified, and matching GFG email verified. None implies another. Never request a student's GFG password, session cookie, OTP, or access to private credentials.

Proposed flow:

1. A verified member submits their GFG username/profile URL and consent to fetch public practice information.
2. The server validates a username and constructs a fixed GFG URL. It never fetches arbitrary user-supplied URLs.
3. Research and test the currently permitted upstream profile/statistics source. A community API is not an official supported GFG integration and must not be silently represented as one.
4. Use a temporary public profile challenge only if a suitable editable public field is confirmed to exist and can be checked reliably. Otherwise require organizer review of profile control. Username entry or a matching display name alone is insufficient.
5. Same-email confirmation requires a supported GFG integration or an organizer-reviewed check in the student's own account settings. Keep only the decision, reviewer, time and method; do not upload or store account screenshots in this release. A self-declaration is not verification. The organizer process needs an authorized human and is not something automation can truthfully replace.
6. Atomically reserve a verified GFG username for one member. Re-linking invalidates previous verification and removes the old public entry until approved.
7. Fetch available coding score, solved total, difficulty totals, and solved problem names/links. Paginate all available solved problems; do not substitute totals for the requested problem list. Never claim a complete history if the source does not expose it.

Persist validated snapshots with `fetchedAt` and source status. Keep the last valid snapshot on errors; do not overwrite statistics with zero. Show **Sync unavailable**, **Profile private**, or **Awaiting verification** honestly. Validate schema and nonnegative metrics; treat lower totals as a reviewable source change rather than silently asserting progress.

Recommended refresh: rate-limited member refresh no more than once per 30 minutes, with a shared PostgreSQL lease to prevent parallel refreshes. A once-daily Vercel cron can process a bounded batch of stale profiles and retain a cursor for the next invocation. Start with a maximum of 100 profiles per daily job, concurrency 2, per-request timeout 8 seconds and a total job deadline below the verified hosting limit. Stop earlier when that deadline is reached and resume through the saved cursor next day. Do not promise every registered student a daily refresh without measuring runtime and provider limits. No full-campus scrape on each page load.

The dashboard includes total solved, coding score, difficulty distribution, a paginated searchable solved list, last updated time, and **Practice on GFG** / **Open my GFG profile** cards. Progress deltas start only after stored snapshots exist. Do not manufacture historical graphs, streaks, badges or weekly progress.

**Release dependency:** automated matching-email verification and complete solved-history availability remain unproven. Implementing a pending/unavailable state makes the application resilient, but does not mean those original requirements are completed. Report them explicitly at release if still unresolved.

## Public leaderboard

Include only registered members with verified MIET email, reviewed GFG linking and same-email status, valid statistics, and public visibility enabled. Explain public display during onboarding. A member can hide their entry or delete membership. Never expose college emails, auth user IDs, private review records or private profile settings.

Default order: coding score descending, then solved count descending. Offer a separate **Problems solved** order with coding score as its secondary metric. Equal score and solved totals share a competition rank (1, 2, 2, 4); use canonical username only for stable ordering within ties. Never calculate a fabricated composite score. Fetch a cached public projection with cursor pagination; do not publish client-writable scores. Show the data timestamp and distinguish this website's participating members from the official GFG institute-wide leaderboard.

## Resources and modest additions

Provide DSA and Development filters, level/topic tags, search, and short original descriptions. Start with a small curated set of genuinely free material such as official documentation and open practice/tutorial collections; validate every URL and access condition before shipping. Do not label a paid course free because its introductory page is accessible.

Useful additions within scope: **Start here** learning paths, a prominent GFG problem-of-the-day/practice shortcut, local resource bookmarks, and event calendar download for confirmed dates. These should use simple links and local state where possible. No paid backend is needed for bookmarks. Do not invent future events to populate a calendar.

## Technical boundaries and data

Use Next.js App Router, React and TypeScript on Vercel. Prefer CSS for motion; use a small animation dependency only where a concrete interaction needs it. Review individual 21st.dev components for suitability, source license and accessibility before adapting them. Avoid importing a component collection wholesale. Pin current stable compatible versions during implementation planning.

Use Supabase Free PostgreSQL/Auth in `ap-south-1` for a dedicated `gfgmiet` project in the user's existing Free organization after StarAct finishes pausing. Verify the creation quote is exactly $0 and the organization remains Free. Version events, team slots and resources in typed project content. Keep approved images under `public/`; optimize size and provide alt text. Do not add paid storage transformations, paid email, realtime subscriptions, Firebase services or a second backend.

Use private `members`, `gfg_links`, `gfg_stats`, `problem_catalog`, `member_solved`, `verification_reviews`, and refresh/rate-limit lease tables. Store each GFG problem's title/link/difficulty once in the shared catalog. Store each student's latest deduplicated solved problem IDs as a compact integer array with an indexed owner key; paginate a bounded unnest/join for the dashboard. Never duplicate problem titles and URLs per student or retain every response body. Preserve the current solved set; it is not an optional history to discard. Retain at most 30 days of small daily metric snapshots, not full problem sets per day. Explicit bounds: at most 20,000 solved IDs per member and 50 results per page; reject oversize input visibly instead of silently truncating it.

Maintain public leaderboard rows with public display fields only, precomputed global competition ranks for both sort modes, and composite indexes for cursor pagination. Update verification, unique canonical username reservation and public eligibility transactionally. Rebuild the small ranked projection on trusted score changes and visibility changes, not on every visitor request. Cache pages for 60 seconds with invalidation on opt-out/deletion; do not retain a public entry beyond its visibility revocation. All fields have explicit size/type limits; clients cannot promote roles or alter scores. Apply RLS in exposed schemas, revoke unnecessary grants, use invoker views where views are exposed, and tightly restrict any privileged functions.

Use a server-only Supabase secret; only the publishable key may be public. Keep secrets out of tracked files, browser bundles, logs and screenshots. Sample environment files contain names only. Production and local test data must remain distinct. Cache only public projections; personal dashboards and sessions are private and never shared across users. Use Supabase API access or the supported pooled connection path; do not open one direct Postgres connection per browser/session.

## Free-tier capacity controls

Supabase currently includes 50,000 monthly active users, a 500 MB database and 5 GB egress on Free; these are not infinite compute or bandwidth allowances. Target less than 300 MB measured database usage with 5,000 synthetic profiles and realistic solved sets. Warn at 70% of the database allowance and stop background growth at 80%, retaining sign-in, stored scores and current solved sets. Measure existing auth/system/index overhead and return the real estimate in the capacity report. Do not guarantee that every possible 5,000-user solved-history distribution fits.

Make public community/event/resource pages static and serve assets from Vercel. Use 50-row leaderboard and problem-list pages, 60-second public caching, on-demand private dashboard loading, no realtime connections, and refresh leases. Target public leaderboard response payloads below 30 KB and synthetic mixed-reader p95 below 1 second locally under the documented test environment; local measurements are not a hosted SLA.

Keep Supabase and Vercel on their free plans without overage activation. Account for the existing Free organization's shared allowances. Free Supabase projects can pause after a week of inactivity; do not set up artificial keep-alive traffic. Preserve public static content when the database is paused and provide an actionable sign-in status. Export periodic encrypted local backups without checking private data into Git. Vercel Hobby must be suitable for the site's noncommercial use under current terms; report any actual eligibility conflict before deployment. A purchased domain is not included in the zero-cost promise.

See `docs/architecture/2026-10-22-free-tier-capacity.md` for the quota model and acceptance dataset.

## Error and empty states

Design every data card for loading, empty, error, stale, private profile and successful states. Initial leaderboards say **No verified members yet**, with a membership action. Unconfigured or paused Supabase displays a clear setup/service state, never simulated successful sign-in. Failed verification leaves the user in a pending state with a retry path. A quota or upstream failure must not take down the public event/community pages.

## Test strategy and acceptance criteria

Use RED → GREEN for the real contracts before implementation. Use small unit tests for domain parsing, admission, ranking, source parsing and cache decisions; local Supabase/pgTAP for RLS and membership protections; Playwright for public and authenticated browser journeys. Fixtures must be clearly test-only and isolated from production caches.

1. Signed-out visitors can browse all public routes without an account; navigation and essential content remain usable without JavaScript.
2. Desktop submenu and mobile menu work with keyboard, screen reader labels and escape/focus handling. Every primary action leads somewhere real.
3. Core Team and Volunteers are separate rows with clearly marked placeholders, pause controls, touch scrolling and reduced-motion behavior.
4. Event numbers, dates and all four result rows match the supplied DOCX; there is no open registration or invented event claim.
5. Valid verified `@miet.ac.in` users become members. Unverified mailboxes, lookalike domains, invalid tokens, cross-user access and self-assigned administrators are rejected at trust boundaries.
6. Test the Supabase Before User Created hook through direct Auth requests as well as Google callback admission. Non-MIET identities must not create Auth users; client metadata cannot promote roles or falsify verification.
7. GFG linking rejects duplicates, arbitrary URLs and unverified ownership. Same-email verification status remains distinct. Unsupported upstream access produces a truthful state.
8. Trusted snapshots drive score, difficulty totals and the paginated solved-problem list. Provider failures preserve the last good data. Concurrent refreshes are bounded.
9. Both leaderboard sort modes, tie ranks, pagination, privacy opt-out and deletion work. Clients cannot write scores; public responses contain no college emails or private review data.
10. Verify widths 360, 390, 768, 1280 and 1440 px, enlarged text, touch targets, Android Chromium behavior, no horizontal overflow, readable contrast and visible focus. Run automated accessibility checks and inspect screenshots of every major route/state.
11. Run lint, type checking, focused tests, production build and dependency review. Check security headers, browser console errors, public metadata, image loading and reduced motion. Repeat relevant checks after fixes.
12. Verify the real hosted flow using authorized MIET test accounts and a real linked GFG profile before claiming integration works. Where human verification is required, report that dependency explicitly; local success is not hosted proof.
13. Seed 5,000 synthetic members in an isolated local database, verify ranking beyond 1,000 entries, exact problem pagination beyond 1,000 items, 100 concurrent readers, database size, public payload sizes, refresh caps, stale-cache privacy revocation and service-paused states. Do not load-test production or claim 3,000 simultaneous sessions were proven.

## Delivery sequence

1. Incorporate the user's accepted product direction, free-only requirement and delegated backend selection; preserve the unresolved GFG verification dependency.
2. Produce the detailed Superpowers implementation plan, including failing tests, file boundaries and review checkpoints; select execution method.
3. Implement the public visual system, navigation, community content, team rows, event archive and resources.
4. Provision the dedicated $0 Supabase project after the user-authorized StarAct pause, configure Google OAuth and the signup hook, implement membership/sessions/RLS, and verify rejection paths.
5. Implement GFG linking, verification review, persistent snapshots, solved-problem pagination and public ranking; report any upstream blocker without substituting demo statistics.
6. Complete responsive, accessibility, security-boundary and production-build checks; inspect the actual rendered result.
7. Create the requested private GitHub repository under the confirmed account, push reviewed commits to `main`, confirm repository privacy/default branch and local/remote commit parity.
8. Create/link the Vercel project, configure secrets and auth domains, deploy, verify the requested alias, and test the hosted public and student journeys.

Deployment and GitHub publication are already requested by the user; no additional publication permission is needed once the design workflow and validation requirements are met. Do not buy a domain or activate billing. The supplied images and DOCX stay outside the repository.

## Access status checked on 22 October 2026

- GitHub connector resolves to `d1vyom`. Local `gh` CLI has no authenticated host; repository creation/push capabilities still need resolving before release.
- Vercel CLI is authenticated. The target project and hostname have not been created or reserved.
- Supabase connector access is working. The existing organization is on Free. The user explicitly selected pausing StarAct to free its project slot; the pause operation returned success. Verify `INACTIVE` before creating gfgmiet. Keep miet-love-point running.
- College mail MX resolves to `aspmx.l.google.com` and `alt1.aspmx.l.google.com`. Actual Google OAuth acceptance and production audience are still to be verified.
- No gfgmiet external project, GitHub repository, database schema or production deployment has been created during specification research.

## Supporting documents

- `docs/content/geeks2code-2026.md`: event facts transcribed from the supplied source.
- `docs/research/2026-10-22-integration-feasibility.md`: primary references and limits of current verification.
- `docs/architecture/2026-10-22-free-tier-capacity.md`: zero-cost design, storage/traffic budget and measured acceptance targets.
- `docs/superpowers/plans/2026-10-22-gfgmiet.md`: detailed RED → GREEN implementation and release plan, awaiting plan review and execution-method selection.

## Confirmed private administrator exception

The user designated a personal Google identity as the private administrator, separate from public support `gfg@miet.ac.in`. Store the admin identity only in a server environment variable and private database allowlist. Permit that explicit non-MIET exception through the signup hook, verify Google identity normally, and derive the admin role only from trusted server configuration/database fields. Do not render an admin link or email in public navigation, member projections or frontend bundles. Google consent support must remain the campus address, not the private administrator email.
