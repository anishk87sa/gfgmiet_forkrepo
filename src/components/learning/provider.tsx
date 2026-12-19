"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  emptyLearning,
  readLocalLearning,
  writeLocalLearning,
} from "@/lib/learning/local-state";
import type { LearningState } from "@/lib/learning/types";
type Value = {
  state: LearningState;
  ready: boolean;
  authenticated: boolean;
  pending: boolean;
  message: string;
  local: LearningState;
  change: (
    kind: "progress" | "bookmarks",
    id: string,
    value: boolean,
  ) => Promise<void>;
  importLocal: () => Promise<void>;
};
const Context = createContext<Value | null>(null);
export function LearningProvider({
  children,
  browserOnly = false,
}: {
  children: React.ReactNode;
  browserOnly?: boolean;
}) {
  const [state, setState] = useState<LearningState>(emptyLearning),
    [local, setLocal] = useState<LearningState>(emptyLearning),
    [ready, setReady] = useState(false),
    [authenticated, setAuthenticated] = useState(false),
    [pending, setPending] = useState(false),
    [message, setMessage] = useState("Loading your learning preferences…");
  const revision = useRef(0),
    busy = useRef(false),
    recheckQueued = useRef(false),
    reload = useRef<() => void>(() => {}),
    alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    const controller = new AbortController();
    async function load() {
      const version = ++revision.current;
      setReady(false);
      setState(emptyLearning());
      setMessage("Checking your saved learning…");
      if (busy.current) {
        recheckQueued.current = true;
        return;
      }
      recheckQueued.current = false;
      try {
        if (browserOnly) {
          const browser = readLocalLearning(localStorage);
          setState(browser);
          setLocal(browser);
          setReady(true);
          setMessage("Saved learning stays in this browser.");
          return;
        }
        const r = await fetch("/api/learning/state", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!r.ok) throw new Error();
        const data = await r.json();
        if (!alive.current || version !== revision.current) return;
        let browser = emptyLearning();
        try {
          browser = readLocalLearning(localStorage);
        } catch {}
        setLocal(browser);
        setAuthenticated(data.authenticated === true);
        setState(data.authenticated ? data.state : browser);
        setReady(true);
        setMessage(
          data.authenticated
            ? "Account learning"
            : "Learning stays in this browser until you choose to import it.",
        );
      } catch {
        if (
          alive.current &&
          !controller.signal.aborted &&
          version === revision.current
        ) {
          setReady(false);
          setState(emptyLearning());
          setMessage(
            browserOnly
              ? "Browser storage is unavailable. You can still explore every lesson."
              : "Learning preferences are unavailable. Reload to retry; your saved data is retained.",
          );
        }
      }
    }
    reload.current = () => {
      void load();
    };
    void load();
    const visible = () => {
      if (document.visibilityState === "visible") void load();
    };
    window.addEventListener("pageshow", load);
    window.addEventListener("storage", load);
    document.addEventListener("visibilitychange", visible);
    return () => {
      alive.current = false;
      reload.current = () => {};
      controller.abort();
      window.removeEventListener("pageshow", load);
      window.removeEventListener("storage", load);
      document.removeEventListener("visibilitychange", visible);
    };
  }, [browserOnly]);
  async function mutate(
    path: string,
    body: unknown,
    next: LearningState,
    importing = false,
  ) {
    if (!ready || busy.current) return;
    busy.current = true;
    setPending(true);
    const version = ++revision.current;
    const previous = state;
    setState(next);
    try {
      if (authenticated) {
        const r = await fetch(`/api/learning/${path}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
          cache: "no-store",
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.message || "Could not save. Retry.");
        if (!alive.current || version !== revision.current) return;
        setState(data.state);
        setMessage("Saved to your account.");
        if (importing) {
          try {
            writeLocalLearning(localStorage, emptyLearning());
            setLocal(emptyLearning());
          } catch {
            setMessage(
              "Saved to your account. Browser storage could not be cleared.",
            );
          }
        }
      } else {
        writeLocalLearning(localStorage, next);
        setLocal(next);
        setMessage("Saved in this browser.");
      }
    } catch (e) {
      if (alive.current && version === revision.current) {
        setState(previous);
        setMessage(
          authenticated
            ? e instanceof Error
              ? e.message
              : "Could not save. Retry."
            : "Browser storage is unavailable. You can still explore every lesson; this change was not saved.",
        );
      }
    } finally {
      busy.current = false;
      if (alive.current) {
        setPending(false);
        if (recheckQueued.current) reload.current();
      }
    }
  }
  const change = (
    kind: "progress" | "bookmarks",
    id: string,
    value: boolean,
  ) => {
    const key = kind === "progress" ? "completedIds" : "bookmarkIds";
    const next = {
      ...state,
      [key]: value
        ? [...new Set([...state[key], id])]
        : state[key].filter((x) => x !== id),
    };
    return mutate(
      kind,
      kind === "progress"
        ? { milestoneId: id, completed: value }
        : { resourceId: id, saved: value },
      next,
    );
  };
  const importLocal = () => mutate("import", local, state, true);
  return (
    <Context.Provider
      value={{
        state,
        local,
        ready,
        authenticated,
        pending,
        message,
        change,
        importLocal,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useLearning() {
  const value = useContext(Context);
  if (!value) throw new Error("Learning widgets need their provider.");
  return value;
}
export function LearningStatus() {
  const l = useLearning();
  return (
    <div className="learning-status">
      <span className="badge neutral">
        {l.authenticated ? "Account learning" : "Browser learning"}
      </span>
      <p role="status" aria-live="polite">
        {l.message}
      </p>
      {l.authenticated &&
        l.local.completedIds.length + l.local.bookmarkIds.length > 0 && (
          <button
            className="button secondary"
            disabled={!l.ready || l.pending}
            onClick={() => void l.importLocal()}
          >
            Import this browser’s saved learning
          </button>
        )}
    </div>
  );
}
