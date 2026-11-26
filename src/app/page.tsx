import { PortfolioShell } from "@/components/site/PortfolioShell";
import { PaperHeader } from "@/components/layout/PaperHeader";
import { ParallaxDesk } from "@/components/layout/ParallaxDesk";
import { TopographyBackdrop } from "@/components/layout/TopographyBackdrop";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { WorksSection } from "@/components/sections/WorksSection";
import { SketchpadSection } from "@/components/sections/SketchpadSection";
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
        <WorksSection />
        <SketchpadSection />
        <PostcardSection />
      </main>
      </div>
    </PortfolioShell>
  );
}
