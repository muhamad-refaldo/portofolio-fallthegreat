"use client";

import Image from "next/image";
import type { Certificate } from "@/data/certificates";
import type { Project } from "@/data/projects";
import type { Lang, Localized } from "@/data/site";
import { BrassPushPin, WashiTape, WaxSealBadge } from "./CraftPrimitives";
import { ProjectSketchArtwork } from "./ProjectSketchArtwork";
import { playStudioSound } from "@/lib/audio";
import type { StageRenderState } from "./SpatialStage3D";

function pick(value: Localized, lang: Lang): string {
  return value[lang];
}

export function ProjectStageCard({
  project,
  lang,
  state,
  onOpen,
  soundOn,
}: {
  project: Project;
  lang: Lang;
  state: StageRenderState;
  onOpen: (project: Project) => void;
  soundOn: boolean;
}) {
  return (
    <article
      className="sketch-card flex h-[390px] flex-col justify-between bg-[var(--card-bg)] p-5 sm:h-[430px]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <WashiTape color="vermilion" className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
      <BrassPushPin className="-top-2 right-5" />
      <div className="flex items-center justify-between gap-2">
        <span className="font-hand text-lg font-bold" style={{ color: "var(--vermilion)" }}>
          {project.num} · {project.year}
        </span>
        <span className="rounded-full border-2 px-2.5 py-0.5 text-[11px] font-bold" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>
          {project.category === "ops" ? (lang === "id" ? "Operasional" : "Operations") : project.category === "ai" ? (lang === "id" ? "Eksperimen" : "Experiment") : lang === "id" ? "Web" : "Web"}
        </span>
      </div>

      <div className="aspect-[16/10] overflow-hidden rounded-lg border-2" style={{ borderColor: "var(--ink)" }}>
        <ProjectSketchArtwork project={project} />
      </div>

      <div>
        <h3 className="font-serif text-xl font-bold leading-snug">{pick(project.title, lang)}</h3>
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--graphite)" }}>
          {pick(project.summary, lang)}
        </p>
        {state.active && (
          <button
            type="button"
            className="sketch-btn mt-3 min-h-11 w-full px-4 py-2 text-sm font-bold"
            style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}
            onClick={() => {
              playStudioSound(soundOn, "page");
              onOpen(project);
            }}
          >
            {lang === "id" ? "Buka halaman →" : "Open spread →"}
          </button>
        )}
      </div>
    </article>
  );
}

export function CertificateStageCard({
  certificate,
  lang,
  flipped,
  onFlip,
}: {
  certificate: Certificate;
  lang: Lang;
  flipped: boolean;
  onFlip: () => void;
}) {
  const [month, ...rest] = certificate.date.split(" ");
  const year = rest.at(-1) ?? "";
  return (
    <button
      type="button"
      onClick={onFlip}
      className="sketch-card relative block h-[390px] w-full overflow-hidden bg-[var(--card-bg)] p-4 text-left"
      style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", transition: "transform 650ms cubic-bezier(0.22,1,0.36,1)" }}
      aria-label={flipped ? (lang === "id" ? "Balik ke depan" : "Flip to front") : (lang === "id" ? "Balik ke belakang" : "Flip to back")}
    >
      <div className="absolute inset-0 p-4" style={{ backfaceVisibility: "hidden" }}>
        <WashiTape color="ochre" className="-top-3 left-1/2 -translate-x-1/2" />
        <div className="relative h-[245px] overflow-hidden rounded-md border-2" style={{ borderColor: "var(--ink)" }}>
          <Image src={certificate.image} alt={pick(certificate.alt, lang)} fill sizes="(max-width: 640px) 300px, 395px" className="object-cover" />
        </div>
        <div className="mt-3 flex items-start justify-between gap-2">
          <div>
            <p className="font-hand text-base font-bold" style={{ color: "var(--vermilion)" }}>{month} {year}</p>
            <h3 className="font-serif text-lg font-bold leading-tight">{pick(certificate.title, lang)}</h3>
            <p className="text-xs" style={{ color: "var(--graphite)" }}>{pick(certificate.issuer, lang)}</p>
          </div>
          <WaxSealBadge text={certificate.credentialId ? certificate.credentialId.slice(0, 2).toUpperCase() : "ID"} />
        </div>
      </div>

      <div className="absolute inset-0 flex flex-col justify-between bg-[var(--paper-alt)] p-4" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
        <div className="border-b-2 border-dashed pb-2" style={{ borderColor: "var(--border-soft)" }}>
          <p className="font-serif text-lg font-bold italic">{pick(certificate.title, lang)}</p>
          <p className="font-hand text-base" style={{ color: "var(--vermilion)" }}>{pick(certificate.issuer, lang)}</p>
        </div>
        <ul className="space-y-2 text-xs leading-snug sm:text-sm">
          {certificate.points.map((point) => (
            <li key={point.en} className="flex gap-2">
              <span style={{ color: "var(--vermilion)" }}>✎</span>
              <span>{pick(point, lang)}</span>
            </li>
          ))}
          {certificate.credentialId && (
            <li className="font-semibold" style={{ color: "var(--cobalt)" }}>
              ID: {certificate.credentialId}
            </li>
          )}
        </ul>
        {certificate.verifyUrl ? (
          <a
            href={certificate.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="sketch-btn min-h-11 px-3 py-2 text-center text-xs font-bold"
            style={{ backgroundColor: "var(--card-bg)", color: "var(--ink)" }}
          >
            {lang === "id" ? "Verifikasi sertifikat ↗" : "Verify certificate ↗"}
          </a>
        ) : (
          <p className="font-hand text-base" style={{ color: "var(--graphite)" }}>
            {lang === "id" ? "Tautan verifikasi belum tersedia" : "Verification link unavailable"}
          </p>
        )}
      </div>
    </button>
  );
}
