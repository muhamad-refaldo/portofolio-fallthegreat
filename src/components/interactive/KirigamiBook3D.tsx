"use client";

import { useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { useWibClock } from "@/hooks/useWibClock";
import { playStudioSound } from "@/lib/audio";
import { WashiTape, WaxSealBadge } from "./CraftPrimitives";

export function KirigamiBook3D() {
  const { dictionary, theme, soundOn } = usePortfolio();
  const copy = dictionary.hero;
  const wibTime = useWibClock();
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 8, ry: -6 });

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const interactive = event.pointerType === "mouse" || event.buttons !== 0;
    if (!interactive) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, button, a, textarea, select")) return;
    const rect = stageRef.current.getBoundingClientRect();
    setTilt({
      rx: (0.5 - (event.clientY - rect.top) / rect.height) * 20 + (opened ? 8 : 0),
      ry: ((event.clientX - rect.left) / rect.width - 0.5) * 22,
    });
  };

  const endTilt = () => {
    setTilt({ rx: opened ? 10 : 0, ry: opened ? -5 : 0 });
  };

  return (
    <div className="flex flex-col items-center">
      <div ref={stageRef} onPointerMove={onMove} onPointerLeave={endTilt}
        onPointerUp={endTilt}
        onPointerCancel={endTilt} className="relative h-[470px] w-full max-w-[390px] select-none sm:h-[495px]" style={{ perspective: "1350px" }}>
        <div className="relative h-full w-full will-change-transform" style={{ transformStyle: "preserve-3d", transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${(tilt.ry + (flipped ? 180 : 0)).toFixed(2)}deg)`, transition: "transform 420ms cubic-bezier(0.22,1,0.36,1)" }}>
          <div className="sketch-card absolute inset-0 flex flex-col justify-between overflow-visible bg-[var(--card-bg)] p-5 sm:p-6" style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}>
            <WashiTape color="ochre" className="-top-3 left-1/2 z-30 -translate-x-1/2 -rotate-2" />
            <div className="flex items-center justify-between border-b-2 border-dashed pb-2.5" style={{ borderColor: "var(--border-soft)" }}>
              <span className="font-hand text-lg font-bold" style={{ color: "var(--vermilion)" }}>{copy.popupStageTag}</span>
              <span className="rounded-full border-2 px-2 py-0.5 text-[10px] font-bold" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>{opened ? "3D OPEN" : "FLAT"}</span>
            </div>

            <div className="relative my-auto flex h-[275px] items-center justify-center rounded-2xl border-2 border-dashed" style={{ borderColor: "var(--border-soft)", backgroundColor: "var(--paper-alt)", transformStyle: "preserve-3d" }}>
              <div className="pointer-events-none absolute inset-x-4 top-1/2 h-0.5 border-t-2 border-dashed opacity-40" style={{ borderColor: "var(--ink)" }} />
              <div className="pointer-events-none absolute inset-x-8 top-4 flex justify-center transition-all duration-700" style={{ transformOrigin: "50% 100%", transform: opened ? "translateZ(26px) rotateX(-12deg) translateY(-4px)" : "translateZ(2px) scale(0.95)" }}>
                <svg viewBox="0 0 240 120" className="h-28 w-56" fill="none">
                  <path d="M 24 114 A 96 96 0 0 1 216 114 Z" fill="var(--ochre-soft)" stroke="var(--ink)" strokeWidth="2.4" />
                  <path d="M 30 56 Q 38 42 54 46 Q 64 34 80 46 Q 92 46 92 58 Z" fill="var(--card-bg)" stroke="var(--ink)" strokeWidth="2" />
                </svg>
              </div>
              <div className="pointer-events-none relative z-20 transition-all duration-700" style={{ transformOrigin: "50% 85%", transform: opened ? "translateZ(56px) rotateX(-10deg) translateY(8px)" : "translateZ(8px)" }}>
                <svg viewBox="0 0 250 180" className="h-44 w-60" fill="none">
                  <rect x="44" y="34" width="144" height="94" rx="10" fill="var(--card-bg)" stroke="var(--ink)" strokeWidth="2.8" />
                  <rect x="54" y="44" width="124" height="74" rx="6" fill="var(--cobalt-soft)" stroke="var(--ink)" strokeWidth="2" />
                  <path d="M 66 84 H 146" stroke="var(--vermilion)" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M 66 96 H 122" stroke="var(--cobalt)" strokeWidth="3" strokeLinecap="round" />
                  <polygon points="32,128 200,128 216,154 16,154" fill="var(--paper-alt)" stroke="var(--ink)" strokeWidth="2.8" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="pointer-events-none absolute -right-3 top-0 z-30 transition-all duration-700 sm:-right-6" style={{ transform: opened ? "translateZ(84px) rotate(7deg)" : "translateZ(18px) rotate(2deg)" }}>
                <div className="border-2 px-3.5 py-2 shadow-[4px_5px_0_var(--shadow-hard)]" style={{ backgroundColor: "var(--sticky-bg)", borderColor: "#1A1817", color: "#1A1817" }}>
                  <p className="font-hand text-lg font-bold leading-tight">3D Kirigami<br />Studio ✦</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t-2 border-dashed pt-3" style={{ borderColor: "var(--border-soft)" }}>
              <button type="button" onClick={() => { playStudioSound(soundOn, "page"); setOpened(!opened); }} className="sketch-btn min-h-11 px-3.5 py-2 text-xs font-bold" style={{ backgroundColor: opened ? "var(--paper-alt)" : "var(--vermilion)", color: opened ? "var(--ink)" : "#FAF6EE" }}>
                {opened ? copy.popupCloseBtn : copy.popupOpenBtn}
              </button>
              <button type="button" onClick={() => { playStudioSound(soundOn, "page"); setFlipped(true); }} className="sketch-btn min-h-11 px-3.5 py-2 text-xs font-bold" style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}>
                {copy.popupFlipBtn}
              </button>
            </div>
          </div>

          <div className="sketch-card absolute inset-0 flex flex-col justify-between bg-[var(--card-bg)] p-6" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
            <div className="pointer-events-none absolute inset-4 rounded-xl opacity-30" style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, var(--border-soft) 27px, var(--border-soft) 28px)" }} />
            <div className="relative z-10 flex items-center justify-between border-b-2 pb-2.5" style={{ borderColor: "var(--ink)" }}>
              <h3 className="font-serif text-2xl font-bold italic">{copy.popupBackTitle}</h3>
              <WaxSealBadge text="26" />
            </div>
            <div className="relative z-10 my-auto space-y-2.5 py-2">
              {copy.popupNotes.map((note) => (
                <div key={note.k} className="rounded-lg border border-dashed p-2.5" style={{ backgroundColor: "var(--paper-alt)", borderColor: "var(--border-soft)" }}>
                  <p className="font-hand text-base font-bold leading-none" style={{ color: "var(--vermilion)" }}>{note.k}:</p>
                  <p className="mt-1 text-xs font-medium leading-snug sm:text-sm">{note.v}</p>
                </div>
              ))}
            </div>
            <div className="relative z-10 flex items-center justify-between border-t-2 border-dashed pt-3" style={{ borderColor: "var(--border-soft)" }}>
              <span className="font-hand text-base font-bold" style={{ color: "var(--cobalt)" }}>{wibTime}</span>
              <button type="button" onClick={() => { playStudioSound(soundOn, "page"); setFlipped(false); }} className="sketch-btn min-h-11 px-3.5 py-1.5 text-xs font-bold" style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}>{copy.popupFrontBtn}</button>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 max-w-sm text-center font-hand text-base sm:text-lg" style={{ color: theme === "paper" ? "var(--graphite)" : "var(--graphite)" }}>{copy.popupHint}</p>
    </div>
  );
}
