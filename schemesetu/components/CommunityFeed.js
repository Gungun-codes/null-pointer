"use client";

import { useState } from "react";
import { SECTORS, communityMembers } from "@/lib/data/community";

export default function CommunityFeed() {
  const [activeSector, setActiveSector] = useState("All");

  const visible =
    activeSector === "All"
      ? communityMembers
      : communityMembers.filter((m) => m.sector === activeSector);

  return (
    <>
      <div className="filter-row">
        <button
          type="button"
          className={`filter-chip ${activeSector === "All" ? "active" : ""}`}
          onClick={() => setActiveSector("All")}
        >
          All
        </button>
        {SECTORS.map((s) => (
          <button
            key={s}
            type="button"
            className={`filter-chip ${activeSector === s ? "active" : ""}`}
            onClick={() => setActiveSector(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="community-grid">
        {visible.length === 0 && (
          <p className="empty-state">No founders in this sector yet — check back soon.</p>
        )}
        {visible.map((m) => (
          <div className="community-card" key={m.id}>
            <div className="avatar">{m.name.charAt(0)}</div>
            <h3>{m.name}</h3>
            <p className="role">{m.role}</p>
            <p className="bio">{m.bio}</p>
            <span className="news-sector-tag">{m.sector}</span>
          </div>
        ))}
      </div>
    </>
  );
}