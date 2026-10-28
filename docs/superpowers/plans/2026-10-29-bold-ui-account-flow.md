# Bold UI and Account Flow Implementation Plan

> **For agentic workers:** Use Superpowers inline execution and TDD, then one independent final branch review.

**Goal:** Make the existing UI bold and consistent and repair misleading account/leaderboard journeys.
**Architecture:** Retain the current app/data model. Classify temporary membership failures, guard returning members, persist optional-route session refreshes, and add a small public account-action context. Keep private learning separate.
**Tech Stack:** Existing Next16.4.2/React19/Supabase SSR, CSS tokens, Vitest/PGlite/Playwright; no new dependencies.
**Spec:** `docs/superpowers/specs/2026-10-29-bold-ui-account-flow.md`.

## Global constraints

Preserve exact admission and verification, private admin identity, existing free services, actual data, disabled GFG automation and removed sound. Keep reference media local. Do not claim mock tests as hosted identities or a complete absence of unknown bugs.

## Task 1 — Server session reliability

- [x] RED/GREEN real SDK-error classification, existing-member OAuth bypass, temporary callback failure without forced logout, missing/invalid sessions and denial regressions.
- [x] Guard join/sign-in pages with safe destinations; add refresh proxy coverage/cookie tests and retain the existing safe retry boundary. Bundled docs and actual installed exports were checked; the installed matcher helper keeps its older Middleware name.
- [x] Server checks:113unit/SQL passed,2opt-in skips, lint/types passed. Cookie propagation and public/static matcher exclusions covered; no genuine expired hosted cookie is claimed simulated by the tests.

## Task 2 — Account-aware public and ranking flows

- [ ] RED/GREEN header/home/footer actions across member/guest/unavailable and delayed responses, using a minimal no-store membership endpoint/context.
- [ ] RED/GREEN leaderboard guidance/clear selection and separate organizer UI, without linking another account or weakening checks.
- [ ] Commit verified account-flow changes.

## Task 3 — Reference-led visual consistency

- [ ] Strengthen shared graphite surfaces, type/numbers and selected states. One restrained featured gradient; no unrelated layout rebuild or new assets.
- [ ] Compare current/source/updated captures at matched viewports, responsive/axe/keyboard/reduced-motion checks; fix meaningful visual issues and record design QA.
- [ ] Commit visual refinement.

## Task 4 — Review and release

- [ ] Full tests/lint/types/build and browser journey audit; inspect broken public links, caching/privacy and errors.
- [ ] Independent whole-branch review, one TDD fix pass for important findings, then merge preserving history and verify attribution/parity.
- [ ] Stage exact tested code on existing Vercel, verify before promotion, run live checks and record actual scope/rollback. Ask only for genuinely unavailable owner actions.
