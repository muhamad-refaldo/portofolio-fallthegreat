"use client";

import { useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { site } from "@/data/site";
import { useWibClock } from "@/hooks/useWibClock";
import { copyTextSafe, playStudioSound } from "@/lib/audio";
import { WaxSealBadge } from "./CraftPrimitives";

export function AirmailCard3D() {
  const { dictionary, lang, soundOn } = usePortfolio();
  const copy = dictionary.postcard;
  void lang;
  const wibTime = useWibClock();
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [copyState, setCopyState] = useState<{ key: string; ok: boolean } | null>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    if (!(event.pointerType === "mouse" || event.buttons !== 0)) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, button, a, textarea, select")) return;
    const rect = ref.current.getBoundingClientRect();
    setTilt({
      rx: (0.5 - (event.clientY - rect.top) / rect.height) * 16,
      ry: ((event.clientX - rect.left) / rect.width - 0.5) * 16,
      active: true,
    });
  };

  const endTilt = () => setTilt({ rx: 0, ry: 0, active: false });

  const handleCopy = async (key: string, value: string) => {
    const ok = await copyTextSafe(value);
    if (ok) playStudioSound(soundOn, "stamp");
    setCopyState({ key, ok });
    window.setTimeout(() => setCopyState(null), 2200);
  };

  return (
    <div className="space-y-4">
      <div ref={ref} onPointerMove={onMove} onPointerLeave={endTilt}
        onPointerUp={endTilt}
        onPointerCancel={endTilt} className="h-[285px] w-full cursor-pointer select-none sm:h-[300px]" style={{ perspective: "1300px" }}>
        <div className="relative h-full w-full will-change-transform" style={{ transformStyle: "preserve-3d", transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${(tilt.ry + (flipped ? 180 : 0)).toFixed(2)}deg)`, transition: tilt.active ? "transform 95ms ease-out" : "transform 680ms cubic-bezier(0.22,1,0.36,1)" }}>
          <button type="button" onClick={() => { playStudioSound(soundOn, "page"); setFlipped(!flipped); }} className="absolute inset-0 rounded-xl border-2 p-1.5 text-left shadow-[7px_9px_0_var(--shadow-hard)]" style={{ backfaceVisibility: "hidden", borderColor: "var(--ink)", background: "repeating-linear-gradient(135deg, #D94A2B 0px, #D94A2B 14px, #FAF6EE 14px, #FAF6EE 22px, #2457A7 22px, #2457A7 36px, #FAF6EE 36px, #FAF6EE 44px)" }} aria-label={copy.postcardFlipHint.replace(" ↻", "")}>
            <span className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[8px] border-2 bg-[var(--card-bg)] p-5" style={{ borderColor: "var(--ink)" }}>
              <span className="flex items-start justify-between gap-2">
                <span>
                  <span className="inline-block border-2 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.18em]" style={{ borderColor: "var(--cobalt)", color: "var(--cobalt)" }}>{copy.airmailHeader}</span>
                  <span className="mt-1 block font-hand text-base" style={{ color: "var(--graphite)" }}>{wibTime} · West Java</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="hidden h-14 w-14 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-dashed text-center opacity-80 sm:flex" style={{ borderColor: "var(--vermilion)", color: "var(--vermilion)" }}>
                    <span className="text-[8px] font-bold tracking-wider">{copy.postmarkCity}</span>
                    <span className="text-[7px] font-semibold">{copy.postmarkYear}</span>
                  </span>
                  <WaxSealBadge text="ID" className="h-9 w-9 text-[10px]" />
                </span>
              </span>
              <span className="my-auto">
                <span className="block font-serif text-2xl font-bold leading-tight sm:text-3xl">Muhamad <span className="italic">Refaldo</span></span>
                <span className="mt-1 block font-hand text-lg font-bold" style={{ color: "var(--vermilion)" }}>{site.email}</span>
                <span className="mt-0.5 block text-xs" style={{ color: "var(--graphite)" }}>{site.phone} · {site.location.id}</span>
              </span>
              <span className="flex items-center justify-between border-t border-dashed pt-2 font-hand text-base font-bold" style={{ borderColor: "var(--border-soft)" }}>
                <span style={{ color: "var(--graphite)" }}>Special Delivery</span>
                <span style={{ color: "var(--cobalt)" }}>Flip card</span>
              </span>
            </span>
          </button>

          <div className="sketch-card absolute inset-0 flex flex-col justify-between bg-[var(--card-bg)] p-5 sm:p-6" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
            <div className="flex items-center justify-between border-b-2 border-dashed pb-2.5" style={{ borderColor: "var(--border-soft)" }}>
              <span className="font-serif text-xl font-bold italic">{copy.postcardBackTitle}</span>
              <WaxSealBadge text="ID" className="h-8 w-8 text-[10px]" />
            </div>
            <div className="my-auto grid gap-2 py-2 text-xs font-semibold sm:text-sm">
              <a className="rounded-lg border-2 px-3.5 py-2 hover:bg-[var(--ochre-soft)]" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }} href={`mailto:${site.email}`} onClick={(event) => event.stopPropagation()}>Email · {site.email}</a>
              <a className="rounded-lg border-2 px-3.5 py-2 hover:bg-[var(--ochre-soft)]" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }} href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()}>WhatsApp · {site.phone}</a>
            </div>
            <button type="button" onClick={() => { playStudioSound(soundOn, "page"); setFlipped(false); }} className="self-end font-hand text-base font-bold" style={{ color: "var(--vermilion)" }}>Flip back</button>
          </div>
        </div>
      </div>
      <p className="font-hand text-base" style={{ color: "var(--graphite)" }}>{copy.postcardFlipHint}</p>
      <div role="status" className="sr-only">{copyState?.ok === false ? dictionary.copyFailed : ""}</div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => handleCopy("email", site.email)} className="sketch-btn min-h-12 px-4 py-3 text-sm font-bold" style={{ backgroundColor: "var(--card-bg)", color: "var(--ink)" }}>
          ✉ {copyState?.key === "email" ? (copyState.ok ? copy.copiedSeal : dictionary.copyFailed) : copy.copyEmail}
        </button>
        <button type="button" onClick={() => handleCopy("wa", site.phone)} className="sketch-btn min-h-12 px-4 py-3 text-sm font-bold" style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}>
          ☎ {copyState?.key === "wa" ? (copyState.ok ? copy.copiedSeal : dictionary.copyFailed) : copy.copyWa}
        </button>
      </div>
    </div>
  );
}
