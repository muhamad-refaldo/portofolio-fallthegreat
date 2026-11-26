"use client";

import type { ReactNode } from "react";
import type { Project } from "@/data/projects";

const palettes: Record<string, { bg: string; accent: string; ink: string }> = {
  "mochi-ayu": { bg: "#F8E7C8", accent: "#E7A9A2", ink: "#1A1817" },
  "refaldo-pos": { bg: "#DDE8F8", accent: "#F2B705", ink: "#1A1817" },
  portfolio: { bg: "#FDF3D8", accent: "#2457A7", ink: "#1A1817" },
  "chess-engine": { bg: "#E8E3F8", accent: "#D94A2B", ink: "#1A1817" },
  "mochi-pos": { bg: "#F7E0D8", accent: "#2457A7", ink: "#1A1817" },
  "martabak-landing": { bg: "#F8E6B8", accent: "#D94A2B", ink: "#1A1817" },
  "coffee-landing": { bg: "#E6D7C3", accent: "#665F58", ink: "#1A1817" },
};

export function ProjectSketchArtwork({ project }: { project: Project }) {
  const palette = palettes[project.id] ?? { bg: "#F3EDE0", accent: "#D94A2B", ink: "#1A1817" };
  let motif: ReactNode;
  if (project.id.includes("chess")) {
    motif = (
      <g>
        <rect x="112" y="42" width="156" height="124" rx="6" fill="var(--card-bg)" stroke={palette.ink} strokeWidth="2.4" />
        {[0, 1, 2, 3].map((row) => [0, 1, 2, 3].map((col) => (
          <rect key={`${row}-${col}`} x={116 + col * 38} y={46 + row * 29} width="38" height="29" fill={(row + col) % 2 === 0 ? palette.accent : "transparent"} opacity="0.45" />
        )))}
        <path d="M 140 145 Q 184 112 230 86" fill="none" stroke="#D94A2B" strokeWidth="4" strokeLinecap="round" />
        <polygon points="236,82 224,82 231,94" fill="#D94A2B" />
      </g>
    );
  } else if (project.category === "ops") {
    motif = (
      <g>
        <rect x="90" y="44" width="200" height="128" rx="8" fill="var(--card-bg)" stroke={palette.ink} strokeWidth="2.4" />
        <path d="M 110 70 H 270 M 110 88 H 244 M 110 106 H 260 M 110 124 H 226" stroke={palette.ink} strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={i} x1={116 + i * 18} y1="145" x2={116 + i * 18} y2={i % 2 ? 154 : 160} stroke={palette.ink} strokeWidth="2" />
        ))}
        <circle cx="276" cy="56" r="13" fill={palette.accent} stroke={palette.ink} strokeWidth="2.4" />
      </g>
    );
  } else if (project.id.includes("coffee")) {
    motif = (
      <g>
        <path d="M 110 76 H 250 V 120 Q 250 150 220 150 H 140 Q 110 150 110 120 Z" fill="var(--card-bg)" stroke={palette.ink} strokeWidth="2.6" />
        <path d="M 250 88 Q 284 88 280 110 Q 276 128 250 124" fill="none" stroke={palette.ink} strokeWidth="2.6" />
        <path d="M 140 60 Q 154 48 168 60 M 190 56 Q 204 44 218 56" fill="none" stroke={palette.accent} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="180" cy="158" rx="84" ry="10" fill={palette.accent} opacity="0.35" />
      </g>
    );
  } else {
    motif = (
      <g>
        <rect x="76" y="42" width="228" height="130" rx="10" fill="var(--card-bg)" stroke={palette.ink} strokeWidth="2.6" />
        <path d="M 76 70 H 304" stroke={palette.ink} strokeWidth="2.4" />
        <circle cx="94" cy="56" r="4" fill="#D94A2B" /><circle cx="110" cy="56" r="4" fill="#F2B705" /><circle cx="126" cy="56" r="4" fill="#2457A7" />
        <path d="M 104 96 H 206 M 104 118 H 252 M 104 140 H 172" stroke={palette.accent} strokeWidth="5" strokeLinecap="round" opacity="0.75" />
        <rect x="238" y="94" width="48" height="54" rx="6" fill={palette.accent} opacity="0.4" stroke={palette.ink} strokeWidth="2" />
      </g>
    );
  }

  return (
    <svg viewBox="0 0 380 215" className="h-full w-full" role="img" aria-label={`Illustration for ${project.title.en}`}>
      <rect width="380" height="215" fill={palette.bg} />
      <path d="M 44 30 L 336 26 M 48 188 L 332 190" stroke={palette.ink} strokeWidth="1.6" strokeDasharray="7 7" opacity="0.45" />
      {motif}
      <text x="22" y="206" fontFamily="Caveat, cursive" fontSize="21" fontWeight="700" fill={palette.ink}>
        {project.num} · {project.year}
      </text>
    </svg>
  );
}
