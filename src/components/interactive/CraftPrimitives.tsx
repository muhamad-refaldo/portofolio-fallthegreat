"use client";

import { useEffect, useRef, type ReactNode } from "react";

type TapeColor = "ochre" | "vermilion" | "cobalt";

function tapeFill(color: TapeColor): string {
  if (color === "vermilion") return "var(--tape-vermilion)";
  if (color === "cobalt") return "var(--tape-cobalt)";
  return "var(--tape-ochre)";
}

export function WashiTape({ color = "ochre", className = "" }: { color?: TapeColor; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-6 w-24 select-none ${className}`}
      style={{
        backgroundColor: tapeFill(color),
        clipPath: "polygon(3% 0%, 97% 2%, 100% 35%, 97% 72%, 100% 100%, 2% 98%, 0% 65%, 3% 28%)",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    />
  );
}

export function BrassPushPin({ color = "var(--vermilion)", className = "" }: { color?: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex h-5 w-5 items-center justify-center rounded-full border-2 shadow-[2px_3px_0_rgba(26,24,23,0.45)] ${className}`}
      style={{ backgroundColor: color, borderColor: "#1A1817" }}
    >
      <span className="-translate-x-0.5 -translate-y-0.5 h-1.5 w-1.5 rounded-full bg-white/75" />
    </div>
  );
}

export function WaxSealBadge({ text, color = "var(--vermilion)", className = "" }: { text: string; color?: string; className?: string }) {
  return (
    <div
      className={`flex h-11 w-11 select-none items-center justify-center rounded-full font-serif text-xs font-bold italic text-[#FAF6EE] shadow-[2px_3px_0_rgba(26,24,23,0.45)] ${className}`}
      style={{
        backgroundColor: color,
        border: "2px solid #1A1817",
        borderRadius: "48% 52% 46% 54% / 53% 47% 53% 47%",
      }}
      aria-hidden="true"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-[#FAF6EE]/65">
        {text}
      </span>
    </div>
  );
}

export function SquiggleUnderline({ active = false, className = "" }: { active?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 120 12" preserveAspectRatio="none" className={`h-2.5 w-full overflow-visible ${className}`} fill="none" aria-hidden="true">
      <path
        d="M 2 7 Q 16 2, 30 7 T 58 7 T 86 7 T 118 6"
        stroke="var(--vermilion)"
        strokeWidth="2.6"
        strokeLinecap="round"
        style={{
          strokeDasharray: 140,
          strokeDashoffset: active ? 0 : 140,
          transition: "stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </svg>
  );
}


export function StampPop({ token, tone = "var(--vermilion)" }: { token: number; tone?: string }) {
  if (!token) return null;
  const rays = [
    { dx: "-30px", dy: "-12px", rot: "-40deg" },
    { dx: "28px", dy: "-14px", rot: "35deg" },
    { dx: "-22px", dy: "22px", rot: "-25deg" },
    { dx: "26px", dy: "20px", rot: "30deg" },
  ];
  return (
    <span key={token} className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible" aria-hidden="true">
      <span className="animate-sparkle-out absolute font-hand text-lg font-bold" style={{ color: tone, ["--dx" as string]: "0px", ["--dy" as string]: "0px", ["--rot" as string]: "-8deg" }}>✦</span>
      {rays.map((ray, index) => (
        <span key={index} className="animate-sparkle-out absolute font-hand text-base font-bold" style={{ color: tone, ["--dx" as string]: ray.dx, ["--dy" as string]: ray.dy, ["--rot" as string]: ray.rot }}>✎</span>
      ))}
    </span>
  );
}

export function PaperReveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal-paper ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
