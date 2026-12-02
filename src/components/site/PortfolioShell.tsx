"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { dictionaries, type Dictionary } from "@/data/dictionary";
import type { Lang, PortfolioTab } from "@/data/site";
import { playStudioSound } from "@/lib/audio";

type Theme = "paper" | "chalk";
export type NavStage = "opening" | "full" | "compact";

type PortfolioContextValue = {
  navStage: NavStage;
  reducedMotion: boolean;
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  dictionary: Dictionary;
  soundOn: boolean;
  activePage: string;
  scrollToSection: (id: string) => void;
  portfolioTab: PortfolioTab;
  portfolioJump: number;
  settlePortfolioTab: (tab: PortfolioTab) => void;
  openPortfolio: (tab: PortfolioTab) => void;
};

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const INITIAL_PORTFOLIO_VALUE: PortfolioContextValue = {
  navStage: "opening",
  reducedMotion: false,
  lang: "en",
  setLang: () => {},
  theme: "paper",
  setTheme: () => {},
  dictionary: dictionaries.en,
  soundOn: true,
  activePage: "cover",
  scrollToSection: () => {},
  portfolioTab: "projects",
  portfolioJump: 0,
  settlePortfolioTab: () => {},
  openPortfolio: () => {},
};

const FULL_PROGRESS = 0.45;
const STORY_ENTER_VH = 0.35;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function resolveInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("refaldo-lang");
  if (saved === "en" || saved === "id") return saved;
  return navigator.language.toLowerCase().startsWith("id") ? "id" : "en";
}

function resolveInitialTheme(): Theme {
  if (typeof window === "undefined") return "paper";
  const saved = window.localStorage.getItem("refaldo-theme");
  if (saved === "paper" || saved === "chalk") return saved;
  return "paper";
}

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [navStage, setNavStage] = useState<NavStage>("opening");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("paper");
  const [ready, setReady] = useState(false);
  const [soundOn] = useState(true);
  const [activePage, setActivePage] = useState("cover");
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>("projects");
  const [portfolioJump, setPortfolioJump] = useState(0);
  const themeOverridden = useRef(false);
  const stageRef = useRef<NavStage>("opening");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setLangState(resolveInitialLang());
      setThemeState(resolveInitialTheme());
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (themeOverridden.current) window.localStorage.setItem("refaldo-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.navStage = navStage;
  }, [navStage]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => {
      const saved = window.localStorage.getItem("refaldo-theme");
      if (saved === "paper" || saved === "chalk") return;
      setThemeState(media.matches ? "chalk" : "paper");
    };
    syncSystemTheme();
    media.addEventListener("change", syncSystemTheme);
    return () => media.removeEventListener("change", syncSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("refaldo-lang", lang);
  }, [lang]);

  const publishStage = useCallback((stage: NavStage) => {
    if (stage === stageRef.current) return;
    stageRef.current = stage;
    setNavStage(stage);
  }, []);

  const settlePortfolioTab = useCallback((tab: PortfolioTab) => setPortfolioTab(tab), []);

  useEffect(() => {
    if (!ready) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cover = document.getElementById("cover");
      const story = document.getElementById("story");
      if (!cover || !story) return;
      const c = cover.getBoundingClientRect();
      const s = story.getBoundingClientRect();
      const vh = window.innerHeight;
      let next: NavStage;
      if (reducedMotion) {
        next = s.top > 0 ? "full" : "compact";
      } else {
        const travel = Math.max(c.height - vh, 1);
        const progress = clamp01(-c.top / travel);
        if (progress < FULL_PROGRESS) next = "opening";
        else if (s.top <= vh * STORY_ENTER_VH) next = "compact";
        else next = "full";
      }
      publishStage(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    const cover = document.getElementById("cover");
    const story = document.getElementById("story");
    if (cover) observer.observe(cover);
    if (story) observer.observe(story);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [publishStage, ready, reducedMotion]);

  useEffect(() => {
    const marks = () => {
      const portal = document.querySelector<HTMLElement>('[data-portal="runway"]');
      const list: { id: string; top: number }[] = [];
      for (const id of ["cover", "story", "portfolio", "postcard"]) {
        const element = document.getElementById(id);
        if (element) list.push({ id, top: element.offsetTop });
      }
      if (portal) list.push({ id: "portfolio", top: portal.offsetTop });
      return list.sort((a, b) => a.top - b.top);
    };
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.36;
      let current = "cover";
      for (const mark of marks()) if (y >= mark.top) current = mark.id;
      setActivePage(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ready ? ({
      navStage,
      reducedMotion,
      lang,
      setLang: (next) => {
        playStudioSound(soundOn, "tap");
        setLangState(next);
      },
      theme,
      setTheme: (next) => {
        playStudioSound(soundOn, "page");
        themeOverridden.current = true;
        setThemeState(next);
      },
      dictionary: dictionaries[lang],
      soundOn,
      activePage,
      scrollToSection: (id) => {
        playStudioSound(soundOn, "tap");
        document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      },
      portfolioTab,
      portfolioJump,
      settlePortfolioTab,
      openPortfolio: (tab) => {
        setPortfolioTab(tab);
        setPortfolioJump((n) => n + 1);
        playStudioSound(soundOn, "tap");
      },
    }) : INITIAL_PORTFOLIO_VALUE,
    [activePage, lang, navStage, portfolioJump, portfolioTab, ready, reducedMotion, settlePortfolioTab, soundOn, theme],
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio(): PortfolioContextValue {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error("usePortfolio must be used inside PortfolioShell");
  return context;
}
