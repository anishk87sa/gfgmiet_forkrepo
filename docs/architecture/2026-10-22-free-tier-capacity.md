# Free architecture and capacity budget

Date: 22 October 2026. The user requires free services and 2,000–3,000+ student registrations, and explicitly authorized pausing StarAct for a Supabase Free project slot.

## Selected stack

| Responsibility | Selection | Cost boundary |
| --- | --- | --- |
| Website and server routes | Next.js on Vercel Hobby | Free plan only; no paid add-ons or overages |
| Membership and durable data | Dedicated Supabase Free project | $0 creation quote; existing Free organization |
| Student authentication | College Google OAuth through Supabase | Basic identity scopes; no SMS, SMTP or paid SSO |
| Admission | PostgreSQL Before User Created hook plus server/RLS checks | Exact `miet.ac.in` domain; hook available on Free |
| Images, event content, resources | Optimized assets and typed content in Git/Vercel | No database/media reads per static page view |
| Public leaderboard | Indexed public projection and cached 50-row pages | No websocket subscriptions or polling loop |
| GFG refresh | Member-triggered bounded requests plus one daily bounded cron | No whole-campus fetch on page load |

Sources: [Supabase pricing](https://supabase.com/pricing), [auth hooks](https://supabase.com/docs/guides/auth/auth-hooks), [SMTP limits](https://supabase.com/docs/guides/auth/auth-smtp), [Vercel Hobby](https://vercel.com/docs/plans/hobby).

## Population and traffic assumptions

Design population: 3,000 registered students; acceptance dataset: 5,000 synthetic profiles. Up to 50,000 monthly active users are currently included in Supabase Free, but the database and shared compute limits still apply. Registration capacity is distinct from simultaneous sign-ins or concurrent use.

Local capacity experiment: 100 simulated concurrent readers for 60 seconds against a mixed public/private workload, with synthetic sessions and a separate test database. Verify 0 correctness failures, bounded requests and a public leaderboard p95 target under 1 second on the documented local environment. Measure 5,000-profile database size and rank/pagination beyond row 1,000. Do not send this load to production. Report actual hosted smoke measurements separately; do not label local tests proof of 3,000 simultaneous hosted users.

Use 50-row pages capped at 100 requested rows, exact global ranks stored in the projection, and indexes for score/solved/username ordering. Refresh the public cache after trusted updates and invalidate immediately when visibility is revoked. Do not fetch every student's private record for a public table.

## Database storage model

Store one shared catalog row per unique GFG problem. Store a deduplicated integer array for the latest solved set per member, with a 20,000-ID bound and an indexed owner key. The dashboard queries only its own paginated list. A single problem should not produce 5,000 copies of its title, URL and metadata.

Illustrative raw ID payload for 5,000 students with 1,000 solved problems each is 5,000 × 1,000 × 4 bytes = 20,000,000 bytes, approximately 19 MiB before PostgreSQL row/index/array overhead, auth tables, shared catalog and database metadata. This calculation is a sizing input, not a measured total database size. Keep at most 30 daily aggregate snapshots per student; never keep a full copy of the solved set per day or every upstream response body.

Measure physical database usage including indexes and system/auth overhead. Target less than 300 MB with the acceptance dataset, leaving headroom under the documented 500 MB allowance. Warn at 70% and stop background-growth writes at 80%. Do not discard current student problem sets or alter real scores to recover space. Keep at most the latest refresh outcome/error per member rather than an unbounded request log. Document any workload that fails the target before claiming free capacity.

## Egress and API budget

Supabase Free currently includes 5 GB egress. A 50-row public page should be below 30 KB before transfer compression. At 30 KB, 100,000 uncached page responses would be about 3 GB, before all other API and auth traffic; this illustrates why caching and narrow fields matter. Do not treat it as an allowance for 100,000 page views without measuring the rest of the workload.

Cache public pages for 60 seconds at the application/CDN layer and use stale data when upstream refresh fails. Keep dashboard responses private and explicitly uncached. Render events, team placeholders, resources and the homepage without a Supabase request. Serve optimized photos from Vercel assets. No realtime subscriptions; 3,000 registered users must not open 3,000 persistent database connections.

## Refresh and provider budget

Member refresh interval: at least 30 minutes, enforced persistently per member/profile. Use an atomic database lease so requests across server instances do not multiply upstream work. Daily cron: at most 100 stale profiles, concurrency 2, 8-second individual network timeout, and a total deadline below the actual hosting limit. Save a continuation cursor and stop at the deadline. Use a single once-daily Vercel Hobby schedule. A batch may complete fewer profiles; do not promise daily updates for all members. Label data freshness in the UI.

Upstream GFG permissions, statistics schema, complete solved-history availability and same-email verification remain independent requirements. Switching databases does not solve them. No paid third-party statistics API is permitted.

## Availability and account operations

The user's connected organization was verified as Free. StarAct was paused with explicit authorization and subsequently reported `INACTIVE`; do not restore it while both free slots are occupied without resolving capacity. Keep miet-love-point running. Creating another organization does not bypass the per-user Free project limit.

Supabase Free may pause after one week of inactivity and does not provide paid-plan availability guarantees. Do not manufacture traffic to evade this policy. Keep the public site static and useful while a backend is paused; show a clear message on membership features. Keep periodic encrypted local exports outside Git for recoverability. Export availability does not equal managed point-in-time recovery.

Google MX records suggest Google Workspace mail, but a real MIET account must complete production OAuth before claiming sign-up readiness. Configure the correct production audience, redirect URLs and authorized domains; do not leave the app restricted to OAuth test users. If college administrators block the app, request that specific authorization rather than weakening domain checks or enabling unverified email sign-up.

Free tiers can change. Never upgrade automatically or attach billing to conceal a limit. The `.vercel.app` hostname is included in scope; a later `.xyz` domain purchase is a separate paid choice.
