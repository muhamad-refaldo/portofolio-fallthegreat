"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import type { PortfolioTab } from "@/data/site";
import { PortfolioBackdrop } from "@/components/sections/portfolio/PortfolioBackdrop";
import { ProjectModalHost } from "@/components/sections/portfolio/ProjectDetailModal";
import { CertificateLightboxHost } from "@/components/sections/portfolio/CertificateLightbox";

const DESKTOP_TRAVEL = 1.45;
const MOBILE_TRAVEL = 0.72;
const DESKTOP_LERP = 0.065;
const MOBILE_LERP = 0.08;
const LEAD_IN_VH = 0.25;
const CONTENT_FADE_FROM = 0.72;
const CONTENT_FADE_TO = 0.94;

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function PortfolioSection() {
  const { dictionary, lang, portfolioTab, portfolioJump, settlePortfolioTab, reducedMotion } = usePortfolio();
  const copy = dictionary.portfolio;
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const boundaryRef = useRef(0);
  const maxShiftRef = useRef(0);
  const tabRef = useRef<PortfolioTab>(portfolioTab);
  const backdropRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [openCert, setOpenCert] = useState<number | null>(null);

  useEffect(() => {
    tabRef.current = portfolioTab;
  }, [portfolioTab]);

  const wideMode = useCallback(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches,
    [],
  );

  // sticky mechanik aktif di semua lebar; hanya dimatikan untuk reduced motion.
  const stickyMode = useCallback(() => !reducedMotion && typeof window !== "undefined", [reducedMotion]);

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    const rail = railRef.current;
    const stage = stageRef.current;
    if (!wrap || !rail || !stage) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (stickyMode()) {
      const travel = wideMode() ? DESKTOP_TRAVEL : MOBILE_TRAVEL;
      const leadIn = vh * LEAD_IN_VH + 8;
      wrap.style.height = `${Math.max((rail.scrollWidth - vw) * travel + vh + leadIn, vh * 2.2)}px`;
    } else {
      wrap.style.height = "";
    }
    const divider = rail.querySelector<HTMLElement>(".portfolio-divider");
    const maxShift = Math.max(rail.scrollWidth - vw + 40, 1);
    maxShiftRef.current = maxShift;
    // tab flips once the divider has passed ~38% of the viewport from the left.
    const trigger = divider ? divider.offsetLeft + divider.offsetWidth - vw * 0.38 : 0;
    boundaryRef.current = clamp01(trigger / maxShift);
  }, [stickyMode, wideMode]);

  const jumpTo = useCallback(
    (tab: PortfolioTab) => {
      const wrap = wrapRef.current;
      const rail = railRef.current;
      if (!wrap || !rail) return;
      const vh = window.innerHeight;
      const padLeft = parseFloat(getComputedStyle(rail).paddingLeft) || 0;
      const certStart = rail.querySelector<HTMLElement>('[data-hook="cert-start"]');
      const targetRail =
        tab === "projects"
          ? 0
          : certStart
            ? Math.max(certStart.offsetLeft - padLeft, boundaryRef.current * maxShiftRef.current)
            : boundaryRef.current * maxShiftRef.current;
      if (stickyMode()) {
        const leadIn = vh * LEAD_IN_VH + 8;
        const travel = Math.max(wrap.offsetHeight - vh - leadIn, 1);
        const ratio = maxShiftRef.current > 0 ? targetRail / maxShiftRef.current : 0;
        const top = wrap.getBoundingClientRect().top + window.scrollY + leadIn + ratio * travel;
        window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }
      rail.scrollTo({ left: targetRail, behavior: "auto" });
      const top = wrap.getBoundingClientRect().top + window.scrollY + vh * LEAD_IN_VH;
      window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion, stickyMode],
  );

  // runway height + boundary
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => window.requestAnimationFrame(measure));
    observer.observe(rail);
    window.addEventListener("resize", measure);
    measure();
    window.requestAnimationFrame(measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // rAF inertia loop (desktop)
  useEffect(() => {
    const wrap = wrapRef.current;
    const rail = railRef.current;
    if (!wrap || !rail) return;
    let frame = 0;
    let smooth = 0;
    let running = true;

    const tick = () => {
      if (stickyMode()) {
        const portal = document.querySelector<HTMLElement>('[data-portal="runway"]');
        const node = contentRef.current;
        if (node) {
          if (!portal || reducedMotion) {
            node.style.opacity = "1";
            node.style.transform = "none";
          } else {
            const pr = Number(portal.dataset.progress || 0);
            const fade = clamp01((pr - CONTENT_FADE_FROM) / (CONTENT_FADE_TO - CONTENT_FADE_FROM));
            node.style.opacity = fade.toFixed(3);
            node.style.transform = `translateY(${((1 - fade) * 14).toFixed(1)}px)`;
          }
        }
        const vh = window.innerHeight;
        const top = wrap.getBoundingClientRect().top;
        const leadIn = vh * LEAD_IN_VH + 8;
        const travel = Math.max(wrap.offsetHeight - vh - leadIn, 1);
        const target = clamp01(Math.max(0, -top - leadIn) / travel);
        smooth += (target - smooth) * (wideMode() ? DESKTOP_LERP : MOBILE_LERP);
        const shift = smooth * maxShiftRef.current;
        rail.style.transform = `translate3d(${(-shift).toFixed(2)}px, 0, 0)`;
        if (backdropRef.current) {
          backdropRef.current.style.setProperty("--rail-x", shift.toFixed(1));
          const phase = smooth >= boundaryRef.current ? "1" : "0";
          backdropRef.current.style.setProperty("--phase", phase);
          backdropRef.current.dataset.phase = phase === "1" ? "certificates" : "projects";
        }
        if (progressRef.current) progressRef.current.style.width = `${(smooth * 100).toFixed(2)}%`;
        if (prevRef.current) prevRef.current.disabled = smooth <= 0.02;
        if (nextRef.current) nextRef.current.disabled = smooth >= 0.98;
        const edge = boundaryRef.current;
        const desired: PortfolioTab =
          tabRef.current === "projects"
            ? smooth >= edge + 0.02
              ? "certificates"
              : "projects"
            : smooth <= edge - 0.05
              ? "projects"
              : "certificates";
        if (tabRef.current !== desired) settlePortfolioTab(desired);
      }
      if (running) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion, settlePortfolioTab, stickyMode, wideMode]);
  // pointer parallax for the drafting backdrop
  useEffect(() => {
    const node = backdropRef.current;
    if (!node || reducedMotion) return;
    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      node.style.setProperty("--mouse-x", (nx * -36).toFixed(1));
      node.style.setProperty("--mouse-y", (ny * -20).toFixed(1));
      const box = node.getBoundingClientRect();
      node.style.setProperty("--glow-x", `${(event.clientX - box.left).toFixed(0)}px`);
      node.style.setProperty("--glow-y", `${(event.clientY - box.top).toFixed(0)}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  // external jump (folder deck / shell)
  useEffect(() => {
    if (!portfolioJump) return;
    const frame = requestAnimationFrame(() => jumpTo(portfolioTab));
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [portfolioJump]);

  const nudge = (direction: 1 | -1) => {
    const wrap = wrapRef.current;
    const rail = railRef.current;
    if (!wrap || !rail) return;
    const vh = window.innerHeight;
    const card = rail.querySelector<HTMLElement>("[data-rail-card]");
    const step = card ? card.offsetWidth + 28 : 360;
    void rail;
    const travel = Math.max(wrap.offsetHeight - vh - (vh * LEAD_IN_VH + 8), 1);
    const delta = maxShiftRef.current > 0 ? (step / maxShiftRef.current) * travel : 0;
    window.scrollBy({ top: direction * delta, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const stepProject = useCallback((direction: 1 | -1) => {
    setOpenProject((current) => (current === null ? current : (current + direction + projects.length) % projects.length));
  }, []);
  const stepCert = useCallback((direction: 1 | -1) => {
    setOpenCert((current) => (current === null ? current : (current + direction + certificates.length) % certificates.length));
  }, []);

  const tabs: { id: PortfolioTab; label: string; count: number; accent: string }[] = [
    { id: "projects", label: copy.tabProjects, count: projects.length, accent: "var(--vermilion)" },
    { id: "certificates", label: copy.tabCertificates, count: certificates.length, accent: "var(--cobalt)" },
  ];

  return (
    <section ref={wrapRef} id="portfolio" data-portfolio="runway" className="portfolio-runway relative scroll-mt-24">
      <div ref={stageRef} className="portfolio-stage sticky top-0 flex h-[100dvh] w-full flex-col justify-center overflow-hidden pb-5 pt-[72px]">
        <div ref={backdropRef} className="portfolio-backdrop-host absolute inset-0 z-0">
          <PortfolioBackdrop />
        </div>

        <div ref={contentRef} className="portfolio-content relative z-10 w-full">
        <div className="mx-auto w-full max-w-6xl px-5 text-center">
          <h2 className="mx-auto font-serif text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">{copy.title}</h2>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed sm:text-sm" style={{ color: "var(--graphite)" }}>{copy.subtitle}</p>

          <div className="mt-3 flex items-center justify-center">
            <div role="tablist" aria-label={copy.title} className="flex flex-nowrap justify-center gap-2">
              {tabs.map((tab) => {
                const active = portfolioTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`portfolio-tab-${tab.id}`}
                    aria-selected={active}
                    aria-controls="portfolio-rail"
                    onClick={() => jumpTo(tab.id)}
                    className="portfolio-tab sketch-btn min-h-10 whitespace-nowrap px-3 py-1.5 text-xs font-bold sm:px-3.5 sm:text-sm"
                    style={{ backgroundColor: active ? tab.accent : "var(--card-bg)", color: active ? "#FAF6EE" : "var(--ink)" }}
                  >
                    {tab.label}
                    <span className="ml-1.5 font-hand text-sm font-bold" style={{ color: active ? "#FAF6EE" : tab.accent }}>
                      {tab.count} {copy.items}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mx-auto mt-2.5 flex items-center justify-center gap-2.5">
            <button ref={prevRef} type="button" aria-label={copy.railPrev} onClick={() => nudge(-1)} className="portfolio-arrow">
              ‹
            </button>
            <div aria-hidden="true" className="h-1 w-40 overflow-hidden rounded-full sm:w-64" style={{ backgroundColor: "var(--border-soft)" }}>
              <div ref={progressRef} className="portfolio-progress h-full rounded-full" style={{ width: "0%", backgroundColor: "var(--vermilion)" }} />
            </div>
            <button ref={nextRef} type="button" aria-label={copy.railNext} onClick={() => nudge(1)} className="portfolio-arrow">
              ›
            </button>
          </div>
        </div>

        <div className="portfolio-rail-viewport relative mt-4">
          <div
            ref={railRef}
            id="portfolio-rail"
            role="tabpanel"
            aria-labelledby={`portfolio-tab-${portfolioTab}`}
            onScroll={(event) => {
              if (stickyMode()) return;
              const rail = event.currentTarget;
              const divider = rail.querySelector<HTMLElement>(".portfolio-divider");
              if (!divider) return;
              const edge = divider.offsetLeft + divider.offsetWidth - rail.clientWidth * 0.38;
              const desired: PortfolioTab = rail.scrollLeft >= edge ? "certificates" : "projects";
              if (desired !== tabRef.current) settlePortfolioTab(desired);
            }}
            className="portfolio-rail flex flex-nowrap items-stretch gap-6 lg:gap-7"
          >
            {projects.map((project, index) => (
              <article
                key={project.id}
                data-rail-card
                onClick={() => setOpenProject(index)}
                className="portfolio-card sketch-card flex w-[82vw] max-w-[320px] shrink-0 cursor-pointer flex-col overflow-hidden bg-[var(--card-bg)] md:w-[295px] md:max-w-none xl:w-[325px]"
              >
                <div className="relative aspect-[16/9] max-h-[145px] w-full overflow-hidden border-b-2 xl:max-h-[165px]" style={{ borderColor: "var(--ink)" }}>
                  <Image src={project.previewImage ?? "/images/certificates/ms-azure.webp"} alt="" fill sizes="(max-width: 767px) 295px, 325px" loading="eager" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-3.5 xl:p-4">
                  <p className="flex items-center gap-2 font-hand text-xs font-bold" style={{ color: "var(--vermilion)" }}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className="rounded-full px-2 py-0.5" style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}>{project.year}</span>
                    <span style={{ color: "var(--graphite)" }}>{project.category}</span>
                  </p>
                  <h3 className="font-serif text-base font-bold leading-snug line-clamp-1 xl:text-lg">{project.title[lang]}</h3>
                  <p className="text-xs leading-snug line-clamp-2 xl:text-sm" style={{ color: "var(--graphite)" }}>{project.summary[lang]}</p>
                  <button
                    type="button"
                    data-portfolio-detail-type="project"
                    data-portfolio-detail-id={project.id}
                    onClick={(event) => {
                      event.stopPropagation();
                      setOpenProject(index);
                    }}
                    className="sketch-btn mt-auto self-start px-3 py-1.5 font-hand text-sm font-bold" data-card-footer
                    style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}
                  >
                    {copy.detail}
                  </button>
                </div>
              </article>
            ))}

            <div aria-hidden="true" className="portfolio-divider shrink-0">
              <span className="portfolio-divider-chip font-hand" style={{ color: "var(--cobalt)" }}>{copy.divider}</span>
              <span className="font-hand text-xs" style={{ color: "var(--graphite)" }}>{certificates.length} {copy.items}</span>
            </div>

            {certificates.map((certificate, index) => (
              <article
                key={certificate.id}
                data-rail-card
                data-hook={index === 0 ? "cert-start" : undefined}
                onClick={() => setOpenCert(index)}
                className="portfolio-card sketch-card flex w-[82vw] max-w-[320px] shrink-0 cursor-pointer flex-col overflow-hidden bg-[var(--card-bg)] md:w-[295px] md:max-w-none xl:w-[325px]"
              >
                <div className="relative aspect-[16/9] max-h-[145px] w-full overflow-hidden border-b-2 xl:max-h-[165px]" style={{ borderColor: "var(--ink)" }}>
                  <Image src={certificate.image} alt={certificate.alt[lang]} fill sizes="(max-width: 767px) 295px, 325px" loading="eager" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-3.5 xl:p-4">
                  <p className="flex items-center gap-2 font-hand text-xs font-bold" style={{ color: "var(--cobalt)" }}>
                    <span>{String(projects.length + index + 1).padStart(2, "0")}</span>
                    <span className="rounded-full px-2 py-0.5" style={{ backgroundColor: "var(--cobalt)", color: "#FAF6EE" }}>{certificate.date}</span>
                  </p>
                  <h3 className="font-serif text-base font-bold leading-snug line-clamp-1 xl:text-lg">{certificate.title[lang]}</h3>
                  <p className="text-xs leading-snug line-clamp-2 xl:text-sm" style={{ color: "var(--graphite)" }}>{certificate.issuer[lang]}</p>
                  <button
                    type="button"
                    data-portfolio-detail-type="certificate"
                    data-portfolio-detail-id={certificate.id}
                    onClick={(event) => {
                      event.stopPropagation();
                      setOpenCert(index);
                    }}
                    className="sketch-btn mt-auto self-start px-3 py-1.5 font-hand text-sm font-bold" data-card-footer
                    style={{ backgroundColor: "var(--cobalt)", color: "#FAF6EE" }}
                  >
                    {copy.detail}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
        </div>
      </div>

      <p className="portfolio-divider-label font-hand" aria-hidden="true">{copy.divider}</p>

      <ProjectModalHost
        open={openProject !== null}
        project={projects[openProject ?? 0]}
        index={openProject ?? 0}
        total={projects.length}
        lang={lang}
        copy={copy.modal}
        reducedMotion={reducedMotion}
        onClose={() => setOpenProject(null)}
        onStep={stepProject}
      />
      <CertificateLightboxHost
        open={openCert !== null}
        certificate={certificates[openCert ?? 0]}
        index={openCert ?? 0}
        total={certificates.length}
        lang={lang}
        copy={copy.modal}
        reducedMotion={reducedMotion}
        onClose={() => setOpenCert(null)}
        onStep={stepCert}
      />
    </section>
  );
}
