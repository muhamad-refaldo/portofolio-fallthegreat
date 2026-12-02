"use client";

import { usePortfolio } from "@/components/site/PortfolioShell";
import { PaperReveal } from "@/components/interactive/CraftPrimitives";
import { AboutFolderDeck } from "@/components/sections/story/AboutFolderDeck";
import { PortraitBio, PortraitIntro, PortraitRevealAct } from "@/components/sections/story/PortraitRevealAct";
import { TimelineAct } from "@/components/sections/story/TimelineAct";
import type { PortfolioTab } from "@/data/site";

export function StorySection({ onOpenFolder }: { onOpenFolder?: (target: PortfolioTab) => void }) {
  const { dictionary } = usePortfolio();
  const copy = dictionary.story;

  return (
    <section id="story" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 md:py-40">
      <PaperReveal>
        <h2 className="text-center mx-auto font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{copy.heading}</h2>
      </PaperReveal>

      <PaperReveal delay={60}>
        <div data-story-act="portrait" className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_minmax(300px,380px)_1fr]">
          <PortraitIntro copy={copy} />
          <div className="order-1 lg:order-2">
            <PortraitRevealAct copy={copy} />
          </div>
          <PortraitBio copy={copy} />
        </div>
      </PaperReveal>

      <PaperReveal delay={130}>
        <div data-story-act="timeline" className="mt-24 border-t-2 border-dashed pt-12" style={{ borderColor: "var(--border-soft)" }}>
          <TimelineAct copy={copy} />
        </div>
      </PaperReveal>

      <PaperReveal delay={190}>
        <AboutFolderDeck copy={copy} onOpenFolder={onOpenFolder} />
      </PaperReveal>
    </section>
  );
}
