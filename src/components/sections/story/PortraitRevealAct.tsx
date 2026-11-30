"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { useWibClock } from "@/hooks/useWibClock";
import type { Dictionary } from "@/data/dictionary";

type Story = Dictionary["story"];

const RADIUS_IDLE = 0;
const RADIUS_DESKTOP = 155;
const RADIUS_MOBILE = 125;
const LERP = 0.16;
const NARUTO_MASK =
  "radial-gradient(circle var(--lens-r) at var(--lens-x) var(--lens-y), rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)";
const PORTRAIT_INVERSE_MASK =
  "radial-gradient(circle var(--lens-r) at var(--lens-x) var(--lens-y), rgba(0,0,0,0) 70%, rgba(0,0,0,1) 100%)";

type Position = { x: number; y: number };

export function PortraitRevealAct({ copy }: { copy: Story }) {
  const { reducedMotion } = usePortfolio();
  const frame = useRef(0);
  const current = useRef<Position>({ x: 0.5, y: 0.5 });
  const target = useRef<Position>({ x: 0.5, y: 0.5 });
  const radius = useRef(RADIUS_IDLE);
  const targetRadius = useRef(RADIUS_IDLE);
  const activeRadius = useRef(RADIUS_DESKTOP);
  const dragging = useRef(false);
  const touchMoved = useRef(false);
  const touchOrigin = useRef({ x: 0, y: 0 });
  const touchedRef = useRef(false);
  const [lens, setLens] = useState<Position>({ x: 0.5, y: 0.5 });
  const [lensRadius, setLensRadius] = useState(RADIUS_IDLE);
  const [touched, setTouched] = useState(false);

  const animateRef = useRef<() => void>(() => {});

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const sync = () => {
      activeRadius.current = query.matches ? RADIUS_MOBILE : RADIUS_DESKTOP;
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    animateRef.current = () => {
      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;
      const dr = targetRadius.current - radius.current;
      current.current = {
        x: current.current.x + dx * LERP,
        y: current.current.y + dy * LERP,
      };
      radius.current += dr * LERP;
      setLens(current.current);
      setLensRadius(radius.current);
      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001 || Math.abs(dr) > 0.3) {
        frame.current = requestAnimationFrame(() => animateRef.current());
      } else {
        current.current = target.current;
        radius.current = targetRadius.current;
        setLens(target.current);
        setLensRadius(targetRadius.current);
        frame.current = 0;
      }
    };
  }, []);

  const startAnimation = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(() => animateRef.current());
  }, []);

  const apply = useCallback(
    (active: boolean) => {
      targetRadius.current = active ? activeRadius.current : RADIUS_IDLE;
      if (reducedMotion) {
        radius.current = targetRadius.current;
        setLensRadius(radius.current);
        setLens(target.current);
        return;
      }
      startAnimation();
    },
    [reducedMotion, startAnimation],
  );

  const moveTo = useCallback(
    (clientX: number, clientY: number, node: HTMLElement) => {
      const box = node.getBoundingClientRect();
      target.current = {
        x: Math.max(0, Math.min(1, (clientX - box.left) / box.width)),
        y: Math.max(0, Math.min(1, (clientY - box.top) / box.height)),
      };
      if (reducedMotion) {
        current.current = target.current;
        setLens(target.current);
      }
      apply(true);
    },
    [apply, reducedMotion],
  );

  useEffect(() => () => {
    if (frame.current) cancelAnimationFrame(frame.current);
  }, []);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") {
      if (!dragging.current) return;
      const dx = event.clientX - touchOrigin.current.x;
      const dy = event.clientY - touchOrigin.current.y;
      if (Math.hypot(dx, dy) > 6) touchMoved.current = true;
    }
    moveTo(event.clientX, event.clientY, event.currentTarget);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    touchMoved.current = false;
    touchOrigin.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    moveTo(event.clientX, event.clientY, event.currentTarget);
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (event.pointerType === "touch") {
      const next = touchMoved.current ? true : !touchedRef.current;
      touchedRef.current = next;
      setTouched(next);
      apply(next);
    }
  };

  const onPointerLeave = () => {
    if (dragging.current) return;
    apply(touchedRef.current);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.2 : 0.08;
    let next = { ...target.current };
    if (event.key === "ArrowLeft") next.x -= step;
    else if (event.key === "ArrowRight") next.x += step;
    else if (event.key === "ArrowUp") next.y -= step;
    else if (event.key === "ArrowDown") next.y += step;
    else if (event.key === "Home") next = { x: 0.5, y: 0.5 };
    else if (event.key === "End") next = { x: touched ? 0.82 : 0.2, y: 0.5 };
    else return;
    event.preventDefault();
    target.current = {
      x: Math.max(0, Math.min(1, next.x)),
      y: Math.max(0, Math.min(1, next.y)),
    };
    apply(true);
  };

  const lensX = `${(lens.x * 100).toFixed(2)}%`;
  const lensY = `${(lens.y * 100).toFixed(2)}%`;
  const active = lensRadius > 0.5;
  const lensVars = {
    "--lens-x": lensX,
    "--lens-y": lensY,
    "--lens-r": `${lensRadius.toFixed(2)}px`,
  } as React.CSSProperties;
  const portraitMaskStyle = {
    ...lensVars,
    maskImage: active ? PORTRAIT_INVERSE_MASK : "none",
    WebkitMaskImage: active ? PORTRAIT_INVERSE_MASK : "none",
  } as React.CSSProperties;
  const narutoMaskStyle = {
    ...lensVars,
    maskImage: NARUTO_MASK,
    WebkitMaskImage: NARUTO_MASK,
    opacity: active ? 1 : 0,
  } as React.CSSProperties;

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div
        role="img"
        tabIndex={0}
        aria-label={lensRadius > 1 ? copy.actOne.lensHint : copy.actOne.touchHint}
        className="story-portrait-frame relative aspect-[3/4] w-full cursor-crosshair"
        style={{ touchAction: "none" }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
        onKeyDown={onKeyDown}
      >
        <div className="story-portrait-base absolute inset-0" style={portraitMaskStyle}>
          <Image
            src="/images/about-portrait.webp"
            alt=""
            width={900}
            height={1200}
            sizes="(max-width: 1023px) 84vw, 380px"
            className="absolute inset-0 h-full w-full object-contain object-bottom"
          />
        </div>
        <div className="story-naruto-reveal absolute inset-0" style={narutoMaskStyle}>
          <Image
            src="/images/about-naruto.webp"
            alt=""
            width={900}
            height={1200}
            sizes="(max-width: 1023px) 84vw, 380px"
            className="absolute inset-0 h-full w-full object-contain object-bottom"
            loading="eager"
          />
        </div>
      </div>
      <p className="mt-5 text-center font-hand text-lg font-bold" style={{ color: "var(--vermilion)" }}>
        {copy.actOne.lensHint}
      </p>
    </div>
  );
}

export function PortraitIntro({ copy }: { copy: Story }) {
  const { scrollToSection } = usePortfolio();
  const wibTime = useWibClock();

  return (
    <div className="order-2 lg:order-1">
      <p className="font-hand text-2xl font-bold sm:text-3xl" style={{ color: "var(--vermilion)" }}>
        {copy.actOne.greeting}
      </p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-dashed px-3 py-1.5 text-xs font-semibold" style={{ borderColor: "var(--border-soft)", color: "var(--graphite)" }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--ochre)" }} aria-hidden="true" />
        {copy.actOne.location} <span aria-hidden="true">•</span> <time>{wibTime}</time>
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a className="sketch-btn min-h-12 px-5 py-3 text-sm font-bold" href={copy.cvUrl} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--card-bg)", color: "var(--ink)" }}>
          {copy.actOne.cv}
        </a>
        <button type="button" onClick={() => scrollToSection("works")} className="sketch-btn min-h-12 px-5 py-3 text-sm font-bold" style={{ backgroundColor: "var(--ochre-soft)", color: "var(--ink)" }}>
          {copy.actOne.projects}
        </button>
      </div>
    </div>
  );
}

export function PortraitBio({ copy }: { copy: Story }) {
  return (
    <div className="order-3 lg:order-3">
      <p className="font-serif text-xl font-semibold leading-snug sm:text-2xl">{copy.actOne.bioLead}</p>
      <p className="mt-4 max-w-[36ch] text-sm leading-relaxed sm:text-base" style={{ color: "var(--graphite)" }}>
        {copy.actOne.bioBody}
      </p>
    </div>
  );
}
