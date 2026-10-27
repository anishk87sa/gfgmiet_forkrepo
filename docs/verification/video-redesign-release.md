# Release rollback and controlled-test record

Status: release held, 27 October 2026. Existing alias: https://gfgmiet.vercel.app . Baseline app commit: `c408de14ea63526c281c3a132555d18335b7f441`. No new deployment has been promoted during this build.

- Keep `AUTH_READY=false` in production until genuine identity acceptance. Keep `GFG_SYNC_ENABLED=false` unless supported provider access is established.
- Reviewed imports are a separate provenance-labelled path; they require both profile-control and matching-email verification plus organizer review of the complete submitted data.
- Before application promotion, inspect the actual Git deployment trigger and apply reviewed additive migrations to the existing Supabase project, verify grants/RLS/advisors and the currently deployed app's reads. Do not reset or rewrite applied migrations.
- Hosted preflight on27 October: 0 members, 0 Auth users, 0 public ranks, database 11,409,075 bytes. Existing private allowlist remains untouched and must never be included in public evidence.
- New tables/functions are additive, but trusted snapshot/ranking functions are replaced. App rollback should preserve compatible schema; disable new features before restoring the previous working Vercel deployment. Do not drop populated tables as a routine rollback.
- Actual previous deployment ID, tested release SHA, hosted migration versions, final remote-main SHA and promotion ID must be recorded before release; they are pending, not invented here.
- OAuth rollback: disable the Supabase Google provider if a critical admission failure is found. Its generated secret remains only in the approved provider setting and the user's local downloaded client JSON; it is excluded from repository, evidence and logs. Google audience can return to Testing if required. No credentials should be regenerated merely to repeat setup.
