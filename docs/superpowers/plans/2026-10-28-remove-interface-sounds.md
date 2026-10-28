# Remove Interface Sounds Implementation Plan

> **For agentic workers:** Use inline Superpowers TDD for this single, explicitly requested deletion.

**Goal:** Remove interface audio and its settings from the existing website.
**Architecture:** Delete the unused client utility/component and all callers; retain existing navigation and learning state contracts. No replacement abstraction or dependency.
**Tech Stack:** Existing Next.js16.4.2/React/Playwright/Vitest.
**Spec:** `docs/superpowers/specs/2026-10-28-remove-interface-sounds.md`.

## Constraints

Preserve auth, learning persistence, reduced motion and the existing free deployment. Historical specifications remain historical; the direct removal request supersedes their audio requirement.

## Task 1 — Remove and verify

- [x] Change the existing browser regression to seed the old enabled preference, assert no sounds control, and assert no AudioContext initialization during navigation or learning completion. Observe RED against the current implementation.
- [x] Remove Settings/quick-navigation controls, playback hooks, utility/component, styles and obsolete utility tests. Update current README.
- [x] Verify browser regression and learning cases; unit suite, lint, types and production build. Review full diff for remaining audio callers and unrelated changes. RED observed on sound control and both audio attempts; GREEN7browser cases,91unit/SQL and2intentional opt-in skips, lint/types/build. Direct diff review found only the intended deletions and regression/docs updates.
- [x] Feature commit `ff7c122`, merge `37d960b` on main. Staged/tested/promoted existing project deployment `dpl_55G3U1kv4zudwfnfedn46f9tezG3`;2live browser cases passed, including legacy-enabled storage with zero audio initialization and reduced-motion navigation. Prior rollback: `dpl_8Ha6aaGue9rryoBUMvZschtWLomN`. No database/auth/configuration changes.
