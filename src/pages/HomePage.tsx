import { CategoryShowcase } from "../components/home/CategoryShowcase";
import { DualIndependentMarquee } from "../components/home/DualIndependentMarquee";
import { WhyNexoraSection } from "../components/home/WhyNexoraSection";

export function HomePage() {
  return (
    <main>
      {/* Section 01 (Dark): Interactive 3D Cylindrical 6-Category Showcase */}
      <CategoryShowcase />

      {/* Section 02 (White/Light): Dual Independent Marquee & Why Nexora? */}
      <div id="explore-catalog">
        <DualIndependentMarquee />
        <WhyNexoraSection />
      </div>
    </main>
  );
}
