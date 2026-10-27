"use client";
import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  getInterfaceSoundsEnabled,
  setInterfaceSoundsEnabled,
  playInterfaceSound,
} from "@/lib/interface-sounds";
function subscribe(notify: () => void) {
  window.addEventListener("interface-sounds", notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener("interface-sounds", notify);
    window.removeEventListener("storage", notify);
  };
}
export function SoundToggle() {
  const enabled = useSyncExternalStore(
    subscribe,
    getInterfaceSoundsEnabled,
    () => false,
  );
  return (
    <div className="sound-preference">
      <button
        className="button secondary"
        aria-label="Interface sounds"
        aria-pressed={enabled}
        onClick={() => {
          setInterfaceSoundsEnabled(!enabled);
          window.dispatchEvent(new Event("interface-sounds"));
          if (!enabled) playInterfaceSound("select");
        }}
      >
        {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}Interface
        sounds <span>{enabled ? "On" : "Off"}</span>
      </button>
      <small>
        Quiet, original cues. Off by default; stored only in this browser.
      </small>
    </div>
  );
}
