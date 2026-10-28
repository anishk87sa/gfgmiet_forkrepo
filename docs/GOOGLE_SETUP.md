# Google sign-in configuration and operations

Status: configured and used for the 28 October 2026 production release. Public support is **gfg.campus.body.miet@gmail.com**, explicitly selected by the owner in place of the earlier campus mailbox. The private website administrator remains separate and must not appear in public contact fields or UI.

The existing Google Cloud project is **GFG MIET**, ID `nomadic-groove-512418-b7`. No billing or replacement project was created. The owner approved the support account's OAuth Config Editor grant, required policy acknowledgement, External Auth setup, one web OAuth client, Supabase provider configuration and audience publication. The audience is In production, with only basic identity scopes (`openid`, email, profile).

## Configured endpoints

- Website origin/site URL: `https://gfgmiet.vercel.app`.
- Google-to-Supabase callback: `https://bzrgpcokupledlqlvkxn.supabase.co/auth/v1/callback`.
- Application callback: `https://gfgmiet.vercel.app/auth/callback`, with the exact configured safe return destinations. Controlled localhost callbacks are separate test entries; do not replace these with broad wildcards.
- Safe return paths are `/dashboard`, `/profile`, `/learning`, `/settings` and `/admin`. External paths and arbitrary destinations are rejected.
- Supabase Google is enabled; email/password, anonymous, phone and unrelated providers remain disabled. The admission hook and current active membership checks stay enabled. The optional Google hosted-domain hint is omitted so the explicitly allowlisted organizer can select their account; exact MIET enforcement remains server-side and in the database.

Production `AUTH_READY=true` was enabled only after provider configuration and genuine controlled admission checks. The deployed canonical hostname then received real organizer and owner-run MIET acceptance. Ordinary unrelated Google admission was refused in the owner-run check. See [precise release evidence](verification/video-redesign-release.md) and [acceptance boundaries](verification/video-redesign-acceptance.md).

## Future changes

Keep client credentials in the approved provider setting, never chat, screenshots, Git or `NEXT_PUBLIC_` values. Do not regenerate them just to repeat setup. Selecting a public support mailbox does not grant website administrator status; private administrator configuration also requires the non-exposed database allowlist. User-editable metadata cannot grant that role.

For a future domain change, update Google origins, Supabase site/callback allowlists and the application's canonical site URL as one verified change. OAuth/PKCE cookies are hostname-bound: a staged deployment using the canonical site setting must not be treated as an alternate-host login test. Public/signed-out staging checks precede promotion; real login is verified at the canonical hostname with rollback available.

New local checkouts retain `AUTH_READY=false` until their configuration is verified. Never bypass the admission hook, provider access, current membership, profile ownership or GFG matching-email checks to make a test pass. Google recovery/2-step actions remain with the account owner; no passwords or codes are requested in chat.
