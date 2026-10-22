# Independent review and regression fixes

A fresh read-only reviewer inspected commits `c275f84..0e05f8d` against the product spec and plan. No Critical findings were reported. The four Important findings were fixed in one pass with failing regression tests followed by a passing suite:

1. Organizer approvals now include the exact username and request timestamp. The transaction rejects a changed or no-longer-pending request rather than approving the new occupant of a member link.
2. Snapshot writes acquire the shared transaction lock before validating the current, approved, fully verified profile link. Old/unapproved links cannot publish new statistics. Local PostgreSQL checks cover stale identity inputs; a real multi-connection race was not reproduced in the single-connection PGlite environment.
3. Membership deletion invalidates the public leaderboard cache immediately after database removal, even if later Auth cleanup fails. A failure-injection test confirms that cached public data is cleared while the partial-cleanup error remains visible.
4. Lower score/solved totals are rejected inside the snapshot transaction. Current statistics and solved sets remain intact; the refresh records a stale/review-needed result instead of overwriting saved progress with a complete-but-reduced response.

The review's deletion-outcome display issue was treated as Important because members must see a partial-cleanup error. The join page now renders success and error outcomes, with campus support instructions. A separate mobile visual check caught an illustration overlapping the practice heading; it is now hidden at mobile widths.

Verification after fixes: 29 local unit/PostgreSQL tests passed, the opt-in real public GFG source smoke check passed separately, and all 20 public/auth-boundary/responsive/accessibility browser tests passed locally. Lint and type checking passed. The 60-second local capacity experiment completed 67,423 queries from 100 queued readers with zero errors; its scope and hardware limits are documented separately.

The reviewer declined to verify real Google consent/admission, live organizer same-email verification, hosted capacity and warmed Next cache revocation end-to-end. Those remain explicitly unproven. Their absence is not treated as a successful hosted student journey. Google authentication remains disabled pending completion of the campus consent-support configuration.
