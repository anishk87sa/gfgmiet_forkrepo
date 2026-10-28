# Remove interface sounds

Approved scope: the user's direct request to remove the unnecessary sounds option. This small removal needs no new design decision or replacement setting.

Remove the controls from Settings and quick navigation, all navigation/learning playback hooks, the audio utility/component and their obsolete tests/styles. Remove the now-empty Interface preferences section. Old browser opt-in values must have no effect. Keep keyboard navigation, motion preferences and learning persistence working. No backend, account or database change is needed.

Plan: first update the browser regression to require no audio control or AudioContext initialization with a legacy enabled preference; watch it fail. Delete the feature, run the regression plus learning checks, unit suite, lint/types/build, review the diff, commit/merge and deploy to the existing project. Verify the live silent navigation and learning behavior. Historical design/release notes remain historical; update current README and append this change to the release record.
