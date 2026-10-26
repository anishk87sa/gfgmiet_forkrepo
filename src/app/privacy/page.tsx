export const metadata = { title: "Privacy" };
export default function Page() {
  return (
    <main id="main" className="container page-main">
      <article className="prose">
        <span className="eyebrow">CLEAR BY DESIGN</span>
        <h1>Your data. Your choice.</h1>
        <p>
          GeeksforGeeks Campus Body MIET uses college Google sign-in to verify
          control of a @miet.ac.in mailbox. Basic identity information and
          membership settings are stored in Supabase. Verification of a mailbox
          does not independently prove current enrollment.
        </p>
        <h2>What we keep</h2>
        <p>
          Your display name, internal account ID, membership settings and, if
          you link GFG, your profile username, available public practice
          statistics and solved-problem references. Verification decisions
          record the reviewer, method and time. We never request your GFG
          password, cookies or one-time codes, and do not accept account
          screenshots as uploads.
        </p>
        <h2>What becomes public</h2>
        <p>
          When you choose public leaderboard visibility and your linking is
          approved, your display name, GFG username, score, solved total, rank
          and last-update time can appear publicly. College email addresses,
          internal account IDs and review records are not included. Visibility
          is off by default.
        </p>
        <h2>Control your membership</h2>
        <p>
          Use Settings to change your display name, hide your public ranking or
          delete your website membership. Deletion removes website membership
          and linked practice records; it does not delete your college Google
          account or GFG account. Locally saved resource bookmarks stay in your
          browser until you clear them.
        </p>
        <h2>Service providers and limitations</h2>
        <p>
          The website uses Vercel for hosting, Supabase for authentication/data
          and Google for sign-in. Their services may process technical access
          logs. GFG practice information is obtained only through an available
          permitted source; availability and refresh times are shown honestly.
          Free service limits can temporarily affect member features.
        </p>
        <h2>Questions and support</h2>
        <p>
          Contact the campus body at{" "}
          <a href="mailto:gfg.campus.body.miet@gmail.com">gfg.campus.body.miet@gmail.com</a> for membership and
          privacy questions.
        </p>
        <h2>Public pages</h2>
        <p>
          Events, team previews and learning resources are available without an
          account. This website does not use advertising trackers or sell
          student information. Last updated: 22 October 2026.
        </p>
      </article>
    </main>
  );
}
