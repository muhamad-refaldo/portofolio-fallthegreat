import { PortfolioShell } from "@/components/site/PortfolioShell";
import { PaperHeader } from "@/components/layout/PaperHeader";
import { ParallaxDesk } from "@/components/layout/ParallaxDesk";
import { TopographyBackdrop } from "@/components/layout/TopographyBackdrop";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { PortfolioPortalTransition } from "@/components/sections/PortfolioPortalTransition";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { PostcardSection } from "@/components/sections/PostcardSection";

export default function Home() {
  return (
    <PortfolioShell>
      <div className="w-full overflow-x-clip">
      <ParallaxDesk />
      <TopographyBackdrop />
      <PaperHeader />
      <main className="relative z-10 pb-10">
        <HeroSection />
        <div aria-hidden="true" className="min-h-[28vh] bg-[var(--bg)] md:min-h-[36vh]" />
        <StorySection />
        <PortfolioPortalTransition />
        <PortfolioSection />
        <PostcardSection />
      </main>
      </div>
    </PortfolioShell>
  );
}
