"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Certificate } from "@/data/certificates";
import type { Dictionary } from "@/data/dictionary";
import { useDialogLock } from "./useDialogLock";

type Copy = Dictionary["portfolio"]["modal"];

export function CertificateLightbox({
  certificate,
  index,
  total,
  lang,
  copy,
  reducedMotion,
  onClose,
  onStep,
}: {
  certificate: Certificate;
  index: number;
  total: number;
  lang: "en" | "id";
  copy: Copy;
  reducedMotion: boolean;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  const [zoom, setZoom] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [zoomFor, setZoomFor] = useState(certificate.id);
  if (zoomFor !== certificate.id) {
    setZoomFor(certificate.id);
    setZoom(false);
    setFlipped(false);
  }

  useDialogLock(panelRef, onClose);


  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onStep(-1);
      if (event.key === "ArrowRight") onStep(1);
      if (event.key.toLowerCase() === "f") {
        setZoom(false);
        setFlipped((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  const stop = useCallback((event: React.MouseEvent) => event.stopPropagation(), []);
  const flip = useCallback(() => {
    setZoom(false);
    setFlipped((v) => !v);
  }, []);

  return createPortal(
    <motion.div
      className="portfolio-modal fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.16 }}
      onMouseDown={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        tabIndex={-1}
        onMouseDown={stop}
        className="sketch-card relative flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden bg-[var(--card-bg)]"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 26 }}
      >
        <div className="flex items-start justify-between gap-3 p-4 pb-2">
          <div className="min-w-0">
            <p className="font-hand text-sm font-bold" style={{ color: "var(--cobalt)" }}>
              {copy.certTag} · {String(index + 1).padStart(2, "0")} {copy.of} {String(total).padStart(2, "0")}
            </p>
            <h2 id="cert-modal-title" className="mt-1 truncate font-serif text-lg font-bold">{certificate.title[lang]}</h2>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--graphite)" }}>
              <span>{certificate.issuer[lang]} · {copy.issued} {certificate.date}</span>
              {certificate.duration && (
                <span className="rounded-full border px-2 py-0.5 font-hand" style={{ borderColor: "var(--cobalt)", color: "var(--cobalt)" }}>
                  {certificate.duration[lang]}
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="sketch-btn min-h-11 min-w-11 shrink-0 px-3 text-lg font-bold"
            style={{ backgroundColor: "var(--cobalt)", color: "#FAF6EE" }}
          >
            ×
          </button>
        </div>

        <div className="cert-flip flex-1 overflow-auto px-4">
          <div className={`cert-flip__inner ${flipped ? "is-flipped" : ""}`}>
            <div
              className="cert-flip__face cert-flip__face--front"
              onClick={() => {
                if (zoom) {
                  setZoom(false);
                  return;
                }
                flip();
              }}
            >
              <div className={`cert-frame mx-auto w-fit ${zoom ? "cert-frame--zoom" : ""}`}>
                <Image
                  key={certificate.id}
                  src={certificate.image}
                  alt={certificate.alt[lang]}
                  width={1600}
                  height={1067}
                  sizes="(max-width: 767px) 96vw, 900px"
                  style={zoom ? { width: "160%", maxWidth: "none", height: "auto" } : undefined}
                  className={`h-auto w-auto object-contain ${zoom ? "max-h-none max-w-none" : "max-h-[62dvh] max-w-full"}`}
                />
              </div>
            </div>

            <div className="cert-flip__face cert-flip__face--back" onClick={flip}>
              <div className="cert-note">
                <p className="cert-note__tag">{copy.learned} · {copy.of} {String(total).padStart(2, "0")}</p>
                <p className="cert-note__summary">{certificate.summary[lang]}</p>
                <ul className="cert-note__list">
                  {certificate.highlights[lang].map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="cert-note__skills">
                  {certificate.skills.map((skill) => (
                    <span key={skill} className="cert-note__skill">{skill}</span>
                  ))}
                </div>
                <p className="cert-note__hint">↻ {copy.clickBack}</p>
              </div>
            </div>
            <p className="cert-flip__hint" aria-hidden="true">{copy.clickFlip}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t-2 border-dashed p-4 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "var(--border-soft)" }}>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onStep(-1)} aria-label={copy.prev} className="sketch-btn min-h-11 px-3 py-2 text-sm font-bold">←</button>
            <button type="button" onClick={() => onStep(1)} aria-label={copy.next} className="sketch-btn min-h-11 px-3 py-2 text-sm font-bold">{copy.next}</button>
            <button type="button" onClick={() => setZoom((z) => !z)} disabled={flipped} className="sketch-btn min-h-11 px-3 py-2 text-sm font-bold">
              {zoom ? copy.zoomFit : copy.zoomIn}
            </button>
            <button
              type="button"
              onClick={flip}
              aria-pressed={flipped}
              className="sketch-btn min-h-11 px-3 py-2 text-sm font-bold"
              style={{ backgroundColor: "var(--cobalt)", color: "#FAF6EE" }}
            >
              {flipped ? copy.flipBack : copy.flip}
            </button>
          </div>
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-btn inline-flex min-h-11 items-center justify-center px-4 py-2 text-sm font-bold"
              style={{ backgroundColor: "var(--cobalt)", color: "#FAF6EE" }}
            >
              {copy.verify}
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export function CertificateLightboxHost(props: { open: boolean; onClose: () => void } & Omit<React.ComponentProps<typeof CertificateLightbox>, "onClose">) {
  const { open, ...rest } = props;
  return <AnimatePresence>{open ? <CertificateLightbox key={rest.certificate.id} {...rest} /> : null}</AnimatePresence>;
}
