"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";

const START = 0.16;
const END = 0.66;
const HIDE_AT = 0.74;
const MIN_VIEW_W = 5;
const LERP = 0.09;
const WORD_WIDTH = 1400;
const CANVAS_W = 1920;
const CANVAS_H = 1080;
const CENTER_X = CANVAS_W / 2;
const CENTER_Y = CANVAS_H / 2;

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeInOut(t: number) {
  return t * t * (3 - 2 * t);
}

export function PortfolioPortalTransition() {
  const { dictionary, reducedMotion } = usePortfolio();
  const copy = dictionary.portfolio;
  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const stemRef = useRef<SVGTSpanElement>(null);
  const contoursRef = useRef<SVGGElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const runway = runwayRef.current;
    const stage = stageRef.current;
    const svg = svgRef.current;
    const text = textRef.current;
    const stem = stemRef.current;
    if (!runway || !stage || !svg || !text || !stem) return;

    // The camera dives into the solid vertical stem of the middle F.
    let targetX = CENTER_X;
    let targetY = CENTER_Y;
    let stemW = 0;
    let barLeft = 0;
    let barRight = 0;

    const measure = () => {
      const sw = stage.clientWidth || window.innerWidth;
      const sh = stage.clientHeight || window.innerHeight;
      // `slice` scales to cover: work out how much canvas width is actually visible.
      const visibleW = Math.min(CANVAS_W, CANVAS_H * (sw / Math.max(sh, 1)));
      const factor = sw < 768 ? 0.76 : 0.86;
      const target = Math.min(WORD_WIDTH, visibleW * factor);
      const base = CANVAS_W * 0.2;
      text.style.fontSize = `${base}px`;
      const box = text.getBBox();
      if (box.width > 0) text.style.fontSize = `${(base * (target / box.width)).toFixed(1)}px`;

      const stemBox = stem.getBBox();
      stemW = stemBox.width;
      // Probe the glyph on an offscreen canvas to find the vertical bar and aim at
      // the middle of its solid ink, not the counter between the arms.
      targetX = stemBox.x + stemBox.width * 0.1;
      targetY = stemBox.y + stemBox.height * 0.5;
      try {
        const size = Math.min(Math.round(stemBox.height), 400);
        const probe = document.createElement("canvas");
        probe.width = size * 2 + 40;
        probe.height = size + 40;
        const ctx = probe.getContext("2d");
        if (ctx) {
          const originX = probe.width / 2;
          const originY = probe.height / 2;
          ctx.font = `800 ${size}px "Plus Jakarta Sans", system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#000";
          ctx.fillText("F", originX, originY);
          const scale = stemBox.width / size;
          // scan below the middle arm so only the vertical stem is inked
          const scanY = Math.round(originY + size * 0.24);
          const row = ctx.getImageData(0, scanY, probe.width, 1).data;
          let barStart = -1;
          let barEnd = -1;
          for (let x = 0; x < probe.width; x += 1) {
            if (row[x * 4 + 3] > 220) {
              if (barStart < 0) barStart = x;
              barEnd = x;
            } else if (barStart >= 0) {
              break;
            }
          }
          if (barStart >= 0 && barEnd > barStart) {
            barLeft = stemBox.x + (barStart - originX + size / 2) * scale;
            barRight = stemBox.x + (barEnd - originX + size / 2) * scale;
            targetX = (barLeft + barRight) / 2;
            targetY = stemBox.y + stemBox.height * 0.5 + (scanY - originY) * scale;
          }
        }
      } catch {
        /* keep the fractional fallback */
      }
      svg.dataset.stem = `${targetX.toFixed(1)},${targetY.toFixed(1)},${stemW.toFixed(1)},${barLeft.toFixed(1)},${barRight.toFixed(1)}`;
      svg.dataset.ready = "true";
    };

    let frame = 0;
    let smooth = 0;
    let running = true;

    const tick = () => {
      const vh = window.innerHeight;
      const travel = Math.max(runway.offsetHeight - vh, 1);
      const p = clamp01(-runway.getBoundingClientRect().top / travel);
      smooth += (p - smooth) * LERP;

      const t = easeInOut(clamp01((smooth - START) / (END - START)));
      // stem is already almost centred, so the pan is tiny
      const pan = easeInOut(clamp01((smooth - START) / ((END - START) * 0.6)));
      const barW = barRight - barLeft;
      const minW = barW > 0 ? Math.max(Math.min(barW * 0.5, 6), 2) : MIN_VIEW_W;
      const w = CANVAS_W + (minW - CANVAS_W) * t;
      const h = w * (CANVAS_H / CANVAS_W);
      const cx = CENTER_X + (targetX - CENTER_X) * pan;
      const cy = CENTER_Y + (targetY - CENTER_Y) * pan;
      const zoom = CANVAS_W / w;

      // 100% opacity until the screen is pure stem colour, then hide instantly.
      const hidden = smooth >= HIDE_AT;
      svg.setAttribute("viewBox", `${(cx - w / 2).toFixed(2)} ${(cy - h / 2).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
      stage.style.opacity = hidden ? "0" : "1";
      stage.style.visibility = hidden ? "hidden" : "visible";
      stage.style.pointerEvents = hidden ? "none" : "auto";
      stage.style.setProperty("--portal-zoom", zoom.toFixed(3));
      stage.dataset.progress = smooth.toFixed(3);
      // Once the camera is inside the bar the glyph fill can drop out at extreme
      // zoom, so swap the stage to the exact ink colour (identical to the page).
      const solid = w <= minW * 1.6;
      stage.dataset.solid = solid ? "true" : "false";
      stage.style.backgroundColor = solid ? "var(--board-ink)" : "var(--board-bg)";
      runway.dataset.progress = smooth.toFixed(3);
      if (hintRef.current) hintRef.current.style.opacity = String(1 - clamp01((smooth - 0.08) / 0.14));
      // contours would streak across the screen once the zoom is extreme
      if (fadeRef.current) fadeRef.current.style.opacity = String(1 - clamp01((smooth - 0.12) / 0.16));
      if (contoursRef.current) {
        const ink = 1 - clamp01((smooth - 0.18) / 0.3);
        contoursRef.current.style.opacity = (ink * 0.1).toFixed(3);
      }

      if (running) frame = requestAnimationFrame(tick);
    };

    // the word is centred by text-anchor; re-measure when the stage resizes
    window.addEventListener("resize", measure);
    measure();
    const late = window.setTimeout(measure, 400);
    frame = requestAnimationFrame(tick);

    return () => {
      running = false;
      window.clearTimeout(late);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [reducedMotion]);

  return (
    <section aria-hidden="true" data-portal="runway" data-still={reducedMotion} ref={runwayRef} className="portfolio-portal h-[225dvh]">
      <div ref={stageRef} className="portfolio-portal__stage sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden">
        <svg
          ref={svgRef}
          className="portfolio-portal__canvas absolute inset-0 h-full w-full"
          viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
          preserveAspectRatio="xMidYMid slice"
          role="presentation"
        >
          <g ref={contoursRef} className="portfolio-portal__contours" fill="none" strokeWidth="1.2">
            {[120, 200, 280, 420, 500, 580, 700, 780].map((y, index) => (
              <path key={y} d={`M-60 ${y} C 220 ${y - 70 + index * 6}, 420 ${y + 70}, 720 ${y - 20} S 1180 ${y - 90}, 1500 ${y - 10}`} />
            ))}
          </g>
          <text
            ref={textRef}
            className="portfolio-portal__word"
            x={CENTER_X}
            y={CENTER_Y}
            textAnchor="middle"
            dominantBaseline="central"
          >
            PORT<tspan ref={stemRef}>F</tspan>OLIO
          </text>
        </svg>
        <p ref={hintRef} className="portfolio-portal__hint font-hand">
          {copy.portalHint} ↓
        </p>
        <div ref={fadeRef} aria-hidden="true" className="portfolio-portal__fade" />
      </div>
    </section>
  );
}
