# Video redesign acceptance — in progress

Checked 27 October 2026. Implementation branch `codex/video-redesign-build`; original production/base `c408de1`. This is an evidence ledger, not a full-launch certificate.

| Check | Environment | Result | Evidence / remaining work |
|---|---|---|---|
| Unit and SQL contracts | Local Vitest/PGlite | 89 passed, 1 live-provider test skipped | task-14-unit.log; new RLS, ranks, leases, corrections, imports and learning tests |
| Build / lint / types | Local production build | Passed | task-14-build.log, task-14-lint.log, task-14-types.log |
| Responsive public pages | Local development | 360/390/768/1280/1440 passed | Includes courses, roadmaps and a complete roadmap; task-14-responsive.log |
| Axe serious/critical | Local development | None on checked public routes | Event decorative text and team-placeholder contrast corrected after observed failures |
| Production fixture exclusion | Local production build | Passed | Development fixture routes are 404 |
| Homepage budgets | Local production, Chromium, Lighthouse 13.5.0 | Performance 96, accessibility 100; CLS 0 | Three mobile simulated runs; original 98 accessibility heading issue corrected. LCP remains about 2.8s versus 2.5s target |
| Initial JS and fonts | Local production /390px | 192.77 KiB gzip-equivalent JS; 55.42 KiB loaded WOFF2 | Includes observed initial/prefetched JS; output/video-redesign/web-budgets.json |
| Capacity | Local PGlite, one embedded connection | 248.66 MiB; 0 query errors, p95 87.4ms | Full fixture and limitations in video-redesign-capacity.md; this is not hosted concurrent-user proof |
| Google provider configuration | Existing hosted Supabase + Google Cloud | Configured | Public support Gmail, one approved web client, exact callbacks, External audience In production; email and anonymous providers disabled |
| Admission hook / real MIET and private admin flow | Hosted identity + controlled app | Pending | Requires real consenting student identities. No fabricated accounts or domain bypass |
| Hosted schema | Existing Supabase | Pending | Only five original migrations currently applied; additive redesign migrations await review. Existing member/Auth/rank counts were all zero on preflight |
| Whole browser suite | Local with existing hosted backend | 39 passed, 3 failed initially; targeted fixes passed | Resource-filter test updated for select controls; contrast fixed. Remaining public API503 is caused by unapplied source-column migration, not treated as a passing backend check |
| Live GFG adapter | Hosted provider | Disabled | No authorization established. Student-reviewed import alternative explicitly approved by user; its real organizer/student acceptance remains pending |
| Private learning across devices | Genuine hosted sessions | Pending | Local API/SQL and mocked browser journeys passed; not substituted for real hosted acceptance |
| Private workspace Lighthouse/bundle | Genuine production session | Pending | An unauthenticated sign-in redirect is not a workspace benchmark |
| 200% browser zoom and final screenshots | Browser | Pending | Reflow breakpoints verified; actual browser-zoom acceptance not yet recorded |
| Independent review | Fresh reviewer | Pending | Whole branch, including migrations, before hosted schema application or merge |
| Release | Existing production | Held | No merge, push-triggered production deployment or readiness bypass while required gates remain open |

The optional sound implementation uses original Web Audio tones. Source-video soundtracks were not copied; their audio was not auditioned. Source videos and frame captures remain local and excluded from Git/deployment.

Latest hosting steering: user chose to keep Vercel Hobby after clarifying ad revenue. This release is therefore ad-free; no ad network, billing upgrade or new hosting service is configured. Vercel's commercial-use restriction prevents an ad-revenue release on Hobby: https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage .

## Post-review checkpoint

- Fresh independent whole-branch review completed; all3 Important findings and the false-zero summary finding (regraded Important) fixed with six browser regressions. See video-redesign-review.md.
- Current full unit/SQL suite:94 passed,1 deliberate live-provider skip. Full development browser suite:48 passed,1 production-fixture check skipped there; that production-only check passed separately against an optimized build. Lint/types/build passed after fixes.
- All5 additive migrations applied and hosted grants/compatibility reads verified. The earlier public API503 is resolved; both existing production and local new public endpoints return200.
- One genuine verified MIET Google identity completed admission. Its live GFG account is d1vyom. The consented account-edit view showed a read-only email matching the admitted MIET identity and the same account handle; only verification outcomes were retained. No email-settings screenshot was saved.
- Normal first-party GFG UI showed score26 and17 solved problems (Basic11/Easy6); all17 problem links were visible and a complete snapshot JSON was prepared locally. It is not yet an approved import or a public leaderboard row. The native Windows action-time confirmation and genuine private administrator sign-in are pending.
- No new hosting service, ad integration or billing plan was enabled. Production readiness flags remain unchanged; only the controlled local process used AUTH_READY=true for the real sign-in test.
