# Navigation and event-card repair

The user supplied a production `/events` screenshot with overlapping Community/Learn dropdowns and concatenated event metrics. Repair these existing controls, preserving the approved visual design, native links, keyboard access, no-JavaScript content, all admission/data safeguards and free services.

Only one public-header disclosure may be open. Opening another closes the previous one; outside pointer actions, keyboard focus leaving a disclosure, route/hash navigation and Escape dismiss the relevant menu. Escape restores focus to its trigger. Mobile/tablet menus obey the same dismissal rules and cannot reopen as stale desktop state after resizing. Preserve native details semantics and use a shared native disclosure name for exclusivity without JavaScript; add only the necessary client dismissal behavior.

Event metric values and labels must have readable separation in both the homepage card and events listing, including semantic text spacing, narrow screens and enlarged text. Audit related header hit targets, menu bounds, route changes, browser back/forward, keyboard and responsive states. Reproduce real failures before fixes; distinguish checked behavior from a promise to eliminate every possible unknown defect. Reference screenshot stays local.
