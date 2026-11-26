"use client";

import { useState } from "react";
import { certificates } from "@/data/certificates";
import type { Localized } from "@/data/site";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { PaperReveal, WaxSealBadge } from "@/components/interactive/CraftPrimitives";
import { SpatialStage3D } from "@/components/interactive/SpatialStage3D";
import { CertificateStageCard } from "@/components/interactive/StageCards";
import { HandCrosshatchedMeter } from "@/components/interactive/HandCrosshatchedMeter";

const disciplines: { id: string; tier: "regular" | "daily" | "working"; colorVar: string; title: Localized; level: Localized }[] = [
  { id: "fe", tier: "regular", colorVar: "var(--vermilion)", title: { en: "Frontend build", id: "Bangun Frontend" }, level: { en: "Builds regularly", id: "Rutin membangun" } },
  { id: "ops", tier: "daily", colorVar: "var(--cobalt)", title: { en: "Operations & audit", id: "Operasional & audit" }, level: { en: "Daily practice", id: "Latihan harian" } },
  { id: "tools", tier: "working", colorVar: "var(--ochre)", title: { en: "Tooling & workflow", id: "Tooling & alur kerja" }, level: { en: "Working knowledge", id: "Pengetahuan kerja" } },
  { id: "learn", tier: "regular", colorVar: "var(--vermilion)", title: { en: "Continuous learning", id: "Belajar berkelanjutan" }, level: { en: "Active learning", id: "Belajar aktif" } },
];

const notes: { id: string; date: string; tag: Localized; title: Localized; body: Localized; tip: Localized }[] = [
  {
    id: "note-1",
    date: "2025",
    tag: { en: "Web Practice", id: "Latihan Web" },
    title: { en: "Build the page you can actually finish", id: "Bangun halaman yang benar-benar bisa diselesaikan" },
    body: {
      en: "Short PRDs keep a personal project honest: one structure, one clear action, one honest note about what is done.",
      id: "PRD singkat menjaga proyek pribadi tetap jujur: satu struktur, satu aksi jelas, dan satu catatan apa yang sudah selesai.",
    },
    tip: { en: "Finish before adding features.", id: "Selesaikan dulu sebelum menambah fitur." },
  },
  {
    id: "note-2",
    date: "2024",
    tag: { en: "Operations", id: "Operasional" },
    title: { en: "Stock audit taught me interface discipline", id: "Audit stok mengajarkan disiplin antarmuka" },
    body: {
      en: "Every count needs a source, every exception needs a note. The same discipline makes forms and dashboards easier to trust.",
      id: "Setiap hitungan butuh sumber, setiap pengecualian butuh catatan. Disiplin yang sama membuat form dan dashboard lebih dipercaya.",
    },
    tip: { en: "Make the record easy to check.", id: "Buat catatan mudah diperiksa." },
  },
  {
    id: "note-3",
    date: "2026",
    tag: { en: "Food Brand", id: "Brand Kuliner" },
    title: { en: "Warm brands still need fast pages", id: "Brand hangat tetap butuh halaman cepat" },
    body: {
      en: "Running Mochi Ayu showed that a friendly story and a thumb-friendly ordering path must arrive together.",
      id: "Menjalankan Mochi Ayu menunjukkan bahwa cerita yang ramah dan jalur pemesanan yang nyaman harus hadir bersamaan.",
    },
    tip: { en: "Real customers decide", id: "Pelanggan nyata yang memutuskan" },
  },
];

export function SketchpadSection() {
  const { dictionary, lang } = usePortfolio();
  const copy = dictionary.sketchpad;
  const [openNote, setOpenNote] = useState<string | null>("note-1");
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="sketchpad" className="scroll-mt-24 px-5 py-28 md:py-40">
      <div className="mx-auto max-w-6xl space-y-14">
        <PaperReveal>
          <p className="font-hand text-xl font-bold" style={{ color: "var(--vermilion)" }}>{copy.pageNote}</p>
          <h2 className="mt-1 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {copy.titlePre} <span className="italic" style={{ color: "var(--cobalt)" }}>{copy.titleAccent}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--graphite)" }}>{copy.subtitle}</p>
        </PaperReveal>

        <div>
          <h3 className="font-serif text-2xl font-bold">{copy.metersHeading}</h3>
          <p className="mt-1 text-sm" style={{ color: "var(--graphite)" }}>{copy.metersNote}</p>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {disciplines.map((item) => (
              <HandCrosshatchedMeter key={item.id} tier={item.tier} colorVar={item.colorVar} label={item.title[lang]} levelLabel={item.level[lang]} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-2xl font-bold">{copy.notesHeading}</h3>
          <p className="mt-1 text-sm" style={{ color: "var(--graphite)" }}>{copy.notesSub}</p>
          <div className="mt-5 space-y-3">
            {notes.map((note) => {
              const open = openNote === note.id;
              return (
                <article key={note.id} className="sketch-card bg-[var(--card-bg)]">
                  <button
                    type="button"
                    onClick={() => setOpenNote(open ? null : note.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={open}
                  >
                    <span>
                      <span className="font-hand text-base font-bold" style={{ color: "var(--vermilion)" }}>{note.date} · {note.tag[lang]}</span>
                      <span className="mt-1 block font-serif text-lg font-bold">{note.title[lang]}</span>
                    </span>
                    <span aria-hidden="true" className="text-xl">{open ? "−" : "+"}</span>
                  </button>
                  {open && (
                    <div className="border-t-2 border-dashed px-5 py-4" style={{ borderColor: "var(--border-soft)" }}>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--graphite)" }}>{note.body[lang]}</p>
                      <p className="mt-3 font-hand text-lg" style={{ color: "var(--cobalt)" }}>✎ {note.tip[lang]}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3">
            <WaxSealBadge text="ID" />
            <h3 className="font-serif text-2xl font-bold">{copy.cardsHeading}</h3>
          </div>
          <p className="mt-2 font-hand text-lg" style={{ color: "var(--graphite)" }}>{copy.cardsHint}</p>
          <div className="mt-6">
            <SpatialStage3D
              items={certificates}
              getKey={(certificate) => certificate.id}
              ariaLabel={lang === "id" ? "Panggung sertifikat 3D" : "3D certificate stage"}
              activeIndex={activeIndex}
              onActiveChange={setActiveIndex}
              renderCard={(certificate) => (
                <CertificateStageCard
                  certificate={certificate}
                  lang={lang}
                  flipped={Boolean(flipped[certificate.id])}
                  onFlip={() => setFlipped((state) => ({ ...state, [certificate.id]: !state[certificate.id] }))}
                />
              )}
              labelForIndex={(index) => `${certificates[index]?.title[lang] ?? ""} · ${index + 1}/${certificates.length}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
