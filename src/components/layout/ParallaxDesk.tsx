"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";

export function ParallaxDesk() {
  const gridRef = useRef<HTMLDivElement>(null);
  const slowRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = usePortfolio();

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    let targetY = window.scrollY;
    let smoothY = targetY;
    let mx = 0;
    let my = 0;
    let smx = 0;
    let smy = 0;

    const onScroll = () => { targetY = window.scrollY; };
    const onMove = (event: MouseEvent) => {
      mx = (event.clientX / window.innerWidth - 0.5) * 2;
      my = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });

    const loop = () => {
      smoothY += (targetY - smoothY) * 0.075;
      smx += (mx - smx) * 0.055;
      smy += (my - smy) * 0.055;
      if (gridRef.current) gridRef.current.style.transform = `translate3d(${(smx * -8).toFixed(2)}px, ${(-smoothY * 0.05).toFixed(2)}px, 0)`;
      if (slowRef.current) slowRef.current.style.transform = `translate3d(${(smx * 16).toFixed(2)}px, ${(-smoothY * 0.13 + smy * 12).toFixed(2)}px, 0)`;
      if (midRef.current) midRef.current.style.transform = `translate3d(${(smx * -24).toFixed(2)}px, ${(-smoothY * 0.24 + smy * -16).toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div ref={gridRef} className="absolute -inset-24 will-change-transform" style={{ backgroundImage: "radial-gradient(var(--dot-grid) 1.2px, transparent 1.2px)", backgroundSize: "26px 26px" }} />
      <div className="absolute inset-y-0 left-9 hidden w-[1.5px] opacity-30 md:block" style={{ backgroundColor: "var(--vermilion)" }} />
      <div className="absolute inset-y-0 left-[41px] hidden w-px opacity-20 md:block" style={{ backgroundColor: "var(--vermilion)" }} />
      <div ref={slowRef} className="absolute inset-0 opacity-25 will-change-transform">
        <svg viewBox="0 0 120 120" className="absolute left-16 top-28 h-24 w-24" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="60" cy="20" r="7" />
          <path d="M 55 26 L 30 102 M 65 26 L 90 102" />
          <path d="M 42 66 Q 60 76 78 66" strokeDasharray="4 4" stroke="var(--cobalt)" />
        </svg>
        <svg viewBox="0 0 190 120" className="absolute right-8 top-[50vh] h-28 w-44" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 10 96 C 46 92, 68 68, 98 54" strokeDasharray="5 6" stroke="var(--vermilion)" />
          <path d="M 106 42 L 172 20 L 132 76 L 122 54 Z" />
        </svg>
      </div>
      <div ref={midRef} className="absolute inset-0 opacity-20 will-change-transform">
        <svg viewBox="0 0 120 120" className="absolute right-[16vw] top-[86vh] h-24 w-24" fill="none" stroke="var(--cobalt)" strokeWidth="1.7" strokeLinejoin="round">
          <polygon points="60,16 102,38 102,82 60,104 18,82 18,38" />
          <path d="M 18 38 L 60 60 L 102 38 M 60 60 L 60 104" />
        </svg>
      </div>
      <div className="absolute inset-0 opacity-[0.048]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")` }} />
    </div>
  );
}
