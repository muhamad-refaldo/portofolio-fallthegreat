"use client";

import { useEffect, useRef, useState } from "react";

type Tier = "exploring" | "working" | "regular" | "daily";

const widths: Record<Tier, number> = { exploring: 52, working: 64, regular: 76, daily: 88 };

export function HandCrosshatchedMeter({ tier, colorVar, label, levelLabel }: { tier: Tier; colorVar: string; label: string; levelLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} role="img" aria-label={`${label}: ${levelLabel}`}>
      <div className="mb-1 flex items-center justify-between font-hand text-base font-bold">
        <span style={{ color: "var(--graphite)" }}>{label}</span>
        <span style={{ color: colorVar }}>{levelLabel}</span>
      </div>
      <div className="h-4 w-full overflow-hidden rounded-full border-2 p-0.5" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: filled ? `${widths[tier]}%` : "0%",
            background: `repeating-linear-gradient(-45deg, ${colorVar}, ${colorVar} 6px, rgba(26,24,23,0.2) 6px, rgba(26,24,23,0.2) 9px)`,
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
