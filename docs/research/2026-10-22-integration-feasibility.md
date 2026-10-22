# Integration feasibility and research

Checked: 22 October 2026. This file distinguishes confirmed provider documentation from proposed architecture and unproven dependencies.

## Firebase recommendation

Firebase Spark can support a modest campus membership database when read volume is bounded and public data is cached. Firestore Standard currently includes 1 GiB storage, 50,000 reads/day, 20,000 writes/day and 20,000 deletes/day. This is a quota, not a guarantee of zero-cost operation at arbitrary scale. Use Vercel for application server routes and keep site images as repository assets.

Primary sources:

- [Firebase pricing](https://firebase.google.com/pricing)
- [Firestore quotas](https://firebase.google.com/docs/firestore/quotas)

Firebase Cloud Functions are not available under Spark. Cloud Storage for Firebase requires a Blaze project, even when usage might fall within a no-cost allowance. No Firebase file-upload feature is needed for the initial design.

- [Cloud Storage billing requirements](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024)

## Domain restriction has two meanings

Application admission can check a verified Firebase token, exact MIET email domain and membership on every private request. Firestore security rules protect client access, and server Admin SDK code must independently authorize requests.

Preventing the Firebase authentication provider itself from creating an account for another domain requires an appropriate provider-side restriction. Firebase documents `beforeCreate` and `beforeSignIn` blocking functions with Identity Platform. Deploying those functions requires the billing-enabled functions path. A frontend suffix check is not equivalent.

- [Firebase Auth blocking functions](https://firebase.google.com/docs/auth/extend-with-blocking-functions)
- [Firebase pricing](https://firebase.google.com/pricing)

The proposed Spark option permits only verified MIET members into the product, while acknowledging a directly created raw Firebase Auth account might exist without membership. Selecting this option requires acceptance of that distinction. The alternative is the billing-enabled blocking-function configuration.

## GFG capability is not established by public scores

Research did not establish a documented official GFG OAuth or campus API that lets this website confirm a profile's private email. Do not turn that result into the stronger claim that no such partner integration exists. A campus-body contact may be able to arrange one.

Public profile statistics and private account-email verification are separate. A username, matching name or institution label cannot prove account ownership or matching email. Do not request GFG passwords, cookies or OTPs. GFG's own policy emphasizes account-owner responsibility and proof when requesting account access.

- [GeeksforGeeks user policy](https://www.geeksforgeeks.org/legal/user-policy/)

Community-maintained statistics APIs appeared in search. Their availability and documented fields do not establish official support, permission, privacy guarantees or a service-level commitment. No third-party endpoint has been adopted or tested as a production dependency. Validate the actual permitted source and solved-history pagination during implementation. Use a bounded integration and honest unavailable states; never fabricate statistics to make the feature appear complete.

Proposed same-email fallback: organizer review in the student's own account settings, recording only reviewer/method/status/time. This requires an authorized human. A public profile challenge, if available, can establish profile control but cannot prove the private email matches.

## Vercel scheduling and deployment

Vercel Hobby cron scheduling is limited to once daily per job and does not guarantee precise invocation time. Propose a bounded daily stale-profile batch plus rate-limited member-triggered refresh. A complete campus-wide daily refresh must be measured against server execution limits and upstream request capacity before it can be promised.

- [Vercel cron usage and pricing](https://vercel.com/docs/cron-jobs/usage-and-pricing)

The requested production hostname is `gfgmiet.vercel.app`; availability has not been confirmed. CLI authentication is working. No project has been created in the specification phase.

## Component inspiration

[21st.dev](https://21st.dev/) was reviewed as an inspiration source for hero composition, cards, navigation and motion. Select and inspect specific source components only after the design is accepted. Check their individual license, keyboard/touch behavior, reduced-motion support and dependency cost before reuse. The supplied private references stay local.

## Access and manual dependencies

The Firebase plugin is installed and enabled, with CLI-oriented skills available. No Firebase MCP execution tools were exposed in the current tool inventory; CLI is the available fallback. Authentication/project access still needs live verification. Browser Google sign-in and any billing activation cannot truthfully be completed on the user's behalf without the required account interaction.

GitHub connector identity is available as `d1vyom`; local `gh auth status` reports no authenticated host. Its connector tool inventory does not expose new repository creation. Resolve CLI/browser authentication at the release step rather than creating an incorrectly owned or public repository.

Installing/using a plugin does not establish access to every account operation. Do not claim Firebase provisioning, GFG integration, repository publication or deployment succeeded until the relevant operation and verification actually pass.
