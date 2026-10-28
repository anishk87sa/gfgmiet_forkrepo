# Video redesign launch gates

Build approval: direct user execution instruction on26 October2026. Branch: `codex/video-redesign-build`; baseline `c408de1`. Public support remains gfg@miet.ac.in. No secrets/private account details belong in this ledger.

## Baseline
- Lint, TypeScript, build: passed.
- Unit/SQL:32 passed,1 optional live test skipped.
- Production dependencies: zero audit findings.
- Browser baseline:29 passed,1 production-only fixture exclusion check skipped on development server.
- Supabase gfgmiet project: ACTIVE_HEALTHY on current read; Google provider=false via public Auth settings. AUTH_READY=false locally; no readiness flag changed.

| Gate | Owner | State | Evidence / next action | Checked |
|---|---|---|---|---|
| Design approval | User | passed | Direct build instruction references the design/plan |26 Oct2026 |
| Campus support eligibility | Campus account operator | blocked | Prior Google setup could not select campus support; asynchronous owner action requested |26 Oct2026 |
| OAuth configuration | Authorized project operator | blocked | Supabase Google provider disabled; configure only after campus support identity is eligible |26 Oct2026 |
| Real MIET/admin/denied-user journey | User + builder | pending | Requires configured provider and consenting actual identities |26 Oct2026 |
| GFG authorized access | Campus body/provider | pending | Owner asked for existing agreement/reference; keep live scale disabled absent confirmation |26 Oct2026 |
| GFG ownership and same-email verification | Organizer | pending | Independent checks required; no public-email proof assumed |26 Oct2026 |
| Vercel Hobby use eligibility | Project owner/platform | pending | Confirm campus deployment fits the applicable free-use policy before release |26 Oct2026 |
| Free capacity / quotas | Builder | pending | Existing project retained; remeasure added data model, no new paid service |26 Oct2026 |
| Independent final review | Reviewer | pending | Whole branch after implementation |
| Production release | Builder | pending | No deployment or readiness bypass before required gates pass |

## Service identities
Supabase `bzrgpcokupledlqlvkxn`; Google `nomadic-groove-512418-b7`; Vercel `prj_uvItVkP0QN7DTbSOPAmKMN21N2So`. Other projects remain out of scope.

## User steering during execution
- Public support changed by explicit user instruction to `gfg.campus.body.miet@gmail.com`; it replaces the campus-address eligibility requirement. Private administrator remains separate.
- Google project was reverified in Cloud Resource Manager under display name GFG MIET. New support Gmail was not signed into Chrome; Google is awaiting owner password/verification in a handoff tab. No password/code requested in chat.
- User has no confirmed GFG provider authorization and requests an alternative. Add reviewed student-supplied complete snapshot import with visible Verified import provenance; automatic adapter remains gated. Manual verification and genuine college login remain required.

## Current checkpoint —27 October2026

The rows above retain their original baseline timing. Current public support is gfg.campus.body.miet@gmail.com. Google branding/client/provider and exact production/controlled-test callbacks are configured; the user-approved External audience is In production. Supabase public settings confirm Google enabled, email/password and anonymous providers disabled. One real verified MIET Google identity completed admission. The private-admin and outside-domain genuine flows remain pending.

Independent code review completed; all important findings fixed with delayed-response regressions.94 unit/SQL tests and48 browser tests pass; optimized build/lint/types pass. All5 reviewed additive migrations are applied and compatibility/grants checked. Current original production deployment and encrypted backup evidence are in video-redesign-release.md.

The first genuine GFG account's control and matching email were checked in the consented live settings view. Its26 score/17 complete solved entries are prepared for reviewed import; no trusted stats/rank is claimed until the authenticated organizer workflow passes. Automatic provider reads stay disabled. Real private learning persistence, visibility/opt-out, second-account isolation, private workspace performance and final200% zoom/release smoke evidence are still pending. Public mobile Lighthouse is96/100/CLS0; LCP~2.8s misses the2.5s target and is disclosed.

User's latest hosting choice keeps this release on Hobby without ads. Ad monetization is deferred; no paid hosting was activated. No new application release has been promoted.

## Current checkpoint —28 October2026

The earlier baseline rows are historical, not current blockers. Support eligibility, Google configuration and the genuine MIET and private-organizer admission paths passed. The actual organizer approved the expressly authorized d1vyom connection and complete import through the application: score26, solved17, Basic11/Easy6, all17 problem records. The public opt-in is saved, both ranking modes and comparison publish the Verified import provenance, and the administrator is excluded from student ranks. No automated GFG request was enabled.

The organizer's temporary learning milestone survived reload while the student's separate profile showed0/40. The temporary milestone was then unchecked through the genuine organizer session; a further reload and hosted read confirmed zero learning checkpoints for both accounts. Source score26/solved17 remained unchanged.

Hosted Data API acceptance exposed pg-safeupdate error21000 in the derived ranking-cache rebuild. The opt-in HTTP regression failed before and passed after the explicit whole-cache predicate fix; no safeguard was disabled. Hosted migration version20261027172846 corresponds to local20261027172737_rank_cache_safeupdate.sql.

Fresh checks on28 October:94 unit/SQL passed,2 deliberately opt-in tests skipped in the ordinary suite; hosted rank check passed separately;48 browser tests passed with1 production-only check skipped on development. Build/lint/types passed. Original production alias and main remain unchanged.

Still pending: genuine outside-domain rejection (owner trying an available signed-in account), real privacy opt-out/restore, broader hosted learning/bookmark persistence, exact private-workspace performance measurements, completion of zoom/design QA, destructive-account checks only with a designated disposable identity, and staged Vercel acceptance. Full automatic syncing remains outside the approved reviewed-import alternative and is disabled. These are not silently marked passed by the local test suite.

Later28 October: real opt-out/restore and account bookmark persistence passed, with test state restored; design QA passed. Authentic production-workspace external assets measured345.86KiB gzipJS/55.42KiB fonts. Mobile Lighthouse remains unconfirmed: the first browser-controlled audit stalled and was not counted. A fresh native-tab attempt is being checked separately. No disposable real member was designated; destructive checks remain local SQL/API evidence only.

Final performance checkpoint: the fresh native-tab approach completed three genuine mobile workspace audits,95/98/98 performance and100accessibility, median LCP846.947ms andCLS0. Storage reset remained off to preserve the real session; these are warm-context unlinked-organizer measurements, not cold populated-student guarantees. Raw reports and precise conditions are in the acceptance record. Outside-domain identity rejection and exact hosted Vercel application acceptance remain pending; neither was substituted with mocks.

## Release decision —28 October2026

The owner reported that the other genuine non-MIET Google account was refused. This is an owner-run result, not an independently captured error screenshot; no exact message or account address is retained. It closes the remaining controlled admission gate without altering the domain/provider checks.

| Required pre-release gate | Current decision |
|---|---|
| Approved design and branch | Passed; reference-led implementation and design QA recorded |
| Google support/client/audience and verified college/admin admission | Passed; exact configuration and real separate identities checked |
| Genuine ordinary outside-domain refusal | Passed by owner's report of the actual Google journey |
| GFG ownership/matching email and trusted data/ranking | Passed for approved reviewed-import scope; automatic adapter disabled |
| Real privacy and private learning | Passed; opt-out/restore, reload persistence and separate-account state checked; temporary state cleared |
| Free service/storage budget | Passed bounded local experiment and hosted smoke; no hosted load guarantee |
| Code review/tests/client secret exclusion | Passed; important findings fixed and regression evidence recorded |
| Visual/responsive/accessibility/performance | Passed required checks and payload budgets; homepage lab LCP~2.8s remains a disclosed soft-target miss after font optimization |
| Destructive real-account tests | No disposable identity available; local SQL/API semantics tested, retained accounts preserved |
| Hosting scope | Existing ad-free Hobby and Supabase Free; monetization deferred |
| Vercel hosted application acceptance | Release-stage check; stage exact production build without public alias, test it, promote only if it passes |

The approved26 October import amendment governs the GFG launch scope; this is not an automatic GFG integration launch. Staging without assigning the public domain is the necessary release verification step, not permission to skip hosted admission or smoke checks. Roll back/hold if staged critical checks fail.

## Promotion checkpoint

The exact tested merge85c4fc8 was staged as `dpl_8Ha6aaGue9rryoBUMvZschtWLomN`;25staged checks passed before promotion. Alias points to that same build.13canonical smoke checks and17hosted public browser tests passed. Real hosted organizer admission and private learning writes passed and were cleaned up; the owner confirmed real hosted MIET profile sign-in, corroborated by protected profile200 requests and a fresh student Auth session. Student direct UI capture was unavailable through the minimized-window helper and is not claimed. Genuine organizer logout passed through the fresh handed-over tab: `/admin` redirected to sign-in and organizer Auth sessions became0. No critical app defect was observed and the bounded runtime error scan was empty. Release coverage is complete within the explicitly documented destructive-test/provider/performance limits; rollback and precise evidence are recorded.
