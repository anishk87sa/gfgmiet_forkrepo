"use client";
import { useState } from "react";
import { Pause, Play, UserRound } from "lucide-react";
import { teamSlots } from "@/content/team";
export function TeamRow({ kind }: { kind: "core" | "volunteers" }) {
  const [paused, setPaused] = useState(false);
  const name = kind === "core" ? "core team" : "volunteers";
  const cards = (duplicate = false) =>
    teamSlots.map((s) => (
      <div className="team-card" key={`${duplicate}-${s.id}`}>
        <div className={`portrait-placeholder portrait-${s.id}`}>
          <span className="portrait-number">0{s.id}</span>
          <UserRound size={100} strokeWidth={0.7} />
          <span className="portrait-code">{"< community />"}</span>
        </div>
        <div className="team-card-caption">
          <strong>Member details coming soon</strong>
          <span>{kind === "core" ? "CORE TEAM" : "VOLUNTEERS"}</span>
        </div>
      </div>
    ));
  return (
    <div className="team-section">
      <div className="team-row-header">
        <div>
          <h2>{kind === "core" ? "Core team" : "Volunteers"}</h2>
          <p>
            {kind === "core"
              ? "The people shaping our next chapter."
              : "The energy behind every little detail."}
          </p>
        </div>
        <button
          className="icon-button"
          aria-label={`${paused ? "Resume" : "Pause"} ${name}`}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      </div>
      <div
        className={`team-track ${paused ? "is-paused" : ""}`}
        role="region"
        aria-label={`${name} preview cards`}
        tabIndex={0}
      >
        <div className="team-belt">
          <div className="team-group">{cards()}</div>
          <div className="team-group duplicate" aria-hidden="true">
            {cards(true)}
          </div>
        </div>
      </div>
      <p className="team-note">
        Portraits and names will be added soon. These cards are preview slots.
      </p>
    </div>
  );
}
