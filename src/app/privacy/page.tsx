export const metadata = { title: "Privacy" };

export default function Page() {
  return (
    <main id="main" className="container page-main">
      <article className="prose">
        <h1>Privacy</h1>
        <h2>Learning preferences</h2>
        <p>
          This site saves your resource bookmarks and roadmap progress in your
          browser. To reset them, clear this site’s data in your browser settings.
        </p>
        <h2>Previously registered accounts</h2>
        <p>
          The site no longer offers accounts. To ask about records from a
          previous account or request deletion, email the campus body at{" "}
          <a href="mailto:gfg.campus.body.miet@gmail.com">
            gfg.campus.body.miet@gmail.com
          </a>.
        </p>
        <h2>Hosting and external sites</h2>
        <p>
          Vercel hosts this site and may process technical access logs. External
          learning providers have their own privacy policies.
        </p>
      </article>
    </main>
  );
}
