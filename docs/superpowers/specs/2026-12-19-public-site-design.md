# GFG MIET public site

Visitors can discover the MIET campus body, browse events, and use its free learning materials without an account. Keep the existing event archive and public information. Retire accounts, GFG profile syncing, and the campus-wide member leaderboard.

## Approach

The original Astra roadmap had seven pull requests, including events, the team directory, and final quality checks. This revision gives the leaderboard, account retirement, fixed navbar, and homepage distinct reviews. It keeps seven implementation PRs ready to plan now, with the team directory queued for when its content is available.

Open draft PRs in `gfg-miet-org/gfgmiet` under the verified personal GitHub identity. Base independent changes on `main` when they can be reviewed and merged independently. Stack changes that depend on earlier PRs, using their predecessor as the review base to keep each diff focused. Each intermediate state must build and keep the applicable public flows usable. Leave merging to the user.

The chosen Design A preview is the Mint design shown in the handoff. Use its composition and existing GFG MIET branding.

## PR 1 · Public learning

- Make existing courses, roadmaps, and resources usable anonymously with no account or learning-state API requests on the public flows. Preserve direct links, catalog filters, and the existing browser storage format for bookmarks and progress.
- Keep legacy account-only learning available until the account cutover. At cutover, make the learning overview show browser data. Existing server-side progress is outside the browser migration.
- Verify that browser learning still works across reload and that public content remains accessible when storage is unavailable.

## PR 2 · Leaderboard retirement

- Retire the campus-wide member leaderboard and its previews, comparison, and ranking endpoints. Remove links and ranking mentions wherever they surface in public and member flows. Retired URLs return 404.
- Keep the Geeks2Code winners and event results available. Check member screens that previously linked to rankings.

## PR 3 · Account retirement

- Retire sign-in, registration, profile, settings, dashboard, admin UI, and account previews. Remove their entry points and stop serving auth, member, GFG sync, and account learning endpoints. Retired URLs return 404. Stop scheduled GFG refresh writes at this cutover, then remove the cron route and schedule in PR 4.
- Use browser learning for the public overview. Give public routes a common frame and ensure the public navigation renders without a member session.
- On the privacy page, describe browser learning storage and direct requests about retained account data to the existing campus-body email after self-service Settings closes.

## PR 4 · Backend removal

- Remove obsolete auth, ranking, member, import, sync, and cron code. Remove the auth proxy, obsolete dependencies, Vercel cron configuration, and backend environment requirements. Preserve Git history for retired migrations and update active setup documentation.
- Keep the Next.js app runnable on its existing hosting model with public content and browser learning. Firebase is outside the scope.
- Verify a clean production build and smoke-test the public routes without Supabase or cron credentials. Remove tests and fixtures specific to retired behavior and keep public coverage.
- Hosted Supabase deletion is a separate production action. Verify the exact project and ownership, confirm production has cut over, and settle data retention or export before asking for explicit deletion approval.

## PR 5 · Fixed navbar and mobile menu

- Use Design A for the shared fixed header. Keep Home, About, Events, Team, Learn, and Contact easy to reach. Use the existing home About anchor and a shared footer Contact anchor. Expose courses, roadmaps, and resources through Learn.
- Give the mobile menu keyboard controls and visible focus. Check that the fixed header does not cover page headings, focused controls, or anchor destinations at supported sizes.

## PR 6 · Mint homepage

- Build Design A's centered mint hero. Keep the primary action pointed at events and the featured Geeks2Code band pointed at the results. Use verified event details.
- Apply the unslop skill to typography, spacing, copy, and motion. Check desktop and phone layouts. Keep entrance motion brief and respect reduced-motion settings.

## PR 7 · Events and results

- Bring the events index and Geeks2Code archive into the Design A style. Keep existing links, dates, stats, and published winners, and make the results easy to reach directly.
- Add a gallery only if approved event photos are available. Show a separate preview for the event pages before implementing their visual changes.

## Team directory · queued for supplied content

- Group the core team and volunteers by domain using the user's names, roles, groupings, and photos. Show the team layout for approval before implementing it.

## Verification

Start with failing regression tests for each behavior change, then implement and rerun them. Run lint, TypeScript, Vitest, Playwright, and a production build for each PR. Document any verification blocked by the environment when opening a draft.

Verify accessibility, performance, search metadata, and deployment readiness on the integrated result. Make any confirmed cross-site fixes in a focused PR. Put checks that apply to a specific feature in that feature's PR.
