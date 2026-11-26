"use client";

import { usePortfolio } from "@/components/site/PortfolioShell";

export function ThemeToggle({ className = "", showLabel = true, testId = "theme-toggle", onToggle }: { className?: string; showLabel?: boolean; testId?: string; onToggle?: () => void }) {
  const { dictionary, theme, setTheme } = usePortfolio();

  return (
    <button
      type="button"
      data-testid={testId}
      onClick={() => { setTheme(theme === "paper" ? "chalk" : "paper"); onToggle?.(); }}
      className={`header-tool-btn cursor-pointer ${className}`}
      aria-label={theme === "paper" ? `Switch to ${dictionary.themeChalk}` : `Switch to ${dictionary.themePaper}`}
    >
      <span aria-hidden="true">{theme === "paper" ? "☀" : "☾"}</span>
      {showLabel && <span className="hidden sm:inline">{theme === "paper" ? dictionary.themePaper : dictionary.themeChalk}</span>}
    </button>
  );
}
