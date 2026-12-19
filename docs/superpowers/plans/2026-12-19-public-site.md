# GFG MIET Public Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Deliver the approved anonymous site and Mint redesign in seven focused draft PRs.

**Architecture:** Keep the public Next.js routes, remove account and leaderboard entry points before removing their data dependencies, and reuse the existing browser learning storage. Apply the fixed navigation and Mint home in separate changes.

**Tech stack:** Next.js App Router, React, TypeScript, CSS, Vitest, and Playwright.

**Spec:** [Approved design](../specs/2026-12-19-public-site-design.md)

## Release and verification

- Open drafts at `gfg-miet-org/gfgmiet` as `d1vyom`. Do not merge.
- For each task, reproduce the failing Playwright contract before editing production code. Run the focused test again, then lint, typecheck, Vitest, Playwright, and build before committing the PR. Run Playwright and the production build sequentially to avoid Next output conflicts.
- Keep filters, directly linked pages, existing browser data, and the public event archive working between changes. Hosted Supabase deletion is a separate production decision after cutover.

## PR 1 · Public learning

- [ ] In `tests/e2e/learning.spec.ts`, fail requests to `/api/learning/**` and `/api/member/session`, record calls, and assert the course, resource, and roadmap flows make none. Check that a legacy bookmark is read and that a failed storage write leaves the prior checkbox state in place.
- [ ] Run the focused learning specs and confirm the current provider requires the network.
- [ ] Add browser-only behavior to `LearningProvider` in `src/components/learning/provider.tsx`. Wire catalog and roadmap detail to it. Keep the existing private workspace provider behavior until PR 3. Skip the shared member probe on public learning routes and hide account actions in their public frame.
- [ ] Rerun tests and commit as `Make public learning work without account services`.

## PR 2 · Campus leaderboard

- [ ] Assert retired leaderboard page, preview, and ranking API URLs return 404. Verify the event results route still lists its winners and public navigation no longer links to the campus leaderboard.
- [ ] Remove leaderboard routes, UI, and navigation references. Leave shared rank refresh internals for PR 4. Remove leaderboard-only expectations from affected tests.
- [ ] Rerun tests and commit as `Retire the campus member leaderboard`.

## PR 3 · Accounts

- [ ] Assert retired account pages and endpoints return 404. Assert `/learning` shows browser progress and that public navigation makes no session requests.
- [ ] Remove account pages, workspace UI, auth and account route handlers, and session-driven entry points. Turn off cron writes at cutover. Use the existing public frame and browser learning for `/learning`. Put the campus-body contact on `/privacy` for retained data requests.
- [ ] Rerun tests and commit as `Retire accounts and open the learning overview`.

## PR 4 · Backend

- [ ] Verify the clean builds and route smoke tests with credentials absent. Assert the cron route returns 404 and keep browser-learning coverage.
- [ ] Remove the proxy, remaining auth and Supabase libraries, obsolete data tests and scripts, migrations from the active tree, and deployment cron configuration. Update package manifests, lockfile, and setup documentation.
- [ ] Rerun tests and commit as `Remove the retired Supabase backend`.

## PR 5 · Navbar

- [ ] Assert the header remains at the top after scrolling, the three Learn destinations work, anchored headings clear the header, and the mobile menu closes on Escape with focus returned.
- [ ] Update `src/components/site-header.tsx`, `src/components/site-footer.tsx`, and public styles to use Design A's fixed responsive header and footer Contact anchor.
- [ ] Rerun tests and commit as `Build the fixed public navigation`.

## PR 6 · Mint homepage

- [ ] Assert the centered hero links to Events, the featured band reaches the Geeks2Code winners, and reduced motion turns off the entrance animation. Verify desktop and mobile rendering.
- [ ] Apply Design A to the home hero and event band using `src/app/page.tsx`, `src/components/hero.tsx`, and public styles. Use approved copy and existing event facts.
- [ ] Rerun tests and commit as `Build the Mint homepage`.

## PR 7 · Events and results

- [ ] Preview the index and results pages for user review. Use approved photos only if provided.
- [ ] Assert existing event URLs remain usable, event results are directly reachable, and the archive layout works at mobile widths.
- [ ] Apply the approved design to the events index and Geeks2Code archive. Rerun tests and commit as `Update the public event archive`.

## Final checks

- [ ] Verify integrated accessibility, performance, search metadata, and deployment readiness. Open a focused PR for any cross-site fixes that need review.
- [ ] Prepare the team directory separately once the user supplies the roster, groups, and photos.
