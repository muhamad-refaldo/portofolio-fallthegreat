"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { usePortfolio } from "@/components/site/PortfolioShell";

export function HeroSection() {
  const { dictionary, scrollToSection, theme } = usePortfolio();
  const { reducedMotion } = usePortfolio();
  const copy = dictionary.hero;
  const [mounted, setMounted] = useState(false);
  const [mobileCopyFade, setMobileCopyFade] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const paperOpacity = useMotionValue(1);
  const chalkOpacity = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const mountainScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.04]);
  const leftX = useTransform(scrollYProgress, [0, 0.45], ["0vw", "-115vw"]);
  const leftY = useTransform(scrollYProgress, [0, 0.45], ["0vh", "38vh"]);
  const rightX = useTransform(scrollYProgress, [0, 0.45], ["0vw", "115vw"]);
  const rightY = useTransform(scrollYProgress, [0, 0.45], ["0vh", "38vh"]);
  const treeScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.18]);
  const treeOpacity = useTransform(scrollYProgress, [0.08, 0.45], [1, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const copyOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const copyY = useTransform(scrollYProgress, [0.55, 0.7], [18, 6]);
  const mobileCopyOpacity = useTransform(scrollYProgress, [0.52, 0.66], [0, 1]);
  const mobileCopyY = useTransform(scrollYProgress, [0.52, 0.66], [18, 6]);
  const copyExitOpacity = useTransform(scrollYProgress, [0.78, 0.93], [1, 0]);
  const copyExitY = useTransform(scrollYProgress, [0.78, 0.93], [0, -18]);
  const fadeOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);

  useEffect(() => {
    const applyTheme = () => {
      const activeTheme = document.documentElement.dataset.theme === "chalk" ? "chalk" : "paper";
      paperOpacity.set(activeTheme === "chalk" ? 0 : 1);
      chalkOpacity.set(activeTheme === "chalk" ? 1 : 0);
    };
    applyTheme();
    const media = window.matchMedia("(max-width: 767px)");
    const syncMobile = () => setMobileCopyFade(media.matches);
    syncMobile();
    media.addEventListener("change", syncMobile);
    const frame = requestAnimationFrame(() => setMounted(true));
    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", syncMobile);
      observer.disconnect();
    };
  }, [chalkOpacity, paperOpacity]);

  return (
    <section
      id="cover"
      ref={sectionRef}
      className={`hero-opening scroll-mt-24 bg-[var(--bg)]${reducedMotion ? " hero-opening--still" : ""}`}
    >
      <div className="hero-opening__sticky">
        <motion.div className="hero-opening__media" aria-hidden="true" style={reducedMotion ? undefined : { scale: mountainScale }}>
          <motion.div className="hero-opening__mountain-layer duration-500" style={{ opacity: paperOpacity }}>
            <Image
              src="/images/hero-salak-light.webp"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="hero-opening__mountain"
            />
          </motion.div>
          <motion.div className="hero-opening__mountain-layer duration-500" style={{ opacity: chalkOpacity }}>
            <Image
              src="/images/hero-salak-dark.webp"
              alt=""
              fill
              preload={false}
              fetchPriority="auto"
              sizes="100vw"
              className="hero-opening__mountain"
            />
          </motion.div>
          <div className={`hero-opening__scrim${mounted && theme === "chalk" ? " hero-opening__scrim--chalk" : ""}`} />
        </motion.div>

        {!reducedMotion && (
          <>
            <motion.div className="hero-opening__trees hero-opening__trees--left" aria-hidden="true" style={{ x: leftX, y: leftY, scale: treeScale, opacity: treeOpacity }}>
              <picture className="hero-opening__tree-frame">
                <source media="(max-width: 767px)" srcSet="/images/hero-tree-mobile-left.webp" />
                <Image src="/images/hero-trees-left.webp" alt="" fill sizes="(max-width: 767px) 50vw, 70vw" className="hero-opening__tree" />
              </picture>
            </motion.div>
            <motion.div className="hero-opening__trees hero-opening__trees--right" aria-hidden="true" style={{ x: rightX, y: rightY, scale: treeScale, opacity: treeOpacity }}>
              <picture className="hero-opening__tree-frame">
                <source media="(max-width: 767px)" srcSet="/images/hero-tree-mobile-right.webp" />
                <Image src="/images/hero-trees-right.webp" alt="" fill sizes="(max-width: 767px) 50vw, 70vw" className="hero-opening__tree" />
              </picture>
            </motion.div>
          </>
        )}

        <motion.div
          className="hero-opening__copy"
          style={{
            opacity: reducedMotion ? 1 : mobileCopyFade ? mobileCopyOpacity : copyOpacity,
            y: reducedMotion ? 0 : mobileCopyFade ? mobileCopyY : copyY,
          }}
        >
          <motion.div
            className="hero-opening__copy-exit"
            style={reducedMotion || !mobileCopyFade ? undefined : { opacity: copyExitOpacity, y: copyExitY }}
          >
            <p className="hero-opening__welcome font-serif font-bold">{copy.welcome}</p>
            <h1 className="font-serif font-bold">{copy.name}</h1>
            <p className="hero-opening__role">{copy.role}</p>
            <button
              type="button"
              onClick={() => scrollToSection("works")}
              className="sketch-btn hero-opening__cta"
            >
              {copy.ctaPrimary}
            </button>
          </motion.div>
        </motion.div>

        {!reducedMotion && (
          <motion.p className="hero-opening__hint font-hand" style={{ opacity: hintOpacity }} aria-hidden="true">
            {copy.scrollHint} ↓
          </motion.p>
        )}

        {!reducedMotion && (
          <motion.div className="hero-opening__fade h-64 md:h-80" aria-hidden="true" style={{ opacity: fadeOpacity }} />
        )}
      </div>
    </section>
  );
}
