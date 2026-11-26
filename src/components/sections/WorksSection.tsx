"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { PaperReveal } from "@/components/interactive/CraftPrimitives";
import { SpatialStage3D } from "@/components/interactive/SpatialStage3D";
import { ProjectStageCard } from "@/components/interactive/StageCards";
import { OpenBookModal } from "@/components/interactive/OpenBookModal";
import { playStudioSound } from "@/lib/audio";
import { cn } from "@/lib/utils";

export function WorksSection() {
  const { dictionary, lang, soundOn } = usePortfolio();
  const copy = dictionary.works;
  const [filter, setFilter] = useState<string>("all");
  const [view, setView] = useState<"stage" | "grid">("stage");
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  const changeProject = (direction: number) => {
    if (!openProject) return;
    const index = projects.findIndex((project) => project.id === openProject.id);
    setOpenProject(projects[Math.max(0, Math.min(projects.length - 1, index + direction))]);
  };

  return (
    <section id="works" className="scroll-mt-24 px-5 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <PaperReveal>
          <p className="font-hand text-xl font-bold" style={{ color: "var(--vermilion)" }}>{copy.pageNote}</p>
          <h2 className="mt-1 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {copy.titlePre} <span className="italic" style={{ color: "var(--vermilion)" }}>{copy.titleAccent}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--graphite)" }}>{copy.subtitle}</p>
        </PaperReveal>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={lang === "id" ? "Filter proyek" : "Filter projects"}>
            {copy.filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playStudioSound(soundOn, "tap");
                  setFilter(item.id);
                  setActiveIndex(0);
                }}
                className="sketch-btn min-h-11 px-4 py-2 text-xs font-bold sm:text-sm"
                style={{ backgroundColor: filter === item.id ? "var(--vermilion)" : "var(--card-bg)", color: filter === item.id ? "#FAF6EE" : "var(--ink)" }}
                aria-pressed={filter === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-xl border-2 p-1" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>
            <button
              type="button"
              onClick={() => setView("stage")}
              className={cn("min-h-11 rounded-lg px-4 text-sm font-bold", view === "stage" && "bg-[var(--ink)] text-[var(--bg)]")}
              aria-pressed={view === "stage"}
            >
              {copy.viewDeck}
            </button>
            <button
              type="button"
              onClick={() => setView("grid")}
              className={cn("min-h-11 rounded-lg px-4 text-sm font-bold", view === "grid" && "bg-[var(--ink)] text-[var(--bg)]")}
              aria-pressed={view === "grid"}
            >
              {copy.viewGrid}
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-20 text-center font-hand text-xl" style={{ color: "var(--graphite)" }}>
            {lang === "id" ? "Belum ada proyek di kategori ini." : "No projects in this category yet."}
          </p>
        ) : view === "stage" ? (
          <>
            <SpatialStage3D
              items={filtered}
              getKey={(project) => project.id}
              ariaLabel={lang === "id" ? "Panggung proyek 3D" : "3D project stage"}
              activeIndex={Math.min(activeIndex, filtered.length - 1)}
              onActiveChange={setActiveIndex}
              onActivate={setOpenProject}
              autoRoll
              paused={Boolean(openProject)}
              labelForIndex={(index) => `${filtered[index]?.title[lang] ?? ""} · ${index + 1}/${filtered.length}`}
              renderCard={(project, state) => (
                <ProjectStageCard project={project} lang={lang} state={state} onOpen={setOpenProject} soundOn={soundOn} />
              )}
            />
            <p className="mt-4 text-center font-hand text-lg" style={{ color: "var(--graphite)" }}>{copy.deckHint}</p>
          </>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <PaperReveal key={project.id}>
                <div className="h-[390px]">
                  <ProjectStageCard
                    project={project}
                    lang={lang}
                    state={{ active: true, offset: 0, index: 0 }}
                    onOpen={setOpenProject}
                    soundOn={soundOn}
                  />
                </div>
              </PaperReveal>
            ))}
          </div>
        )}
      </div>

      {openProject && (
        <OpenBookModal
          project={openProject}
          lang={lang}
          soundOn={soundOn}
          onClose={() => setOpenProject(null)}
          onChangeProject={changeProject}
          labels={copy.modal}
        />
      )}
    </section>
  );
}
