"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode, type WheelEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BrassPushPin } from "./CraftPrimitives";
import { cn } from "@/lib/utils";

export type StageRenderState = { active: boolean; offset: number; index: number };

export type SpatialStage3DProps<T> = {
  items: T[];
  getKey: (item: T) => string;
  ariaLabel: string;
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  onActivate?: (item: T) => void;
  renderCard: (item: T, state: StageRenderState) => ReactNode;
  autoRoll?: boolean;
  paused?: boolean;
  className?: string;
  labelForIndex?: (index: number) => string;
};

function wrap(value: number, length: number): number {
  if (length <= 0) return 0;
  return ((value % length) + length) % length;
}

function relativeOffset(index: number, active: number, length: number): number {
  let offset = index - active;
  if (offset > length / 2) offset -= length;
  if (offset < -length / 2) offset += length;
  return offset;
}

export function SpatialStage3D<T>({
  items,
  getKey,
  ariaLabel,
  activeIndex,
  onActiveChange,
  onActivate,
  renderCard,
  autoRoll = false,
  paused: externalPaused = false,
  className,
  labelForIndex,
}: SpatialStage3DProps<T>) {
  const reducedMotion = useReducedMotion();
  const [internalIndex, setInternalIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<number | null>(null);
  const hoverEdge = useRef(0);
  const hoverTimer = useRef<number | null>(null);
  const current = activeIndex !== undefined ? wrap(activeIndex, items.length) : internalIndex;

  const setActive = useCallback(
    (next: number) => {
      const wrapped = wrap(next, items.length);
      if (activeIndex === undefined) setInternalIndex(wrapped);
      onActiveChange?.(wrapped);
    },
    [activeIndex, items.length, onActiveChange],
  );

  const step = useCallback(
    (direction: number) => {
      if (items.length === 0) return;
      setActive(current + direction);
    },
    [current, items.length, setActive],
  );

  useEffect(() => {
    if (!autoRoll || paused || externalPaused || reducedMotion || items.length < 2) return;
    const id = window.setInterval(() => setActive(current + 1), 5200);
    return () => window.clearInterval(id);
  }, [autoRoll, current, externalPaused, items.length, paused, reducedMotion, setActive]);

  useEffect(() => {
    return () => {
      if (hoverTimer.current !== null) window.clearInterval(hoverTimer.current);
    };
  }, []);

  const stopEdgeRoll = () => {
    hoverEdge.current = 0;
    if (hoverTimer.current !== null) {
      window.clearInterval(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  const startEdgeRoll = (direction: number) => {
    if (reducedMotion || hoverEdge.current === direction) return;
    stopEdgeRoll();
    hoverEdge.current = direction;
    step(direction);
    hoverTimer.current = window.setInterval(() => step(direction), 1100);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (typeof event.pointerType === "string" && event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    if (x < 0.2) startEdgeRoll(-1);
    else if (x > 0.8) startEdgeRoll(1);
    else stopEdgeRoll();
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.clientX;
    setPaused(true);
    stopEdgeRoll();
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) >= 35) step(delta < 0 ? 1 : -1);
  };

  const onWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 12) return;
    event.preventDefault();
    step(event.deltaX > 0 ? 1 : -1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(items.length - 1);
    }
  };

  return (
    <div className={cn("space-y-5", className)}>
      <div
        ref={stageRef}
        role="group"
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        tabIndex={0}
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          stopEdgeRoll();
          setPaused(false);
        }}
        onPointerEnter={() => setPaused(true)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
          setPaused(false);
        }}
        onWheel={onWheel}
        onKeyDown={onKeyDown}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative h-[460px] w-full touch-pan-y select-none overflow-hidden sm:h-[510px]"
        style={{ perspective: "1400px" }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 bottom-0 z-30 hidden sm:block"
          aria-hidden="true"
        >
          <div className="absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-[var(--ochre-soft)] to-transparent opacity-60" />
          <div className="absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-[var(--cobalt-soft)] to-transparent opacity-60" />
        </div>

        {items.map((item, index) => {
          const offset = relativeOffset(index, current, items.length);
          const abs = Math.abs(offset);
          const active = offset === 0;
          const spread = 150;
          const hidden = abs > 2;
          const transform = active
            ? "translate3d(0px, 0px, 40px) scale(1) rotateY(0deg)"
            : `translate3d(${offset * spread}px, ${abs * 12}px, ${-abs * 170}px) rotateY(${offset * -28}deg) rotateZ(${offset * 2.5}deg) scale(${Math.max(0.74, 1 - abs * 0.13)})`;
          const style: CSSProperties = {
            transform,
            opacity: hidden ? 0 : Math.max(0.35, 1 - abs * 0.34),
            zIndex: 20 - Math.round(abs * 5),
            pointerEvents: hidden ? "none" : "auto",
            boxShadow: active ? "11px 15px 0 var(--shadow-hard)" : "5px 6px 0 var(--shadow-hard)",
          };

          return (
            <motion.div
              key={getKey(item)}
              className="absolute left-1/2 top-1/2 w-[270px] -translate-x-1/2 -translate-y-1/2 cursor-pointer sm:w-[395px]"
              style={style}
              animate={{ transform }}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 24 }}
              aria-hidden={hidden}
              onClick={() => {
                if (active) onActivate?.(item);
                else setActive(index);
              }}
            >
              {renderCard(item, { active, offset, index })}
              {active && (
                <BrassPushPin
                  color="var(--cobalt)"
                  className="absolute -top-2 left-1/2 z-40 -translate-x-1/2"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex flex-col items-center justify-between gap-3 px-1 sm:flex-row">
        <p className="font-hand text-lg" style={{ color: "var(--graphite)" }} aria-live="polite">
          {labelForIndex ? labelForIndex(current) : `${current + 1} / ${items.length}`}
        </p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} className="sketch-btn min-h-11 min-w-11 px-4 py-2 font-hand text-lg font-bold" aria-label="Previous item">
            ← Prev
          </button>
          {items.length > 8 ? (
            <span className="font-hand text-base font-bold" style={{ color: "var(--graphite)" }}>
              {current + 1} / {items.length}
            </span>
          ) : (
            <div className="flex items-center gap-1" aria-label="Stage position">
              {items.map((item, index) => (
                <button
                  key={`dot-${getKey(item)}`}
                  type="button"
                  onClick={() => setActive(index)}
                  className="h-11 w-11 rounded-full border-2 p-2"
                  style={{ borderColor: "var(--ink)", backgroundColor: current === index ? "var(--vermilion)" : "var(--card-bg)" }}
                  aria-label={`Go to ${labelForIndex ? labelForIndex(index) : index + 1}`}
                  aria-current={current === index ? "true" : undefined}
                >
                  <span className="block h-full w-full rounded-full border border-dashed border-current opacity-60" />
                </button>
              ))}
            </div>
          )}
          <button type="button" onClick={() => step(1)} className="sketch-btn min-h-11 min-w-11 px-4 py-2 font-hand text-lg font-bold" aria-label="Next item">
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
