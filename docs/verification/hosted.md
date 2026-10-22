# Hosted release verification

Public URL: https://gfgmiet.vercel.app

Private source: https://github.com/d1vyom/gfgmiet

Application deployment: `dpl_FuVxp3Fz8NpTNP1cnUb7SsBs4PJj`, application commit `f119288`. Vercel reported `READY`, production target and the exact requested alias. Later documentation/test-only commits do not change the deployed application.

## Verified

- A normal unauthenticated HTTPS request returned 200 and the actual community hero, without a Vercel authentication interstitial.
- Public support `gfg@miet.ac.in` is present. The private admin email was absent from the returned homepage HTML.
- `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY` were present.
- All 20 Playwright checks passed against the hosted production hostname. Coverage includes event facts, core/volunteer rows and pause controls, resource filtering, both leaderboard modes and truthful empty state, protected-page redirects, cancelled OAuth recovery, deletion outcome display, no-JavaScript homepage, 360/390/768/1280/1440 px overflow checks, mobile keyboard menu, reduced motion, serious/critical accessibility checks, public API field restrictions, rejected unauthenticated cron, browser errors/local assets and mobile heading visibility.
- All six curated external resource URLs returned HTTP 200 in a separate HEAD check.
- A real public GFG source smoke check returned a consistent complete profile snapshot; no student's credentials were requested and that sample profile was not inserted into the campus leaderboard.
- Supabase service-only storage-budget RPC returned 200. Anonymous attempts to read internal ranking IDs were rejected. Actual hosted database size was 11,392,691 bytes with zero actual members/ranked users at release verification; no synthetic population was loaded remotely.
- Supabase organization is Free and Vercel account plan was confirmed Hobby. No billing upgrade, paid email service or domain purchase was enabled. StarAct remains paused as explicitly requested.
- GitHub's signed-in repository page displayed **Private** and `main`; Git transport confirmed the default branch and local/remote parity after publication.
- Production dependency audit: zero known reported vulnerabilities. Local suite: 29 unit/PostgreSQL checks passed, with the live GFG smoke run separately. The independent review fixes and limits are in `review.md`.

## Limits and pending work

Google OAuth remains disabled through `AUTH_READY=false`. The signed-in developer account cannot select the required campus address as Google's public consent support email. The public site and resources work, but students cannot register until an eligible campus support identity, OAuth client and real college/admin sign-in have been configured and tested.

The real student signup → organizer-reviewed GFG ownership/same-email check → sync → leaderboard → opt-out journey has not been demonstrated. Do not describe this release as a completely verified student platform. See `../GOOGLE_SETUP.md` for the account setup handoff.

The 5,000-profile/41.78 MiB and 100 queued SQL-reader/60-second benchmark is local PGlite capacity evidence only. It does not establish hosted simultaneous-user throughput or full hosted Auth overhead. Free quota and inactivity limits still apply.

Supabase's security advisor produced only informational notices for deliberately server-only tables with RLS and no client policies. Its performance advisor noted an optional missing reviewer foreign-key index and unused indexes on the empty database; no throughput claim is based on those observations.

## Release packaging corrections

The first upload included a local browser-build cache and was stopped. The initial ignore pattern then excluded nested application Supabase modules, which the hosted build caught. Patterns were anchored to the project root, required module inclusion/private artifact exclusion was checked, and the corrected build deployed successfully. A production-only Next route-announcer caused one test locator to match two alerts; scoping the assertion to the page's main content resolved the test without changing application behavior.
