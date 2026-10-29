# Navigation and event UI repair plan

Base: `b4e193d`. Branch: `codex/navigation-ui-repair`. Direct user bug report authorizes repair within the existing design; no new design decision or account change is required. Use inline Superpowers TDD and Ponytail's native-first approach.

1. Reproduce the screenshot at desktop size. Add failing browser tests for exclusive dropdowns, dismissal/navigation/focus, responsive mode changes and semantic/visible metric spacing. Audit shared consumers and related controls.
2. Fix the shared header and EventCard with native HTML/CSS and minimal client behavior. Retain keyboard focus, no-JS navigation and existing account context. Rerun the regressions and inspect updated desktop/mobile captures.
3. Run full unit/database, relevant browser/accessibility/reduced-motion/no-JS checks, lint/types/build. Obtain one independent read-only final review and correct actionable findings with tests. Commit, merge into main and verify remote attribution.
4. Stage the exact merge on the existing Vercel project, verify hosted public behavior/privacy/fixtures and then promote. Run live regression checks, record test scope and rollback. Do not change provider configuration, schema, billing, GFG sync or public/private identities.

Completed: all eight newly reproduced regressions pass locally and live. Independent review had no Critical/Important findings; its mobile sizing observation was corrected. Final runtime is `b576373` / `dpl_HUhZEzgyRH8PkDwDpGpWcgV5wpLD`;25 live browser checks passed with1 development-only skip. Evidence and rollback are in `docs/verification/2026-10-29-navigation-ui-repair.md`.
