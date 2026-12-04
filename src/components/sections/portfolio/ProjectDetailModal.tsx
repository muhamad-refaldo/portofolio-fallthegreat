"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/projects";
import type { Dictionary } from "@/data/dictionary";
import { useDialogLock } from "./useDialogLock";

type Copy = Dictionary["portfolio"]["modal"];

export function ProjectDetailModal({
  project,
  index,
  total,
  lang,
  copy,
  reducedMotion,
  onClose,
  onStep,
}: {
  project: Project;
  index: number;
  total: number;
  lang: "en" | "id";
  copy: Copy;
  reducedMotion: boolean;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogLock(panelRef, onClose);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onStep(-1);
      if (event.key === "ArrowRight") onStep(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  const stop = useCallback((event: React.MouseEvent) => event.stopPropagation(), []);

  return createPortal(
    <motion.div
      className="portfolio-modal fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.18 }}
      onMouseDown={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        onMouseDown={stop}
        className="sketch-card relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto bg-[var(--card-bg)] p-4 sm:p-6"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
        transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 26 }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-hand text-sm font-bold" style={{ color: "var(--vermilion)" }}>
              {copy.projectTag} · {String(index + 1).padStart(2, "0")} {copy.of} {String(total).padStart(2, "0")}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-2 font-hand text-xs" style={{ color: "var(--graphite)" }}>
              <span className="rounded-full px-2 py-0.5" style={{ backgroundColor: "var(--paper-alt)" }}>{project.year}</span>
              <span>{project.category}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="sketch-btn min-h-11 min-w-11 px-3 text-lg font-bold"
            style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}
          >
            ×
          </button>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border-2" style={{ borderColor: "var(--ink)" }}>
            <Image
              src={project.previewImage ?? "/images/certificates/ms-azure.webp"}
              alt=""
              fill
              sizes="(max-width: 767px) 92vw, 460px"
              className="object-cover"
            />
          </div>

          <div>
            <h2 id="project-modal-title" className="font-serif text-2xl font-bold leading-tight">{project.title[lang]}</h2>
            <p className="mt-2 text-sm leading-relaxed">{project.summary[lang]}</p>
            {project.challenge && (
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--graphite)" }}>{project.challenge[lang]}</p>
            )}
            {project.architecture && (
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--graphite)" }}>{project.architecture[lang]}</p>
            )}
            {project.insight && (
              <p className="mt-3 font-hand text-lg" style={{ color: "var(--cobalt)" }}>✎ {project.insight[lang]}</p>
            )}
          </div>
        </div>

        <div className="mt-4">
          <h3 className="font-hand text-sm font-bold uppercase tracking-wide" style={{ color: "var(--graphite)" }}>{copy.stack}</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-md border-2 px-2 py-1 text-xs font-semibold" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t-2 border-dashed pt-4 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "var(--border-soft)" }}>
          <div className="flex gap-2">
            <button type="button" onClick={() => onStep(-1)} aria-label={copy.prev} className="sketch-btn min-h-11 px-3 py-2 text-sm font-bold">←</button>
            <button type="button" onClick={() => onStep(1)} aria-label={copy.next} className="sketch-btn min-h-11 px-3 py-2 text-sm font-bold">{copy.next}</button>
          </div>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-btn inline-flex min-h-11 items-center justify-center px-4 py-2 text-sm font-bold"
              style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}
            >
              {copy.visit}
            </a>
          ) : (
            <span className="rounded-full border-2 border-dashed px-3 py-1.5 font-hand text-sm" style={{ borderColor: "var(--border-soft)", color: "var(--graphite)" }}>
              {copy.status}
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export function ProjectModalHost(props: { open: boolean } & Omit<React.ComponentProps<typeof ProjectDetailModal>, "onClose"> & { onClose: () => void }) {
  const { open, ...rest } = props;
  return <AnimatePresence>{open ? <ProjectDetailModal key={rest.project.id} {...rest} /> : null}</AnimatePresence>;
}
