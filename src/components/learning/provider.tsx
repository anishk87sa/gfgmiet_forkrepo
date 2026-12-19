"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  emptyLearning,
  readLocalLearning,
  writeLocalLearning,
} from "@/lib/learning/local-state";
import type { LearningState } from "@/lib/learning/types";

type LearningContextValue = {
  state: LearningState;
  ready: boolean;
  message: string;
  change: (kind: "progress" | "bookmarks", id: string, value: boolean) => void;
};

const LearningContext = createContext<LearningContextValue | null>(null);
const storageUnavailable =
  "Browser storage is unavailable. You can still explore every lesson.";

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LearningState>(emptyLearning);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("Loading your saved learning…");

  useEffect(() => {
    function load() {
      try {
        setState(readLocalLearning(localStorage));
        setReady(true);
        setMessage("Saved learning stays in this browser.");
      } catch {
        setReady(false);
        setMessage(storageUnavailable);
      }
    }
    load();
    window.addEventListener("storage", load);
    window.addEventListener("pageshow", load);
    return () => {
      window.removeEventListener("storage", load);
      window.removeEventListener("pageshow", load);
    };
  }, []);

  function change(kind: "progress" | "bookmarks", id: string, value: boolean) {
    if (!ready) return;
    try {
      const current = readLocalLearning(localStorage);
      const key = kind === "progress" ? "completedIds" : "bookmarkIds";
      const next = {
        ...current,
        [key]: value
          ? [...new Set([...current[key], id])]
          : current[key].filter((savedId) => savedId !== id),
      };
      writeLocalLearning(localStorage, next);
      setState(next);
      setMessage("Saved in this browser.");
    } catch {
      setMessage(storageUnavailable);
    }
  }

  return (
    <LearningContext.Provider value={{ state, ready, message, change }}>
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const learning = useContext(LearningContext);
  if (!learning) throw new Error("Learning widgets need their provider.");
  return learning;
}

export function LearningStatus() {
  const { message } = useLearning();
  return (
    <div className="learning-status">
      <p role="status" aria-live="polite">{message}</p>
    </div>
  );
}
