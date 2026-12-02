"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import type { Dictionary } from "@/data/dictionary";

type Story = Dictionary["story"];
type FolderTarget = "projects" | "certificates";

// TODO: replace with /images/projects/*.webp screenshots once the projects are finalised.
const PROJECT_FOLDER_PREVIEW_IMAGES = [
  "/images/certificates/ms-azure.webp",
  "/images/certificates/ms-fabric.webp",
  "/images/certificates/javascript-dom.webp",
] as const;

const CERTIFICATE_FOLDER_PREVIEW_IMAGES = [
  "/images/certificates/certified-generatif-ai-muhamad-refaldo.webp",
  "/images/certificates/certified-frontend-alibaba-cloud-muhamad-refaldo.webp",
  "/images/certificates/cloud-ai-dicoding-muhamad-refaldo.webp",
] as const;

const SHEET_POSITIONS = ["left", "mid", "right"] as const;

/** Prefers real project previews when `previewImage` exists, else the temporary certificate set. */
function projectPreviewImages(): readonly string[] {
  const candidates = projects.slice(0, 3).map((project) => project.previewImage);
  if (candidates.every((src): src is string => Boolean(src))) return candidates;
  return PROJECT_FOLDER_PREVIEW_IMAGES;
}

function FolderCard({
  copy,
  id,
  title,
  sub,
  count,
  itemsLabel,
  images,
  accent,
  expanded,
  onToggle,
  onNavigate,
  toggleRef,
}: {
  copy: Story;
  id: FolderTarget;
  title: string;
  sub: string;
  count: number;
  itemsLabel: string;
  images: readonly string[];
  accent: "vermilion" | "cobalt";
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  toggleRef: (node: HTMLButtonElement | null) => void;
}) {
  return (
    <article
      data-story-act="folder"
      data-accent={accent}
      data-state={expanded ? "expanded" : "stored"}
      className="story-folder group relative block w-full text-left"
      style={{ "--folder-delay": id === "certificates" ? "140ms" : "0ms" } as React.CSSProperties}
    >
      <div className="story-folder-stage relative h-[300px] w-full md:h-[360px]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-9 rounded-[18px] border-2"
          style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}
        />
        <div
          aria-hidden="true"
          className="absolute left-5 top-4 h-9 w-28 rounded-t-[12px] border-2 border-b-0"
          style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}
        />

        <div className="absolute inset-x-6 bottom-[38%] top-[78px] md:top-[90px]">
          {images.slice(0, 3).map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              data-sheet={SHEET_POSITIONS[index]}
              tabIndex={expanded ? 0 : -1}
              aria-hidden={!expanded}
              aria-label={expanded ? copy.folderDeck.action[id] : undefined}
              onClick={expanded ? onNavigate : undefined}
              className="story-folder-sheet absolute top-0 w-[62%] max-md:w-[60%] cursor-pointer text-left"
            >
              <span className="block rounded-[7px] border-2 p-1 shadow-[3px_4px_0_var(--shadow-hard)]" style={{ borderColor: "var(--ink)", backgroundColor: "var(--card-bg)" }}>
                <span className="relative block aspect-[16/10] overflow-hidden rounded-[3px]">
                  <Image src={src} alt="" fill sizes="(max-width: 767px) 42vw, 190px" className="object-cover" />
                </span>
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          ref={toggleRef}
          className="absolute inset-0 z-[25] cursor-pointer"
          aria-expanded={expanded}
          aria-controls={`folder-panel-${id}`}
          aria-label={`${expanded ? copy.folderDeck.closeFolder : copy.folderDeck.openFolder} ${title}`}
          onClick={onToggle}
        />

        <div className="story-folder-flap absolute inset-x-0 bottom-0 z-20 h-[70%]">
          <div id={`folder-panel-${id}`} className="story-folder-pocket relative flex h-full flex-col justify-end overflow-hidden px-5 pb-5 pt-12" style={{ backgroundColor: "var(--card-bg)" }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-[2] h-full w-full" aria-hidden="true">
              <path d="M1 11 L50 1 L99 11 L99 99 L1 99 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            </svg>

            <span className="pointer-events-none relative z-[2] flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: `var(--${accent})` }} aria-hidden="true" />
              <span className="font-hand text-xs font-bold uppercase tracking-wide" style={{ color: `var(--${accent})` }}>
                {count} {itemsLabel}
              </span>
            </span>
            <span className="pointer-events-none relative z-[2] mt-1 block font-serif text-xl font-bold leading-tight sm:text-2xl">{title}</span>
            <span className="pointer-events-none relative z-[2] mt-1 block pr-16 text-xs leading-snug sm:pr-24" style={{ color: "var(--graphite)" }}>{sub}</span>
            <span className="story-folder-arrow pointer-events-none relative z-[3] mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 font-hand text-sm font-bold" style={{ color: "var(--ink)" }}>
              {copy.folderDeck.hint} <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          data-accent={accent}
          className="story-folder-action absolute bottom-3.5 right-3 z-30 min-h-9 rounded-full border-2 px-3 py-1.5 font-hand text-sm font-bold"
          aria-label={copy.folderDeck.action[id]}
          onClick={() => {
            if (expanded) {
              onNavigate();
              return;
            }
            onToggle();
          }}
        >
          <span className="story-folder-action-compact" aria-hidden="true">•••</span>
          <span className="story-folder-action-label">{copy.folderDeck.action[id]}</span>
        </button>
      </div>
    </article>
  );
}

export function AboutFolderDeck({
  copy,
  onOpenFolder,
}: {
  copy: Story;
  onOpenFolder?: (target: FolderTarget) => void;
}) {
  const { openPortfolio } = usePortfolio();
  const deck = copy.folderDeck;
  const deckRef = useRef<HTMLDivElement>(null);
  const toggleRefs = useRef<Record<FolderTarget, HTMLButtonElement | null>>({ projects: null, certificates: null });
  const [expanded, setExpanded] = useState<FolderTarget | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const node = deckRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) setEntered(true);
        else if (entry.boundingClientRect.top > 0) setEntered(false);
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setExpanded((current) => {
        if (current) toggleRefs.current[current]?.focus();
        return null;
      });
    };
    const onPointerDown = (event: PointerEvent) => {
      if (deckRef.current?.contains(event.target as Node)) return;
      setExpanded(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const toggle = useCallback((target: FolderTarget) => {
    setExpanded((current) => (current === target ? null : target));
  }, []);

  const navigate = useCallback(
    (target: FolderTarget) => {
      setExpanded(null);
      if (onOpenFolder) {
        onOpenFolder(target);
        return;
      }
      openPortfolio(target);
    },
    [onOpenFolder, openPortfolio],
  );

  return (
    <div ref={deckRef} data-story-act="folders" data-entered={entered ? "true" : "false"} className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 lg:mt-24 lg:gap-10">
      <FolderCard
        copy={copy}
        id="projects"
        title={deck.projects.title}
        sub={deck.projects.sub}
        count={projects.length}
        itemsLabel={deck.items}
        images={projectPreviewImages()}
        accent="vermilion"
        expanded={expanded === "projects"}
        onToggle={() => toggle("projects")}
        onNavigate={() => navigate("projects")}
        toggleRef={(node) => {
          toggleRefs.current.projects = node;
        }}
      />
      <FolderCard
        copy={copy}
        id="certificates"
        title={deck.certificates.title}
        sub={deck.certificates.sub}
        count={certificates.length}
        itemsLabel={deck.items}
        images={CERTIFICATE_FOLDER_PREVIEW_IMAGES}
        accent="cobalt"
        expanded={expanded === "certificates"}
        onToggle={() => toggle("certificates")}
        onNavigate={() => navigate("certificates")}
        toggleRef={(node) => {
          toggleRefs.current.certificates = node;
        }}
      />
    </div>
  );
}
