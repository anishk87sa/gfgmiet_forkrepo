"use client";
import { useRef, useState } from "react";
import { Upload, Download, ShieldCheck } from "lucide-react";
import type { ImportStatus } from "@/lib/gfg/imports";
export function ImportPanel({
  username,
  verified,
  status,
  unavailable = false,
}: {
  username: string;
  verified: boolean;
  status: ImportStatus | null;
  unavailable?: boolean;
}) {
  const [file, setFile] = useState<File | null>(null),
    [consent, setConsent] = useState(false),
    [pending, setPending] = useState(false),
    [outcome, setOutcome] = useState(""),
    busy = useRef(false);
  return (
    <section className="content-panel" id="gfg-import">
      <span className="square-icon">
        <Upload size={24} />
      </span>
      <h2>Bring your GFG progress.</h2>
      <p>
        Submit a complete snapshot prepared from your own GFG profile. An
        organizer checks the score, solved count and complete problem list
        before it is published as a <strong>Verified import</strong>. Ask the
        campus body if you need help preparing the file.
      </p>
      <p className="quiet-note">
        Only username, score, solved and problems belong in this file. Never
        include email, passwords, cookies or private account exports. Each
        problem needs slug, title and difficulty.
      </p>
      <button
        type="button"
        className="text-link import-template"
        onClick={() => {
          const blob = new Blob(
              [
                JSON.stringify(
                  { username, score: 0, solved: 0, problems: [] },
                  null,
                  2,
                ),
              ],
              { type: "application/json" },
            ),
            url = URL.createObjectURL(blob),
            a = document.createElement("a");
          a.href = url;
          a.download = "gfg-profile-template.json";
          a.click();
          URL.revokeObjectURL(url);
        }}
      >
        <Download size={16} />
        Download empty JSON template
      </button>
      {status && (
        <div className="notice" role="status">
          Latest import: <strong>{status.status}</strong>
          {status.reason && <p>{status.reason}</p>}
        </div>
      )}
      {unavailable && (
        <div className="notice">
          The import service is temporarily unavailable. Your saved progress is retained. Retry shortly.
        </div>
      )}
      {!verified && !unavailable && (
        <div className="notice">
          Complete profile control and matching-email verification before
          submitting an import.
        </div>
      )}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy.current || !file || !consent) return;
          busy.current = true;
          setPending(true);
          setOutcome("");
          try {
            if (file.size > 3 * 1024 * 1024)
              throw new Error("The JSON file must be smaller than 3MiB.");
            let snapshot;
            try {
              snapshot = JSON.parse(await file.text());
            } catch {
              throw new Error("Choose a valid JSON snapshot file.");
            }
            const response = await fetch("/api/gfg/import", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({ snapshot, consent }),
            });
            const result = await response.json();
            setOutcome(
              result.message ||
                "The import could not be submitted. Please retry.",
            );
          } catch (e) {
            setOutcome(
              e instanceof Error ? e.message : "Could not submit this import.",
            );
          } finally {
            busy.current = false;
            setPending(false);
          }
        }}
      >
        <label htmlFor="gfg-import-file">
          Prepared snapshot JSON (maximum 3MiB)
        </label>
        <input
          id="gfg-import-file"
          type="file"
          accept="application/json,.json"
          disabled={!verified || unavailable || pending}
          required
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            disabled={!verified || unavailable || pending}
            required
          />
          I allow organizers to review this snapshot against my GFG profile.
        </label>
        <button
          className="button"
          disabled={!verified || unavailable || pending}
        >
          <ShieldCheck size={17} />
          {pending ? "Submitting…" : "Submit for review"}
        </button>
        <p role="status" className="import-outcome">
          {outcome}
        </p>
      </form>
      <small className="quiet-note">
        Submissions are limited to once every 30 minutes. Pending files expire
        after 48 hours. Only approved data affects rankings.
      </small>
    </section>
  );
}
