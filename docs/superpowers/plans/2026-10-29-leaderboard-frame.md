# Leaderboard frame repair plan

Base: `eef3d51`. Branch: `codex/leaderboard-workspace-frame`. Inline Superpowers specification/TDD and native-first implementation; direct bug report supplies the intended behavior.

1. Reproduce the frame switch through existing root/page rendering with trusted membership mocked explicitly. Add regressions for members/organizers/guests/unavailable, exactly-one framing and active desktop/mobile navigation.
2. Extract the existing public wrapper, make the leaderboard page choose its verified member frame and add the missing active state/breadcrumb. Keep public error handling/ranking accessible and preserve all admission/privacy checks.
3. Check desktop/mobile navigation using the labelled development fixture plus public browser checks. Run unit/SQL, lint/types/build and obtain independent read-only review. Commit and merge tested changes with verified attribution.
4. Stage on the existing Vercel project, verify privacy/public routes/fixture exclusion, promote the tested build, and record live evidence and rollback. Do not count mocked membership as genuine hosted sign-in acceptance.
