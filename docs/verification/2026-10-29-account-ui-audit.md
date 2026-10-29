# Account and bold-UI audit

Current audit:29 October2026, baseline `b55210e`. Private video decoded again (1280×720,30fps,230frames). Fresh reference frames and current home/leaderboard/join captures are under ignored `output/bold-audit-2026-10-29/`; neither media nor credentials belong in Git.

1. Home → leaderboard: fresh anonymous captures confirm the same Join CTA everywhere. Source shows it is unconditional even for members. A signed-in capture has not been claimed.
2. Leaderboard → Join: the join destination always offers Google again. `/join`, `/sign-in` and the OAuth-start handler lack an existing-member return path. These are source findings to reproduce with session mocks before changing code.
3. The leaderboard reads optional membership but is outside the refresh proxy matcher. Supabase's SSR guide requires proxy/handler cookie persistence because Server Components cannot save refreshed cookies. Test matcher and rotated-cookie propagation; do not simulate a genuine hosted expired session.
4. Auth errors are all treated as signed-out by `getMember`, and callback admission errors always sign out. Test retryable/provider/database failure separately from missing/invalid sessions and definitive admission denial.
5. Empty rankings tell everyone to connect; private or already verified profiles need accurate visibility/import guidance. Organizer views currently show student GFG onboarding despite being separate private accounts. Do not copy a student's connection to the organizer or weaken matching-email checks.
6. Comparison selections have no clear control. A preserved off-page selection can fill the two-profile cap; test and add an accessible clear action.
7. Video material: detached capsules, layered charcoal cards, readable bold hierarchy and clear active pills. The current site is more uniformly green-tinted with light numeric weights. Keep GFG green, dark mode, existing fonts/layout and original content; strengthen shared surfaces/type, rather than add decorative gradients everywhere. One featured practice-card gradient is sufficient.

Screenshots alone do not establish accessibility or authenticated behavior. Scope is an evidence-led pass over account/navigation, ranking, learning and responsive UI, not a promise that no unknown defect exists. Existing GFG automation remains disabled, sound stays removed, all real account data is preserved, and no billing/schema change is planned.

Primary auth reference: https://supabase.com/docs/guides/auth/server-side/advanced-guide . The changelog was fetched; current hosted TLS notices do not require changes to this Node24 client. Existing private service-only RLS/index advisories are not a reason to relax policies or delete indexes.

## Implementation evidence

Tasks1–3 are implemented with RED/GREEN regressions for the findings above. A minimal private/no-store session probe updates public account actions; signed-in join/sign-in/start routes return to the requested safe destination without repeating OAuth. Temporary service failures retain retryable sessions and do not claim the student is unlinked. Public leaderboard guidance distinguishes organizers, visibility, verification and saved snapshots. Same-handle resubmissions preserve approval rather than restarting verification. No database change or real account mutation was required.

Further reproduced issues: GFG lookup failures offered a new-link form; organizer accounts offered student onboarding; saved connected dialogs repeated verification instructions; tablet navigation disappeared; unloaded learning looked empty. These were corrected without relaxing admission/ownership/email checks. Off-page comparison selections can now be cleared.

Local verification:135 unit/SQL passed,2 opt-in skips;58 browser passed,1 production-only skip. Fresh production build:24 browser passed,4 development-only skips; lint/types/build passed. Fifteen linked public routes returned200; home payload195.91KiB gzip JS/55.42KiB fonts. Mocked membership/cookie rotation is not a genuine hosted expiry or real Google admission test. Private sample routes must remain404 in production. No account-provider configuration, GFG automation, billing or service plan change is included.

## Independent review and correction

Independent read-only review of `b55210e..eea9f65` found one Important regression and no Critical issue: an unsuccessful membership deletion returned an active member to `/join?error=...`, where the new returning-member redirect discarded the error. Failed or unconfirmed deletion now returns to settings with its alert; successful deletion still goes to the public join page. Two regression cases failed before the correction, then the full suite passed138 tests (2 opt-in skips). No genuine deletion was performed. Existing account-deletion internals outside this redirect are unchanged.

The reviewer set aside genuine Google/cookie-expiry/provider-outage acceptance (mocks cannot prove it), pixel fidelity (covered separately in design QA), and unchanged deletion internals. These are evidence limits, not relaxed admission rules. One review correction pass was completed; no recurring reviewer loop.

Reduced-motion capture follow-up reproduced a pre-existing React hydration warning in Reveal/Dialog initial transforms. A new console-error assertion failed before the fix, then14 affected browser tests passed (1 production-only skip). Initial markup is now stable and entry motion runs after visibility/opening; reduced motion skips translation. Warnings are fixed rather than suppressed.

## Release — 29 October 2026

Five implementation commits on `codex/bold-ui-account-flow` were preserved by merge `bbf5352a0986feeb7b39160a27fd08adba9090c9`, pushed to private repository `d1vyom/gfgmiet` on default branch `main`. GitHub API confirms attribution to `d1vyom` and matching configured commit email without printing that email. Main matched its remote at release; subsequent evidence-only commits do not change runtime.

Runtime deployment: `dpl_2ssm6z2TYZFuY7S3VtEfgXKLQT2T`, URL `https://gfgmiet-osjlfswin-team-divyom.vercel.app`, existing project `prj_uvItVkP0QN7DTbSOPAmKMN21N2So` in `team-divyom`, production/READY, Node24. API metadata `releaseSha` matches the merge. Existing team plan remains Hobby; Supabase project `bzrgpcokupledlqlvkxn` is ACTIVE_HEALTHY in ap-south-1. No new project, migration, billing, roles or provider settings. Automatic Git deployment remains disabled.

Before promotion:25 hosted HTTP acceptance checks passed using the existing authenticated Vercel CLI. They covered public pages/security headers, saved26/17 verified-import ranking/comparison, private redirects/no-store, production sample404s, anonymous learning privacy, cron authentication, mutation origin/admission and the expected Supabase/canonical Google callback. The new session endpoint separately returned exactly `{"authenticated":false}` with `Cache-Control: private, no-store`. No website identity was simulated in these HTTP checks.

The same staged build was promoted to `https://gfgmiet.vercel.app`; resolving the canonical alias confirms that exact deployment and merge SHA. Thirteen canonical HTTP checks passed. Fresh desktop1280×900, mobile390×844 and tablet960×900 captures were inspected; four captures produced zero console/page errors. Public live ranking remains actual saved data, never automatic-live or invented fixture metrics. Checked client assets contain neither the private admin address nor Supabase secret, and no reference media or private env file is tracked. A bounded15-minute deployment error-log query returned no logs; this is an observation, not continuous monitoring.

Live browser scope:23 checks passed initially; the1440px multi-route case hit its30-second load limit, then passed all nine routes in3 seconds with a60-second test limit. Thus all24 exercised cases have passing evidence, with that retained first-run timeout and4 development-only skips explicitly recorded. Serious/critical axe findings were absent on checked public routes. Account member/outage/race branches in this set remain labelled browser mocks, even when run against the live origin. The final deployment-error query again found no logs.

Test-environment correction: one local production rerun initially used an old server against rebuilt assets. The replacement port3102 then exposed a canonical redirect to local3100, which was stopped. Starting the fresh production server on its configured canonical port3100 restored all24 production browser checks (4 development-only skips). These setup failures were retained in scratch logs, not silently counted as passing app checks.

Genuine identity scope: this follow-up did not perform a new Google/student/admin login, real cookie-expiry event, relink, deletion or data import. The available prior organizer tab was now signed out. Returning-member/error branches use explicit unit/browser mocks; earlier genuine admission and reviewed-import evidence remains historical. Provider/matching-email/ownership checks were neither bypassed nor reconfigured. Automatic GFG sync stays disabled; organizer-reviewed import provenance stays visible.

Rollback: the previous runtime is `37d960be1e2be2ee20b5867778cd979a2d0b5be6`, deployment `dpl_55G3U1kv4zudwfnfedn46f9tezG3` (`https://gfgmiet-kpi3hm50f-team-divyom.vercel.app`). An authorized operator can promote that retained production deployment with the existing CLI/team scope, then verify canonical alias, guest guards and ranking totals. No database rollback is needed because this release has no schema/data mutation. Retain feature history, ignored reference captures and verification evidence; no destructive cleanup is required.
