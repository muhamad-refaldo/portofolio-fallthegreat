"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { StampPop, WashiTape } from "@/components/interactive/CraftPrimitives";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

function HeaderReveal({ children }: { children: React.ReactNode }) {
  return <header className="sticky top-0 z-[70] h-0 pointer-events-auto">{children}</header>;
}

export function PaperHeader() {
  const { dictionary, lang, setLang, activePage, scrollToSection, navStage, reducedMotion } = usePortfolio();
  const [mobileMenuStage, setMobileMenuStage] = useState<typeof navStage | null>(null);
  const [stamp, setStamp] = useState(0);
  const full = navStage === "full";
  const compact = navStage === "compact";
  const mobileOpen = mobileMenuStage === navStage && mobileMenuStage === "full";
  const toggleMobile = () => setMobileMenuStage((current) => (current === navStage ? null : navStage));
  const closeMobile = () => setMobileMenuStage(null);
  const transition = { duration: reducedMotion ? 0 : 0.2, ease: "easeOut" as const };

  if (navStage === "opening") {
    return (
      <HeaderReveal>
        <ThemeToggle
          className="opening-theme-toggle fixed left-1/2 top-5 -translate-x-1/2 z-[80] flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3 text-xs font-bold"
          showLabel={false}
          testId="opening-theme-toggle"
        />
      </HeaderReveal>
    );
  }

  return (
    <HeaderReveal>
      <AnimatePresence mode="wait" initial={false}>
        {full ? (
          <motion.div
            key="full-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={transition}
          >
            <div className="px-3 pt-3 sm:px-8">
              <div data-testid="header-bar" className="header-bar relative mx-auto flex max-w-6xl items-center justify-between gap-2 overflow-hidden rounded-2xl border-2 px-3 py-2.5 shadow-[4px_4px_0_var(--shadow-hard)] transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] sm:px-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:overflow-visible" style={{ backgroundColor: "var(--header-bg)", borderColor: "var(--ink)" }}>
                <WashiTape color="ochre" className="absolute -top-2.5 left-12 hidden h-4 w-16 -rotate-3 lg:block" />
                <StampPop token={stamp} />
                <button type="button" onClick={() => scrollToSection("cover")} className="min-w-0 shrink justify-self-start font-serif text-sm font-bold italic tracking-tight sm:text-2xl">
                  Muhamad <span>Refaldo<span style={{ color: "var(--vermilion)" }}>.</span></span>
                </button>

                <nav className="pill-nav hidden justify-self-center items-center transition-all duration-300 lg:flex" aria-label={lang === "id" ? "Navigasi halaman" : "Page navigation"}>
                  {dictionary.nav.map((item) => {
                    const active = activePage === item.id;
                    return (
                      <button key={item.id} type="button" onClick={() => { scrollToSection(item.id); closeMobile(); }} className={cn("pill-nav-item group relative cursor-pointer", active && "pill-nav-active")}>
                        <span className="font-hand mr-1 text-sm" style={{ color: "var(--vermilion)" }}>{item.num}</span>
                        {item.label}
                      </button>
                    );
                  })}
                </nav>

                <div className="flex shrink-0 items-center justify-self-end gap-1 sm:gap-2">
                  <div className="inline-flex rounded-full border-2 p-0.5 text-[10px] font-bold sm:text-[11px]" style={{ borderColor: "var(--ink)", backgroundColor: "var(--paper-alt)" }}>
                    {(["en", "id"] as const).map((item) => (
                      <button key={item} type="button" onClick={() => { setLang(item); setStamp((n) => n + 1); }} className="header-tool-btn min-h-9 cursor-pointer rounded-full px-1.5 uppercase sm:px-2" style={{ backgroundColor: lang === item ? "var(--vermilion)" : "transparent", color: lang === item ? "#FAF6EE" : "var(--graphite)" }} aria-pressed={lang === item}>
                        {item}
                      </button>
                    ))}
                  </div>

                  <ThemeToggle className="flex min-h-11 items-center gap-1.5 rounded-full border-2 px-2 text-xs font-bold sm:px-3" showLabel={false} />

                  <button data-testid="mobile-menu" type="button" onClick={toggleMobile} className="min-h-11 cursor-pointer rounded-xl border-2 px-2 text-sm font-bold sm:px-2.5 lg:hidden" style={{ borderColor: "var(--ink)", backgroundColor: "var(--card-bg)" }} aria-label={lang === "id" ? "Buka menu" : "Open menu"} aria-expanded={mobileOpen}>
                    {mobileOpen ? "✕" : "☰"}
                  </button>
                </div>
              </div>

              {mobileOpen && (
                <div className="mx-auto mt-2 grid max-w-6xl grid-cols-2 gap-2 rounded-2xl border-2 p-3 shadow-[4px_4px_0_var(--shadow-hard)] lg:hidden" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--ink)" }}>
                  {dictionary.nav.map((item) => (
                    <button key={item.id} type="button" onClick={() => { scrollToSection(item.id); closeMobile(); }} className="min-h-14 cursor-pointer rounded-xl border-2 p-2.5 text-left text-sm font-bold" style={{ borderColor: "var(--ink)", backgroundColor: activePage === item.id ? "var(--ochre-soft)" : "var(--paper-alt)" }}>
                      <span className="font-hand mr-1.5 text-base" style={{ color: "var(--vermilion)" }}>{item.num}.</span>{item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ) : compact ? (
          <motion.div
            key="compact-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={transition}
          >
            <div className="px-3 pt-3 sm:px-8">
              <div data-testid="compact-nav" className="header-bar compact relative mx-auto flex w-fit max-w-[calc(100vw_-_16px)] items-center justify-center gap-3 rounded-2xl p-0">
                <nav className="pill-nav compact-nav flex w-fit max-w-[calc(100vw_-_16px)] items-center gap-1" aria-label={lang === "id" ? "Navigasi halaman" : "Page navigation"}>
                  {dictionary.nav.map((item) => {
                    const active = activePage === item.id;
                    return (
                      <button key={item.id} type="button" onClick={() => scrollToSection(item.id)} className={cn("pill-nav-item compact-item group relative cursor-pointer", active && "pill-nav-active")}>
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </HeaderReveal>
  );
}
