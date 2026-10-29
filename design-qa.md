# GFG MIET reference-led design QA

Checked28 October2026. This is visual acceptance of the approved MIET adaptation, not certification of account/provider/hosting launch gates.

## Visual truth and normalization

- Private source frames: `output/planning-2026-10-25/video1-7-6.71s.jpg` and `video2-10.0s.jpg`, both1280×720pixels. These are desktop product references, not MIET content or mobile designs.
- Matched implementation: `output/video-redesign/qa-workspace-1280.jpg` and `qa-hero-1280.jpg`, viewport1280×720CSSpixels, without browser chrome or device bezel. Actual decoded captures are1265×712JPEGpixels: the browser backend scales/excludes scrollbar pixels. Source1280×720 and these captures were compared at their native sizes as composition evidence, not a1:1 density claim. Both sources and implementation captures were opened together in the same comparison input. Commerce panels become coding/learning panels, the public hero is original, and the development sample banner intentionally adds height.
- Additional views opened: `final-hero-desktop.png`, `final-courses-desktop.png` at1440×1024; `final-hero-mobile.png`, `final-workspace-sample-mobile.png`, `final-roadmap-mobile.png` at390×844. The development workspace is explicitly illustrative and cannot serve as real-data acceptance.
- Genuine student profile inspected separately in native Chrome:26score,17solved, rank1,0/40private learning, Verified import. No GFG email-settings capture was retained.

## Comparison

Full-view: both video sources use a detached capsule header, a separate rounded icon dock and charcoal cards. The implementation preserves that structure with approved GFG green accents and larger spacing. Four metric cards and a two-part chart/connection grid replace sales metrics or task-board columns. The original public hero retains one primary join action and a useful interactive path card without invented personal metrics.

Focused header/card comparison: the1280pixel captures make navigation, labels, controls and card padding readable. Geist body type and Jakarta headings preserve clear weight/size hierarchy; checked headings, labels and navigation controls do not clip. Green marks active/primary states; secondary surfaces and dividers stay restrained. Brand marks/icons remain sharp, without copied reference photos or invented team portraits. Original copy explains community/learning actions and data provenance.

Mobile: the hero join action precedes path cards. Workspace KPIs form two columns, headings wrap, and bottom navigation exposes Overview/Learn/Ranks/More. Roadmaps stack their checklist cards. The videos supply no mobile truth, so these are responsive adaptations to the approved spec rather than fabricated source matches.

## Findings and comparison history

- Earlier event decorative text and team-placeholder contrast failures were corrected; subsequent serious/critical axe checks passed on the checked public routes.
- The first workspace still captured chart entrance animation. `qa-workspace-1280.jpg` was recaptured after settling; fixture data remains illustrative. The mid-animation still is not numerical acceptance.
- The shell checkpoint preceded hero/learning/ranking implementation. Final captures now include those completed views.
- No actionable visual P0/P1/P2 mismatch remains in the inspected views. Larger MIET hierarchy, GFG palette, original hero, content substitution and sample warning are intentional approved adaptations.

## Interactions and limits

Path tabs, preview dialog, search/filter controls, mobile navigation, keyboard/focus restoration, reduced motion and storage/audio denial are covered by browser tests. The production preview dialog was additionally opened/closed with no captured console error. Actual200% Chrome zoom was verified on the genuine student profile: responsive bottom navigation opened a readable More drawer with Profile/Settings/Help/Sign out; Escape closed it. Zoom was restored to100% and the temporary in-app-browser viewport override was reset. This is one genuine route check, not an assertion that every route/state was manually zoom-tested. Source audio was not copied or auditioned; original optional tones stay off by default.

Open questions: none about the selected visual direction. Hosted release checks are separate in the acceptance ledger.

Follow-up polish: no P3 change is required for this visual pass. Team portraits require actual names/photos.

final result: passed

This report supersedes the previous screenshot-led redesign QA. Its earlier release evidence remains available in `c408de1:design-qa.md` and is not evidence of deploying this video redesign.

## Hosted visual acceptance

Runtime merge85c4fc8 was staged/tested and promoted as `dpl_8Ha6aaGue9rryoBUMvZschtWLomN` on28 October2026. Public live Chromium PNG captures `output/video-redesign/live-desktop.png` (1440×1024), `live-mobile.png` (390×844) and `live-comparison.png` (1280×900) were opened and inspected. These formal application renders used reduced motion, actual hosted responses and no mocked metrics. The comparison shows the one genuine26/17Verified import, not invented additional students. Direct IAB captures are also retained as JPEG1425×1013 and375×811 at requested1440×1024/390×844CSSviewports; the PNGs provide the clearer density-normalized evidence.17hosted public browser checks passed with no serious/critical axe findings on checked routes. No actionable visual P0/P1/P2 finding remains.

Follow-up28 October2026: the user requested removal of sounds. Both controls, all playback hooks and the now-empty settings panel were deleted. Earlier optional-sound observations above are historical. The silent navigation/learning and reduced-motion checks pass on the live follow-up deployment; the rest of the approved visual design is unchanged.

## Bold refinement — 29 October 2026

The same private video was decoded again; `output/bold-audit-2026-10-29/reference-6.71.png` is 1280×720. It was viewed alongside the new `qa-home.png`, `qa-workspace-sample.png` and `qa-leaderboard.png`, each exactly 1280×720 PNG pixels at the matching CSS viewport. These formal browser captures avoid the earlier JPEG scaling. Mobile captures are 390×844; tablet is 960×900. Source and captures stay ignored/local. Workspace, organizer and outage captures are explicitly development samples, not genuine student-session acceptance.

Stronger heading/numeric weights, clear charcoal surface layers, capsule navigation and solid GFG-green highlights implement the requested bold direction. Only the featured practice card has a restrained gradient. Layout and fonts remain consistent with the approved adaptation. Sound remains removed. Reduced-motion content, focus/dialog controls, contrast/axe and widths360–1440 were checked in browser tests.

Two P2 issues found during this pass were corrected: widths768–1000 had no visible navigation; a redundant guest account panel pushed leaderboard content below the first viewport. The refreshed leaderboard capture now brings real ranking content into view. Unloaded learning is accurately labelled instead of claiming an empty history. A development issue badge in reduced-motion captures led to another reproduced bug: server and client initial transform styles disagreed when the browser preferred reduced motion. Reveals now start with identical markup and animate their entry after visibility; closed dialogs also render a stable transform before opening. The enhanced reduced-motion console assertion failed before the correction, then14 affected browser checks passed (1 production-only skip). No overlay is hidden by application CSS. No actionable P0/P1/P2 visual issue remains in the inspected states.

Validation:135 unit/SQL tests passed (2 opt-in hosted checks skipped);58 development browser tests passed (1 production-only skip);24 production-build browser tests passed (4 development-only skips). Lint, TypeScript and optimized build passed. Fifteen discovered public routes returned200. The production home loaded195.91KiB gzip JavaScript and55.42KiB fonts, below the existing300/120KiB budgets. Release and genuine-session scope are recorded separately in the account audit.

Hosted follow-up: runtime `bbf5352` was promoted as `dpl_2ssm6z2TYZFuY7S3VtEfgXKLQT2T`. New `output/bold-audit-2026-10-29/live-home.png`, `live-leaderboard.png` (1280×900), `live-mobile.png` (390×844) and `live-tablet.png` (960×900) were inspected. They show the released public site and real saved ranking data, with no sample student metrics, audio controls or development badge. Four capture visits recorded zero console/page errors. All24 live browser cases have passing evidence; one1440px case required a bounded recheck after a first-run30-second load timeout and then passed in3 seconds. Four development-only cases were skipped. No actionable visual P0/P1/P2 remains in the inspected public captures. Final unit/SQL total is138 after review regressions; details and rollback are in the account audit.

## Navigation and event screenshot correction — 29 October 2026

The user's new `/events` screenshot exposed a missed interaction sequence: desktop Community and Learn could remain open together, so one panel covered the other. The shared event card also concatenated numbers and labels. Earlier checks did not exercise opening both desktop disclosures in succession. This pass reproduces those defects rather than relying on the earlier still captures.

Local `output/navigation-ui-repair/before-overlap.png`, `after-single-menu.png` and `after-events.png` are1920×960 PNGs at the same CSS viewport; they were inspected alongside the supplied screenshot. Mobile390×844 and tablet960×900 captures were also inspected. The event title's formerly isolated arrow now stays beside wrapped text, and metric gaps remain readable. Primary-heading semantics on Events/Team were corrected while preserving desktop and30px mobile sizing. Eleven widths360–1920 showed no header/document bounds overflow. Native menu grouping works without JavaScript; pointer, keyboard, navigation/back and resize dismissals pass browser regressions. No color/font/layout redesign was introduced.

All eight new regressions have RED/GREEN evidence. The full development suite passed64 cases before the final two small heading/title checks; subsequent targeted coverage and release evidence are recorded in `docs/verification/2026-10-29-navigation-ui-repair.md`. No earlier release claim should be interpreted as testing this previously missed sequence. Reference media stays local and account/privacy safeguards are unchanged.

Hosted correction: `b576373` / `dpl_HUhZEzgyRH8PkDwDpGpWcgV5wpLD` is now canonical. `live-single-menu.png`, `live-events.png`, `live-mobile-events.png`, `live-mobile-menu.png` and `live-tablet-events.png` were inspected at the same desktop/mobile/tablet dimensions described above. Five visits captured zero console/page errors after initial account-status loading settled. All25 live browser checks passed (1 development-only skip), including the full set of eight new regressions. This supersedes the earlier acceptance for desktop-menu coexistence and event-metric spacing, which had not been tested correctly.

## Member leaderboard framing — verified30 October2026

The member leaderboard previously switched to the public frame and lost its workspace sidebar. Runtime `d18011c` / `dpl_HToz47oymn4ouBHLK5HX6rEuwiVh` selects the existing workspace frame for server-verified members, including its active Leaderboard breadcrumb/rail and mobile Ranks navigation. Guests retain one public frame. This changes frame ownership only, with no palette or ranking-data redesign.

Six server-render cases cover member/organizer/guest/unavailable and both sort modes/cursors; desktop/mobile sample navigation checks are explicitly labelled fixtures. After actual live navigation in the existing protected student session, the user confirmed the sidebar stays visible. The native reader reached the canonical Leaderboard URL/title but timed out before capturing the final view, so no agent-captured member screenshot is claimed. The live public/browser suite passed24 cases with5 development-only skips. Detailed scope and rollback are in `docs/verification/2026-10-29-leaderboard-frame.md`.
