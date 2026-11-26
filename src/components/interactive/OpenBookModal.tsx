"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import type { Lang, Localized } from "@/data/site";
import { playStudioSound } from "@/lib/audio";
import { WaxSealBadge } from "./CraftPrimitives";

function pick(value: Localized | undefined, lang: Lang): string | undefined {
  return value?.[lang];
}

export function OpenBookModal({
  project,
  lang,
  soundOn,
  onClose,
  onChangeProject,
  labels,
}: {
  project: Project;
  lang: Lang;
  soundOn: boolean;
  onClose: () => void;
  onChangeProject: (direction: number) => void;
  labels: {
    leftPageTag: string;
    rightPageTag: string;
    challengeTitle: string;
    archTitle: string;
    marginTitle: string;
    stackTitle: string;
    visitLink: string;
    prevBook: string;
    nextBook: string;
    closeBtn: string;
  };
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const focusable = dialogRef.current?.querySelector<HTMLElement>("button, a[href]");
    focusable?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const elements = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]"));
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-3 sm:p-6" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={project.title[lang]}
        className="sketch-card relative max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-[var(--card-bg)] p-4 sm:p-6"
      >
        <button
          type="button"
          onClick={onClose}
          className="sketch-btn absolute right-4 top-4 z-20 min-h-11 px-3 py-2 text-sm font-bold"
          style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}
        >
          {labels.closeBtn}
        </button>

        <div className="grid gap-4 md:grid-cols-2">
          <section className="relative min-h-[360px] rounded-xl border-2 p-5" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>
            <p className="font-hand text-sm font-bold" style={{ color: "var(--vermilion)" }}>{labels.leftPageTag}</p>
            <h2 className="mt-3 font-serif text-3xl font-bold">{project.title[lang]}</h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--graphite)" }}>{project.summary[lang]}</p>
            {page === 0 && (
              <>
                <h3 className="mt-6 font-serif text-xl font-bold">{labels.challengeTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed">{pick(project.challenge, lang) ?? "—"}</p>
              </>
            )}
            {page === 1 && (
              <>
                <h3 className="mt-6 font-serif text-xl font-bold">{labels.marginTitle}</h3>
                <p className="mt-2 font-hand text-xl" style={{ color: "var(--cobalt)" }}>{pick(project.insight, lang) ?? "—"}</p>
              </>
            )}
            <span className="absolute bottom-5 left-5 font-hand text-lg" style={{ color: "var(--graphite)" }}>p.{page + 1}/2</span>
          </section>

          <section className="relative min-h-[360px] rounded-xl border-2 p-5" style={{ borderColor: "var(--ink)", backgroundColor: "var(--card-bg)" }}>
            <p className="font-hand text-sm font-bold" style={{ color: "var(--cobalt)" }}>{labels.rightPageTag}</p>
            <h3 className="mt-3 font-serif text-xl font-bold">{labels.archTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed">{pick(project.architecture, lang) ?? "—"}</p>
            <h4 className="mt-6 font-hand text-lg font-bold">{labels.stackTitle}</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-md border-2 px-2 py-1 text-xs font-semibold" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>
                  {tag}
                </span>
              ))}
            </div>
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="sketch-btn mt-6 inline-flex min-h-11 items-center px-4 py-2 text-sm font-bold">
                {labels.visitLink}
              </a>
            )}
            <WaxSealBadge text={project.num.replace(/\D/g, "")} className="absolute bottom-5 right-5" />
          </section>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t-2 border-dashed pt-4 sm:flex-row" style={{ borderColor: "var(--border-soft)" }}>
          <div className="flex gap-2">
            <button
              type="button"
              className="sketch-btn min-h-11 px-4 py-2 text-sm font-bold"
              onClick={() => {
                playStudioSound(soundOn, "page");
                setPage((p) => (p === 0 ? 1 : 0));
              }}
            >
              {page === 0 ? labels.nextBook : labels.prevBook}
            </button>
            <button
              type="button"
              className="sketch-btn min-h-11 px-4 py-2 text-sm font-bold"
              onClick={() => {
                playStudioSound(soundOn, "page");
                onChangeProject(-1);
                setPage(0);
              }}
            >
              ← {lang === "id" ? "Proyek" : "Project"}
            </button>
            <button
              type="button"
              className="sketch-btn min-h-11 px-4 py-2 text-sm font-bold"
              onClick={() => {
                playStudioSound(soundOn, "page");
                onChangeProject(1);
                setPage(0);
              }}
            >
              {lang === "id" ? "Proyek" : "Project"} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
