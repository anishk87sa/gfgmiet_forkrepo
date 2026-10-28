"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import type { WorkspaceData } from "@/lib/workspace-types";
import type { SyncResult } from "@/lib/gfg/contracts";
export function connectionLabel(link: WorkspaceData["link"], unavailable=false) {
  return unavailable ? "Connection unavailable" : link?.status === "approved" &&
    link.control_verified &&
    link.email_verified
    ? "GFG connected"
    : link?.status === "rejected"
      ? "GFG review not approved"
      : link
        ? "GFG review pending"
        : "Connect GFG";
}
function time(value: string) {
  return (
    new Date(value).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    }) + " IST"
  );
}
function SyncButton({
  initial,
  profile,
}: {
  initial: SyncResult;
  profile: boolean;
}) {
  const [result, setResult] = useState(initial),
    [pending, setPending] = useState(false),
    [ready, setReady] = useState(
      () =>
        !initial.nextAllowedAt ||
        Date.now() >= Date.parse(initial.nextAllowedAt),
    ),
    busy = useRef(false),
    controller = useRef<AbortController | null>(null),
    router = useRouter();
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (!result.nextAllowedAt) return;
    const timer = setTimeout(
      () => setReady(true),
      Math.max(0, Date.parse(result.nextAllowedAt) - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [result.nextAllowedAt]);
  return (
    <div className="sync-control">
      <form
        action="/api/gfg/refresh"
        method="post"
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy.current) return;
          busy.current = true;
          setPending(true);
          controller.current = new AbortController();
          try {
            const response = await fetch("/api/gfg/refresh", {
              method: "POST",
              headers: { Accept: "application/json" },
              signal: controller.current.signal,
            });
            const next = await response.json();
            if (
              !["updated", "cooldown", "unavailable", "blocked"].includes(
                next.status,
              )
            )
              throw new Error();
            setResult(next);
            setReady(
              !next.nextAllowedAt ||
                Date.now() >= Date.parse(next.nextAllowedAt),
            );
            if (next.status === "updated") router.refresh();
          } catch (e) {
            if (!(e instanceof Error && e.name === "AbortError"))
              setResult({
                ...result,
                status: "unavailable",
                message:
                  "Could not refresh now. Your saved progress is still available.",
              });
          } finally {
            busy.current = false;
            setPending(false);
          }
        }}
      >
        <input
          type="hidden"
          name="returnTo"
          value={profile ? "/profile" : "/dashboard"}
        />
        <button
          className="button secondary small"
          disabled={pending || !ready}
          aria-describedby="gfg-sync-outcome"
        >
          <RefreshCw size={15} className={pending ? "sync-spinning" : ""} />
          {pending
            ? "Refreshing…"
            : !ready
              ? "Refresh cooldown"
              : "Refresh GFG"}
        </button>
      </form>
      <p id="gfg-sync-outcome" role="status">
        {result.status === "updated" || result.status === "unavailable"
          ? result.message
          : result.nextAllowedAt && !ready
            ? `Available after ${time(result.nextAllowedAt)}`
            : result.message}
      </p>
    </div>
  );
}
export function ConnectionPanel({
  data,
  profile,
  preview,
  onManage,
}: {
  data: WorkspaceData;
  profile: boolean;
  preview: boolean;
  onManage: () => void;
}) {
  const { link, stats } = data,
    unavailable=!link&&data.dataError,
    verified =
      link?.status === "approved" &&
      link.control_verified &&
      link.email_verified;
  return (
    <section className="workspace-panel connection-panel">
      <div className="panel-heading">
        <div>
          <span className="micro-label">YOUR PRACTICE CONNECTION</span>
          <h2>Your GFG profile</h2>
        </div>
        <span className={`connection-dot ${verified ? "verified" : ""}`} />
      </div>
      <div className="connection-handle">
        <span className="connection-mark">
          <Code2 size={25} />
        </span>
        <div>
          <strong>{unavailable?"Connection unavailable":link ? `@${link.username}` : "Make it yours."}</strong>
          <span>
            {unavailable ? "Your saved verification has not been reset. Retry shortly." : verified
              ? "Profile connection verified"
              : link?.status === "rejected"
                ? "Review not approved"
                : link
                  ? "Organizer review pending"
                  : "No GFG account linked"}
          </span>
        </div>
      </div>
      {!unavailable && <div className="connection-checks">
        <span>
          <ShieldCheck size={14} />
          {link?.control_verified
            ? "Profile control verified"
            : "Profile control check pending"}
        </span>
        <span>
          <CheckCircle2 size={14} />
          {link?.email_verified
            ? "Matching email verified"
            : "Matching email check pending"}
        </span>
      </div>}
      {stats && (
        <div className="snapshot-provenance">
          <span className="pill neutral">
            {stats.source === "verified_import"
              ? "Verified import"
              : "Saved GFG snapshot"}
          </span>
          <span>
            {stats.source === "verified_import" ? "Reviewed" : "Fetched"}:{" "}
            {time(stats.fetched_at)}
          </span>
        </div>
      )}
      {stats?.status === "stale" && (
        <p className="sync-warning">
          {stats.last_error ||
            "Your last good snapshot is shown while refresh is unavailable."}
        </p>
      )}
      {verified &&
        !preview &&
        (data.sync.status === "blocked" ? (
          <p className="quiet-note">
            Update your saved stats with an organizer-reviewed import.
          </p>
        ) : (
          <SyncButton
            key={data.sync.lastSyncedAt || "first"}
            initial={data.sync}
            profile={profile}
          />
        ))}
      {preview && (
        <p className="quiet-note">Sample snapshot · development only</p>
      )}
      <button className="panel-action" onClick={onManage}>
        Manage GFG connection <ArrowRight size={15} />
      </button>
      {verified && (
        <Link
          href={preview ? "/join" : "/settings#gfg-import"}
          className="panel-action"
        >
          Import a profile update <ArrowUpRight size={15} />
        </Link>
      )}
    </section>
  );
}
