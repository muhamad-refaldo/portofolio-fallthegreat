"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";

type Node = { x: number; y: number; ox: number; oy: number; vx: number; vy: number };

const SPACING = 28;
const DOT = 1.5;
const RADIUS = 120;
const SPRING = 0.12;
const DAMPING = 0.82;
const RIPPLE_STRENGTH = 26;

export function ContactBackdrop() {
  const { reducedMotion, theme } = usePortfolio();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pointer = { x: -9999, y: -9999, active: false };
    const ripples: { x: number; y: number; r: number }[] = [];
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let running = false;

    const build = () => {
      const box = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(Math.round(box.width), 1);
      height = Math.max(Math.round(box.height), 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = [];
      for (let y = SPACING; y < height; y += SPACING) {
        for (let x = SPACING; x < width; x += SPACING) nodes.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
      }
    };

    const chalk = theme === "chalk";
    const dot = chalk ? "rgba(243,239,230,0.30)" : "rgba(26,24,23,0.24)";
    const accent = chalk ? "rgba(245,194,73," : "rgba(217,74,43,";

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const node of nodes) {
        const dx = node.x - pointer.x;
        const dy = node.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        ctx.beginPath();
        if (pointer.active && dist < RADIUS) {
          const strength = (1 - dist / RADIUS) * 0.9;
          ctx.fillStyle = `${accent}${(0.18 + strength * 0.7).toFixed(3)})`;
          ctx.arc(node.x, node.y, DOT + strength * 0.8, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = dot;
          ctx.arc(node.x, node.y, DOT, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      for (const ripple of ripples) {
        ctx.beginPath();
        ctx.strokeStyle = `${accent}${Math.max(0.05, 0.35 - ripple.r / 400).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const step = () => {
      for (const node of nodes) {
        const dx = node.x - pointer.x;
        const dy = node.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (pointer.active && dist < RADIUS && dist > 0.001) {
          const force = ((RADIUS - dist) / RADIUS) * 1.9;
          node.vx += (dx / dist) * force;
          node.vy += (dy / dist) * force;
        }
        for (const ripple of ripples) {
          const rdx = node.x - ripple.x;
          const rdy = node.y - ripple.y;
          const rdist = Math.hypot(rdx, rdy);
          if (Math.abs(rdist - ripple.r) < 14 && rdist > 0.001) {
            node.vx += (rdx / rdist) * 1.4;
            node.vy += (rdy / rdist) * 1.4;
          }
        }
        node.vx = (node.vx + (node.ox - node.x) * SPRING) * DAMPING;
        node.vy = (node.vy + (node.oy - node.y) * SPRING) * DAMPING;
        node.x += node.vx;
        node.y += node.vy;
      }
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        ripples[i].r += 7;
        if (ripples[i].r > RIPPLE_STRENGTH * 12) ripples.splice(i, 1);
      }
      draw();
      if (running) frame = requestAnimationFrame(step);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.active = true;
      if (accentsRef.current) {
        accentsRef.current.style.setProperty("--px", (pointer.x / width - 0.5).toFixed(3));
        accentsRef.current.style.setProperty("--py", (pointer.y / height - 0.5).toFixed(3));
      }
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onDown = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      ripples.push({ x: event.clientX - box.left, y: event.clientY - box.top, r: 4 });
    };

    build();
    draw();

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (!visible) stop();
        else if (!reducedMotion) start();
      },
      { threshold: 0.05 },
    );
    observer.observe(host);

    const onResize = () => {
      build();
      draw();
      if (visible && !reducedMotion) start();
    };
    window.addEventListener("resize", onResize);

    if (!reducedMotion) {
      const coarse = window.matchMedia("(hover: none)").matches;
      if (!coarse) {
        host.addEventListener("pointermove", onMove, { passive: true });
        host.addEventListener("pointerleave", onLeave);
        host.addEventListener("pointerdown", onDown);
      }
    }

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [reducedMotion, theme]);

  return (
    <div aria-hidden="true" className="contact-backdrop pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="contact-backdrop__dots absolute inset-0" />
      <div ref={accentsRef} className="contact-backdrop__accents">
        <svg className="contact-backdrop__accent contact-backdrop__accent--stamp" viewBox="0 0 120 120" fill="none" stroke="var(--bd-ink)">
          <circle cx="60" cy="60" r="34" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="26" strokeWidth="0.8" strokeDasharray="3 4" />
          <path d="M44 60h32M60 44v32" strokeWidth="0.9" />
        </svg>
        <svg className="contact-backdrop__accent contact-backdrop__accent--flight" viewBox="0 0 260 90" fill="none" stroke="var(--bd-ink)">
          <path d="M4 78 C 70 20, 150 12, 246 44" strokeWidth="1.1" strokeDasharray="5 7" />
          <path d="M246 44 l-16 -2 l7 -11 z" strokeWidth="1" />
        </svg>
        <p className="contact-backdrop__accent contact-backdrop__accent--coords font-hand">6&deg;29&apos;S 106&deg;50&apos;E</p>
      </div>
    </div>
  );
}
