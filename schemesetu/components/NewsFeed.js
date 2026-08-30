"use client";

import { useState } from "react";
import { SECTORS, founderNews } from "@/lib/data/community";

export default function NewsFeed() {
  const [activeSector, setActiveSector] = useState("All");

  const visible =
    activeSector === "All" ? founderNews : founderNews.filter((n) => n.sector === activeSector);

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

      <div className="news-list">
        {visible.length === 0 && (
          <p className="empty-state">No stories for this sector yet — check back soon.</p>
        )}
        {visible.map((n) => (
          <div className="news-card" key={n.id}>
            <div className="news-meta">
              <span className="news-sector-tag">{n.sector}</span>
              <span>{n.source}</span>
              <span>·</span>
              <span>{n.time}</span>
            </div>
            <h3>{n.title}</h3>
            <p>{n.summary}</p>
          </div>
        ))}
      </div>
    </>
  );
}