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
