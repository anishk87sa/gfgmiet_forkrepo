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

## Latest verified checkpoint —28 October2026

This section supersedes the historical pending states above; it does not certify a Vercel launch.

| Check | Actual environment | Current evidence |
|---|---|---|
| Full automated checks | Local application / Vitest / PGlite / Chromium |94 passed,2 deliberate opt-in skips;48 browser passed,1 production-only skip on dev; build/lint/types passed |
| Hosted ranking RPC | Existing Supabase Data API |1 opt-in test passed; observed error21000 before the safeupdate fix; practice totals unchanged |
| Genuine student and organizer admission | Real Google identities, local application, hosted Supabase |1 MIET student and1 private allowlisted organizer; distinct sessions and membership; student has no organizer navigation |
| GFG connection and import | Consented first-party GFG view + genuine student/organizer UI |Both checks verified; all17 source problems reviewed; score26, solved17; one approved import/audit; retained payload cleared |
| Public ranking/comparison | Anonymous local application → hosted Supabase |Score and solved endpoints200/no-store, Verified import26/17, rank1/1; administrator excluded; no private fields |
| Private learning isolation | Genuine organizer and student sessions → hosted Supabase |Organizer's milestone persisted after reload; student's separate profile remained0/40; organizer marker then restored to zero and verified after reload/database read |
| Actual200% zoom | Native Chrome, genuine student profile |Chrome200% label and responsive bottom navigation observed; remaining scroll/control inspection pending |
| Outside-domain denial | Genuine Google flow |Owner attempting another already-signed-in account; campus-body Gmail2-step verification unavailable; no bypass |
| Public opt-out/restore, bookmark persistence, full hosted cleanup | Genuine sessions |Still pending; no real retained account was deleted |
| Private production-route budgets | Authenticated production application |Still pending; no sign-in redirect is counted as a dashboard benchmark |
| Release | Existing Vercel project |Held; original alias/main unchanged, exact production acceptance not yet run |

Hosted applied version for the final ranking repair is20261027172846. The source/ownership/email checks and reviewed import are genuine; routine adapter tests remain mocks and automated provider syncing remains disabled.

### Additional genuine checks

- Public privacy: the owner delegated the test. The genuine student unchecked/saved public visibility. Both rank modes and comparison returned200/no-store with no d1vyom entry, while the private26/17 source snapshot remained. The same real UI then restored the approved opt-in; all three public responses returned26/17 and rank1. No administrator was ranked.
- Bookmark persistence: the genuine organizer saved CS50x, reloaded and saw Unsave CS50x. Hosted counts were organizer1/student0. It was then unsaved and reloaded; final hosted bookmark/checkpoint counts were both zero. No temporary learning data remains.
- Private-route asset budget: authentic unlinked organizer `/dashboard` on the optimized local production build loaded345.86KiB gzip-equivalent external JS and55.42KiB fonts, below450/120KiB. DOM-observed asset paths were measured from public static responses without exporting authentication material. This is a desktop asset measurement, not a mobile Lighthouse score or a populated-student rendering benchmark.
- Reference-led design QA passed; root `design-qa.md` records both source frames, matched CSS viewports, actual screenshot density differences, content adaptations and mobile evidence. The original screenshot-led release record is historical and does not certify a new deployment.

### Authenticated mobile Lighthouse

Three successful native Chrome audits of the real organizer `/dashboard` on the optimized local production server: performance95/98/98, accessibility100/100/100, LCP1479.5/846.947/786.852ms, CLS0/0/0. Median performance98 and LCP846.947ms. No runtime audit error or redirect to sign-in. Evidence: ignored `output/video-redesign/lighthouse-private-{1,2,3}.json`, exported directly through Chrome's report UI; no cookies or credentials were exported.

Lighthouse13.4.1, Chrome155, Windows/AMD Ryzen5 8645HS; mobile412×823/device scale1.75, simulated150msRTT/1638.4Kbps/4×CPU slowdown. Clear storage was off (`disableStorageReset=true`) to preserve the genuine session, so these are storage-preserving/warm-context measurements, not cold-browser scores. They are an unlinked organizer workspace, not a worst-case populated student benchmark. The prior controlled-tab attempt stalled at about:blank and is excluded. The public-home audit used Lighthouse13.5.0 with its separate default conditions; do not compare the two as identical cold-start measurements. No field INP claim is made.

Actual200% native Chrome acceptance completed on the genuine student profile: layout reflowed to bottom navigation; More opened the readable Profile/Settings/Help/Sign out drawer, Escape closed it, and100% zoom was restored. The IAB viewport override was reset. No account deletion or relink was performed on retained real identities; local transactional SQL/API tests cover their destructive semantics, and a disposable-account hosted run remains unavailable rather than silently claimed.

The owner subsequently reported actual refusal of the other non-MIET Google account. This is explicitly owner-run acceptance; no exact error wording or screenshot is claimed. Domain/provider/ownership/email guards were not changed. Pre-release gates are cleared for a staged production build; exact Vercel application acceptance and promotion are still separate release steps.

## Hosted release checkpoint

Runtime commit85c4fc8 was merged/pushed and deployed as `dpl_8Ha6aaGue9rryoBUMvZschtWLomN`, staged with25passed HTTP checks before canonical promotion.13canonical smoke checks and17public browser tests passed. Genuine hosted organizer login and private learning mutations/reloads passed; test records were cleared. The owner confirmed live MIET Google sign-in, with protected profile200 requests and a fresh student Auth session corroborating it. A direct student screenshot was unavailable through the minimized-window helper; no independent visual capture is claimed. Genuine organizer logout subsequently passed in the fresh user-provided tab: protected admin returned to sign-in and organizer Auth sessions became0. Bounded runtime error scan:0.

Reviewed-import submission/approval was performed through the genuine controlled local app against hosted Supabase, with all17source entries reviewed. Its accepted result is now read and compared by the actual Vercel app. Automatic provider reads stayed disabled throughout; no mock was used as a real hosted identity.
