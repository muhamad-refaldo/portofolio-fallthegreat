"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { BrassPushPin, WashiTape } from "./CraftPrimitives";

export function PolaroidWash3D() {
  const { dictionary } = usePortfolio();
  const copy = dictionary.story;
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [wash, setWash] = useState(85);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const saturation = 0.25 + (wash / 100) * 0.75;
  const grayscale = 0.75 - (wash / 100) * 0.6;
  const sepia = 0.35 - (wash / 100) * 0.25;

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    if (!(event.pointerType === "mouse" || event.buttons !== 0)) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, button, a, textarea, select")) return;
    const rect = stageRef.current.getBoundingClientRect();
    setTilt({
      rx: (0.5 - (event.clientY - rect.top) / rect.height) * 16,
      ry: ((event.clientX - rect.left) / rect.width - 0.5) * 16,
      active: true,
    });
  };

  const endTilt = () => setTilt({ rx: 0, ry: 0, active: false });

  return (
    <div className="flex flex-col items-center">
      <div ref={stageRef} onPointerMove={onMove} onPointerLeave={endTilt}
        onPointerUp={endTilt}
        onPointerCancel={endTilt} className="relative w-full max-w-[375px] select-none" style={{ perspective: "1300px" }}>
        <div
          className="relative rounded-md border-[2.5px] bg-[var(--polaroid-bg)] p-3.5 pb-5 will-change-transform"
          style={{
            borderColor: "var(--ink)",
            boxShadow: tilt.active ? "11px 15px 0 var(--shadow-hard)" : "6px 8px 0 var(--shadow-hard)",
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) rotateZ(${tilt.active ? 0 : -1.4}deg)`,
            transformStyle: "preserve-3d",
            transition: tilt.active ? "transform 95ms ease-out" : "transform 560ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <WashiTape color="vermilion" className="-left-4 -top-3 z-30 -rotate-12" />
          <WashiTape color="ochre" className="-right-3 -top-3 z-30 w-20 rotate-12" />
          <BrassPushPin color="var(--cobalt)" className="left-1/2 -top-2.5 z-40 -translate-x-1/2" />
          <div className="relative aspect-[12/13] overflow-hidden border-2" style={{ borderColor: "#1A1817" }}>
            <Image
              src={site.portrait}
              alt={copy.polaroidCaption}
              fill
              sizes="(max-width: 640px) 340px, 375px"
              className="object-cover object-top"
              style={{ filter: `grayscale(${grayscale}) sepia(${sepia}) saturate(${saturation}) contrast(${1.05 - wash / 1000})` }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply" style={{ background: `linear-gradient(135deg, rgba(242,183,5,${wash / 500}), transparent 60%)` }} />
          </div>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-hand text-xl font-bold text-[#1A1817]">{copy.polaroidCaption}</span>
              <span className="font-hand text-base font-bold text-[#D94A2B]">{wash}%</span>
            </div>
            <div className="rounded-lg border-2 border-[#1A1817] bg-[#FAF6EE] p-2.5">
              <div className="mb-1 flex items-center justify-between font-hand text-sm font-bold text-[#1A1817]">
                <span>✎ {copy.washDraft}</span><span className="text-[#D94A2B]">✦ {copy.washFull}</span>
              </div>
              <input type="range" min={0} max={100} value={wash} onChange={(event) => setWash(Number(event.target.value))} aria-label={copy.washLabel} className="w-full cursor-pointer accent-[#D94A2B]" />
            </div>
          </div>
          <div className="pointer-events-none absolute left-0 top-10 z-40 -translate-x-3 -rotate-5 transition-all" style={{ transform: `translateZ(${tilt.active ? 68 : 18}px) rotate(-5deg)` }}>
            <span className="border-2 border-[#1A1817] bg-[#F2B705] px-3 py-1 font-hand text-base font-bold text-[#1A1817] shadow-[3px_3px_0_#1A1817]">{copy.calloutRole}</span>
          </div>
          <div className="pointer-events-none absolute -right-3 top-32 z-40 rotate-4 transition-all" style={{ transform: `translateZ(${tilt.active ? 76 : 16}px) rotate(4deg)` }}>
            <span className="border-2 border-[#1A1817] bg-[#FAF6EE] px-3 py-1 font-hand text-base font-bold text-[#2457A7] shadow-[3px_3px_0_#1A1817]">{copy.calloutEdu}</span>
          </div>
          <div className="pointer-events-none absolute bottom-32 -left-2 z-40 transition-all" style={{ transform: `translateZ(${tilt.active ? 62 : 16}px) rotate(-3deg)` }}>
            <span className="border-2 border-[#1A1817] bg-[#D94A2B] px-3 py-1 font-hand text-base font-bold text-[#FAF6EE] shadow-[3px_3px_0_#1A1817]">{copy.calloutBiz}</span>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center font-hand text-lg" style={{ color: "var(--vermilion)" }}>↑ {copy.polaroidHint}</p>
    </div>
  );
}
