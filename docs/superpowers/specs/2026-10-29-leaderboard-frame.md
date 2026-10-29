# Keep leaderboard navigation inside the member workspace

The user reports the left sidebar disappearing after selecting Leaderboard. The shared sidebar points to `/leaderboard`, but SiteFrame treats that route as public and the page never renders WorkspaceShell. Repair the existing frame selection without changing admission, ranking or identity data.

Verified active members, including private organizers, must receive WorkspaceShell on `/leaderboard`, with Leaderboard active in the sidebar, breadcrumb and mobile Ranks navigation. Settings/help/profile/overview stay reachable. Guests retain the public header/footer and public board. Optional membership lookup failures keep public ranking readable with neutral account guidance, rather than manufacturing an identity or requiring sign-in. Public framing must appear exactly once and global quick navigation/motion providers must not duplicate.

Use the existing server getMember trust boundary and existing page-owned WorkspaceShell pattern. Keep the public membership probe minimal. Reuse a public-frame wrapper from SiteFrame, opt the leaderboard out of automatic public framing, and choose its frame on the server. No schema/provider/configuration/budget change. Development fixture navigation may demonstrate the sidebar but must remain clearly illustrative and unavailable in production.
