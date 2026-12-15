"use client";

import { useMemo, useState } from "react";

type Mode = "All" | "Type" | "Year" | "Role";

const TYPES = ["Web", "Mobile", "Brand", "Data"];
const YEARS = ["2023", "2024", "2025", "2026"];
const ROLES = ["Design", "Code", "Both"];
const PALETTES: Record<Exclude<Mode, "All">, { labels: string[]; colors: string[] }> = {
  Type: { labels: TYPES, colors: ["#6b57ff", "#111114", "#e0457b", "#1f9d8a"] },
  Year: { labels: YEARS, colors: ["#9d93ff", "#6b57ff", "#3b2fb5", "#111114"] },
  Role: { labels: ROLES, colors: ["#e0457b", "#1f9d8a", "#6b57ff"] },
};

const TOTAL = 96;
const BASE = "#5f5d68";

// Deterministic placeholder data: one square per placeholder project.
const records = Array.from({ length: TOTAL }, (_, i) => ({
  type: i % TYPES.length,
  year: Math.floor((i * 7) / 24) % YEARS.length,
  role: (i * 5 + 1) % ROLES.length,
}));

export default function ProjectMatrix() {
  const [mode, setMode] = useState<Mode>("All");

  const { order, counts } = useMemo(() => {
    if (mode === "All") return { order: records.map((_, i) => i), counts: [] as number[] };
    const key = mode.toLowerCase() as "type" | "year" | "role";
    const labels = PALETTES[mode as Exclude<Mode, "All">].labels;
    const counts = labels.map((_, g) => records.filter((r) => r[key] === g).length);
    const order = records
      .map((r, i) => ({ g: r[key], i }))
      .sort((a, b) => a.g - b.g || a.i - b.i)
      .map((x) => x.i);
    return { order, counts };
  }, [mode]);

  const palette = mode === "All" ? null : PALETTES[mode];
  const key = mode.toLowerCase() as "type" | "year" | "role";

  return (
    <div>
      <div className="matrix-head">
        <h3>Project matrix, one square per placeholder project</h3>
        <div className="seg" role="group" aria-label="Group projects by">
          {(["All", "Type", "Year", "Role"] as Mode[]).map((m) => (
            <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="matrix" role="img" aria-label={`${TOTAL} placeholder projects grouped by ${mode}`}>
        {order.map((idx) => (
          <div
            key={idx}
            className="cell"
            style={{ background: palette ? palette.colors[records[idx][key as "type" | "year" | "role"]] : BASE }}
          />
        ))}
      </div>

      <div className="legend" aria-live="polite">
        {palette &&
          palette.labels.map((label, g) => (
            <span key={label}>
              <i style={{ background: palette.colors[g] }} />
              {label} ({counts[g]})
            </span>
          ))}
      </div>

      <p className="caption">
        <span className="fig">Fig. 01</span>
        <br />
        Placeholder matrix of {TOTAL} projects; select a grouping above to regroup and recolor.
        <br />
        <span className="source">Source: placeholder data, n = {TOTAL}</span>
      </p>
    </div>
  );
}
