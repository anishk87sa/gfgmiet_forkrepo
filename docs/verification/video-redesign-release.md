# Release rollback and controlled-test record

Status: reviewed-import redesign released and verified28 October2026, with the user-requested audio removal follow-up below. Live alias: https://gfgmiet.vercel.app . Current runtime merge commit: `37d960be1e2be2ee20b5867778cd979a2d0b5be6`. Historical held-release checkpoints predate promotion. Original baseline: `c408de14ea63526c281c3a132555d18335b7f441`; the current rollback point is the preceding verified redesign deployment `dpl_8Ha6aaGue9rryoBUMvZschtWLomN`.

- Keep `AUTH_READY=false` in production until genuine identity acceptance. Keep `GFG_SYNC_ENABLED=false` unless supported provider access is established.
- Reviewed imports are a separate provenance-labelled path; they require both profile-control and matching-email verification plus organizer review of the complete submitted data.
- Before application promotion, inspect the actual Git deployment trigger and apply reviewed additive migrations to the existing Supabase project, verify grants/RLS/advisors and the currently deployed app's reads. Do not reset or rewrite applied migrations.
- Hosted preflight on27 October: 0 members, 0 Auth users, 0 public ranks, database 11,409,075 bytes. Existing private allowlist remains untouched and must never be included in public evidence.
- New tables/functions are additive, but trusted snapshot/ranking functions are replaced. App rollback should preserve compatible schema; disable new features before restoring the previous working Vercel deployment. Do not drop populated tables as a routine rollback.
- Actual previous deployment ID, tested release SHA, hosted migration versions, final remote-main SHA and promotion ID must be recorded before release; they are pending, not invented here.
- OAuth rollback: disable the Supabase Google provider if a critical admission failure is found. Its generated secret remains only in the approved provider setting and the user's local downloaded client JSON; it is excluded from repository, evidence and logs. Google audience can return to Testing if required. No credentials should be regenerated merely to repeat setup.

## Verified staged schema and rollback point

27 October2026: existing production deployment `dpl_2d3PDdNpR4qKdSSqnSNiBLigDcza`, URL `https://gfgmiet-lgnk55y5n-team-divyom.vercel.app`, alias unchanged. Existing project ID and Node24 reconfirmed via authenticated Vercel CLI. Its current Git provider/repository link is null; deployments are manual. `git.deploymentEnabled=false` now guards future Git integration as well.

Before schema application, app row data was backed up outside this repository with Windows DPAPI CurrentUser encryption and successful decrypt/compare verification. Backup SHA-256: `16dccf7de2f560e2a04dae286ce7d29547c6229c0333471aef60556b8341e9a8`. It contains the one real admitted member and empty practice tables. Auth data and the private administrator allowlist were not modified by these migrations.

| Local migration | Hosted applied version |
|---|---|
| gfg_refresh_versions |20261027114535 |
| gfg_snapshot_corrections |20261027114538 |
| student_rank_semantics |20261027114540 |
| reviewed_gfg_imports |20261027114542 |
| member_learning_state |20261027114544 |

Hosted checks: source column present, learning RLS enabled, zero ordinary-role EXECUTE grants for the privileged mutations checked, old and new rank projections read successfully, one real member preserved. Local new API and existing production API return200/no-store and no private fields. Security advisor policy-free RLS entries are service-only tables by design; email/password login is disabled, so its leaked-password warning does not establish exposure in the Google-only path. Five low-use foreign-key index INFOs and an unused-index INFO remain recorded for future measurement; no index was dropped merely to silence an advisor. References: https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy and https://supabase.com/docs/guides/database/database-linter?lint=0001_unindexed_foreign_keys .

The new application has not been deployed or promoted. Final release SHA/main parity and production acceptance remain pending.

## Hosted integration repair and real-account acceptance —28 October2026

The Data API applies pg-safeupdate to RPC execution. The first genuine link request exposed `21000: DELETE requires a WHERE clause` in the derived rank-cache rebuild; direct SQL and embedded PostgreSQL had not reproduced that HTTP execution context. An opt-in hosted regression was observed failing, then passing after replacing the intentional whole-cache delete with `WHERE 1=1`. The safety extension, RLS, grants and source practice data remain intact. Reference: https://github.com/eradman/pg-safeupdate .

Local migration `20261027172737_rank_cache_safeupdate.sql` was applied remotely as version `20261027172846`; the difference is the hosted application timestamp, not a missing migration. The pre-repair app-data backup is Windows DPAPI encrypted outside Git at `C:/Users/divyo/.codex/private-backups/gfgmiet/before-video-redesign-1793122119615.dpapi`, SHA-256 `4fdbf6e9f321834e4554d21fadba3271f7e12bf24c2ca9e69943510bbebeea39`, with decrypt/compare verified. It contains the two real members before practice import; Auth/private allowlist were not exported or altered.

The genuine private organizer session approved the student connection with both independently observed checks, then reviewed all17 problem records before accepting score26/solved17. Approved import payload was cleared, audit recorded, public opt-in retained, and anonymous local application APIs backed by hosted Supabase returned the exact Verified import totals without private identity fields. This is local-application/hosted-database acceptance, not Vercel application acceptance.

One temporary organizer-only learning checkpoint was saved, reloaded and observed independently of the student's0/40 profile. It was restored to unchecked through the real organizer UI on28 October; reload and database counts confirmed no test checkpoint remains. Do not delete either real member for cleanup testing.

Rollback remains the original deployment above. No main merge, application deployment, alias promotion or production readiness-flag change has occurred at this checkpoint. Automatic GFG syncing remains disabled.

Latest release checks: full ordinary suite94pass/2opt-in skips, hosted rank smoke1pass, development browser48pass/1production-only skip; optimized-build fixture exclusion separately1pass; build/lint/types green. Privacy opt-out/restore and bookmark persistence passed against real sessions, leaving zero temporary bookmarks/checkpoints. Client static artifacts contain neither the configured private administrator address nor the service secret. No private reference media or non-example environment files are tracked.

Feature commit `ed897fab50b22c578d57286d88aad62bf46ed14c` is pushed and GitHub attributes it to d1vyom; commit email matches configured Git identity. Repository privacy and default branch main were rechecked through the existing authenticated Git credential context. The separately connected GitHub plugin returned404; this did not prevent private Git/API access. No claim is made that the contribution graph has refreshed or that feature commits are already on main.

## Production release —28 October2026

- Feature tip `908662b` was pushed, then merged with history preserved into `main` as `85c4fc8c33e28c29d7f276e21a0c2a371269cb09`. The merged tree passed94unit/SQL tests,48browser tests, build/lint/types and a zero-finding production dependency audit. Optional live-provider/hosted-rank tests remain opt-in; hosted rank was separately passed.
- Existing project/team/Node24 and absence of Git auto-deploy integration were rechecked. The source dry run contained130regular files and no private references, output, tests, documentation content or non-example env files; zero-byte ignored-directory entries were not content uploads. `src/lib/supabase/server.ts` and font notices were included.
- Future production deployments now use `AUTH_READY=true`, canonical site URL `https://gfgmiet.vercel.app`, and explicit `GFG_SYNC_ENABLED=false`. Existing deployment environments are immutable, so preparation did not change the old live app. No credentials were regenerated, exported or exposed.
- Exact staged production deployment: `dpl_8Ha6aaGue9rryoBUMvZschtWLomN`, `https://gfgmiet-6oyymosrf-team-divyom.vercel.app`. Vercel metadata Git SHA and explicit release SHA both match the runtime merge commit. Deployment protection remained enabled;25public/signed-out HTTP checks used the existing Vercel CLI authentication. No new Trusted Sources rule or permanent access secret was created.
- The first staged harness incorrectly expected401 from the intentionally public guest learning-state read. The established contract is200/authenticated=false/empty state/no-store. Only the harness was corrected, then all25checks passed. Production source was unchanged.
- That same build was promoted, and alias API confirmed `gfgmiet.vercel.app` points to its exact deployment ID.13canonical smoke checks and17hosted public browser checks passed, including responsive layouts, keyboard/reduced-motion, no-JS essentials, axe, source-labelled26/17ranking, private-route redirects, mutation guards and fixture404s.
- Genuine organizer Google sign-in reached the actual hosted organizer queue. Hosted bookmark/milestone writes survived reload and appeared in Continue learning. They were then removed through the real UI; hosted counts confirmed zero temporary records. Student data and ranking stayed intact.
- The owner completed the live MIET Google profile sign-in. This is an owner-run result; protected profile200 requests and a fresh student Auth session corroborate it. A direct student UI capture was unavailable because the native control helper could not restore the minimized School window; it is not claimed independently captured. The currently handed-over Chrome DOM tab was the organizer profile, correctly unlinked and private, and was treated as such.
- Genuine organizer logout was then completed through that fresh live tab. Reopening `/admin` returned `/sign-in?next=%2Fadmin` with the sign-in heading; hosted Auth session count for the organizer became0, with student sessions retained. Earlier stale-tab navigation errors were control-tool failures and never counted as successful logout. The bounded runtime error scan returned0; no critical app failure required rollback.
- Live captures: `output/video-redesign/live-desktop.png`, `live-mobile.png`, `live-comparison.png` are crisp public Chromium renders; direct in-app-browser JPEG captures are also retained with their actual density recorded. Comparison uses the one genuine26/17profile, not a second fabricated participant. Reference videos remain excluded.

Canonical OAuth/PKCE origins were preserved. Staging validated public/signed-out behavior; genuine OAuth acceptance used the canonical hostname after promotion. A private-admin address is absent from public pages, APIs and client static artifacts. This is the reviewed-import release, not an automatic GFG fetching launch.

Rollback command, if a critical release issue is found: `vercel rollback dpl_2d3PDdNpR4qKdSSqnSNiBLigDcza --scope team-divyom --yes`. Verify the alias points back to that ID. Preserve compatible additive schema and all member/practice data; do not drop tables. Disable `AUTH_READY` for subsequent deployments if admission is faulty, and keep automatic GFG syncing disabled. DPAPI backups above remain available outside Git; they do not include Auth or the private allowlist.

Post-release evidence documentation may advance `main` beyond the runtime merge without changing deployed application files. The runtime release SHA above remains immutable; the final local receipt records the documentation head and remote parity separately. This distinction avoids a pointless rebuild solely to embed its own report commit.

## Execution decisions and limits

Work used the requested branch in the existing checkout, preserving its configured runtime. Independent code review preceded hosted migrations; all important findings were fixed with regressions. Visual/video fidelity was checked by the builder, not independently certified, and source audio was not auditioned or copied. The launch uses approved organizer-reviewed imports with automatic provider fetching disabled. Hosting stays on the existing ad-free Hobby/Supabase Free services; monetization is deferred. Retained real accounts were preserved; destructive relink/deletion checks used local SQL/API fixtures because no disposable identity was designated. Homepage LCP~2.8s remains a disclosed soft-target miss after font/preload optimization, despite performance96/accessibility100 and passing payload budgets. Private Lighthouse scores use an authentic unlinked organizer with storage preserved, not cold/populated-student guarantees. Canonical OAuth/PKCE origins were preserved: staged public checks preceded promotion and real hosted identity acceptance followed on the canonical hostname. No deferred minor code-review finding remains; the false-zero item was regraded Important and fixed.

## Follow-up: interface sounds removed

The owner's direct request removed the audio feature entirely, superseding the earlier optional-sound requirement. Settings no longer has the empty Interface preferences panel, quick navigation has no sound toggle, and navigation/learning have no playback hooks. The utility/component, styles and3obsolete audio-unit cases were deleted; old browser opt-ins are inert.

TDD evidence: the revised browser case first failed on the existing control and audio initialization during navigation and completion. After deletion,7targeted navigation/learning browser cases and91unit/SQL cases passed, with2deliberate opt-in skips; lint/types/build passed. Direct diff review confirmed only the intended feature removal. No new independent review is claimed for this small follow-up.

Feature `ff7c122` on `codex/remove-interface-sounds` was merged into main as `37d960be1e2be2ee20b5867778cd979a2d0b5be6`. Exact existing-project deployment `dpl_55G3U1kv4zudwfnfedn46f9tezG3` (`https://gfgmiet-kpi3hm50f-team-divyom.vercel.app`) reached READY; project/SHA, staged homepage and real ranking were checked before promotion.2live browser cases then passed: no sound control or AudioContext attempt despite an old enabled preference, and working reduced-motion navigation. No member data, authentication configuration, service plan or database was changed.

Current rollback command: `vercel rollback dpl_8Ha6aaGue9rryoBUMvZschtWLomN --scope team-divyom --yes`. This restores the preceding verified redesign build; it does not reset data. Raw RED/GREEN/build/live logs are retained under ignored `output/remove-sounds-*` paths.
