# Campus Google sign-in setup handoff

Public support must be `gfg@miet.ac.in`. The private administrator identity must remain out of public UI and consent-support contact fields.

The prepared Google Cloud project is **GFG MIET**, project ID `nomadic-groove-512418-b7`. Billing was not enabled. Its Google Auth configuration is open in Chrome, with the app name prepared but the campus support email not yet eligible for selection.

Google's current support-email selector offers the signed-in developer account and managed Google Groups. It currently lists no managed groups and cannot select the campus mailbox. An authorized operator of that campus identity must make it eligible for this project's branding configuration. Do not substitute the private administrator email, create an unrelated group or grant broad project ownership merely to bypass the requirement.

After that account step:

1. Complete Google Auth branding with app name **GFG MIET** and campus support `gfg@miet.ac.in`. Any required policy acknowledgement must be reviewed by the account owner.
2. Use an appropriate external audience so MIET users can sign in; do not leave production access limited to manually listed test users. Request only `openid`, email and basic profile scopes.
3. Create the web OAuth client under the account owner's control. Its authorized JavaScript origin is `https://gfgmiet.vercel.app`. Its authorized redirect URI is `https://bzrgpcokupledlqlvkxn.supabase.co/auth/v1/callback`. Add a localhost origin only if needed for a controlled local test.
4. Enter the client ID and client secret directly into the gfgmiet Supabase Google provider settings. Do not send passwords, client secrets or one-time codes through chat, source control or screenshots.
5. Set Supabase's production site URL to `https://gfgmiet.vercel.app` and allow the application's exact `/auth/callback` URL. Keep email/password, anonymous, phone and unrelated providers disabled. The existing before-user-created hook stays enabled.
6. Test a real MIET identity, the explicitly allowlisted private administrator, and a rejected unrelated account. Confirm current membership and admin checks are enforced server-side. The private admin route is `/admin`; only an authenticated administrator sees its workspace link.
7. Enable `AUTH_READY=true` only when provider configuration and a controlled login have been verified, then verify the production login and real reviewed GFG flow before inviting students.

Execution check on26 October2026: Supabase public Auth settings still report Google disabled. The application return-path repair is implemented separately; real OAuth acceptance remains pending provider setup. The Google hosted-domain hint is omitted so the allowlisted private administrator can select their account; exact student-domain enforcement remains server-side and in the admission hook.

The backend's private admin email allowlist is already configured. Selecting a public support mailbox does not make that mailbox the website administrator. The two responsibilities remain separate.
