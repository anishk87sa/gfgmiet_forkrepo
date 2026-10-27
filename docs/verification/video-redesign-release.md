# Release rollback and controlled-test record

Status: release held, 27 October 2026. Existing alias: https://gfgmiet.vercel.app . Baseline app commit: `c408de14ea63526c281c3a132555d18335b7f441`. No new deployment has been promoted during this build.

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
