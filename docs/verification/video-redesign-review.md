# Final review fix pass

Independent review: `95d7dc0`, completed by a fresh GPT-6 Astra reviewer. Report retained in the task scratch directory and summarized here without private reference media or credentials.

| Finding | Reproduction | Fix and verification |
|---|---|---|
| Important: late comparison response restored an opted-out row | Delayed A, fresh empty B, then late A | Every response/error/finally is generation-bound; browser regression passed |
| Important: obsolete learning-read failure erased a newer success | Held A fails after a successful current visibility read | Catch checks current revision; browser regression passed |
| Important: account revalidation was discarded during a save | Account switch during delayed successful/failed save | Hide stale personal state, invalidate its revision, queue authoritative read after save, suppress old display result; both regressions passed |
| Regraded Important: outage rendered false zero progress | 503 with roadmap/Continue widgets; old Continue displayed four progress bars | Personal numbers/next-step claims wait for confirmed state; lessons remain readable; both browser regressions passed |

The initial race-test draft assumed a single mount read. Next development Strict Mode can make two; the tests were corrected to start delayed requests only after initial state was established, and then rerun against the original provider to observe the actual failures before restoring the fix. The failing outcomes were lost current completion and zero post-session-change reads, rather than a request-count assumption.

Six final browser regressions passed. The full browser suite passed48 with1 development-run skip; production fixture exclusion was separately verified. Supplemental tests directly exercise `getMember`/`admitMember` with a mocked Supabase transport: outside-domain/unconfirmed/inactive refusal, metadata not granting admin, configured private organizer exception and safe membership outage. These are service tests, not real second-account acceptance.

The reviewer found no blocking SQL defect and approved staged schema application with controls. Five additive migrations were then applied to the existing project. RLS is enabled for private learning; ordinary-role execute grants for privileged mutation functions are zero; existing and new leaderboard projections read successfully. Both local and existing production public leaderboard APIs return200/no-store without private fields.

Remaining independent review boundaries: source-video visual/audio fidelity is the builder's documented visual check; GFG automation authorization is external and remains disabled; monetization is deferred for the user-selected ad-free Hobby release. No second code-review dispatch was used.
