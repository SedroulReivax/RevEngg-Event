import { CategoryShowcase } from "../components/home/CategoryShowcase";
import { TimedOptionsMarquee } from "../components/home/TimedOptionsMarquee";
import { ScrollStatementAndStats } from "../components/home/ScrollStatementAndStats";
import { DepartmentsAndEdit } from "../components/home/DepartmentsAndEdit";
import { SpotlightHorizontal } from "../components/home/SpotlightHorizontal";
import { LaunchAndPartners } from "../components/home/LaunchAndPartners";
import { TheDropSection } from "../components/home/TheDropSection";

export function HomePage() {
  return (
    <main>
      {/* 1. Dark Theme: Interactive 3D Cylindrical 6-Category Showcase */}
      <CategoryShowcase />

      {/* 2. Light Theme: 6 Timed Options + Dual Marquees */}
      <div id="explore-catalog">
        <TimedOptionsMarquee />
      </div>

      {/* 3. Light Theme: Bidirectional Scroll-Opacity Text + 4 Count-Up Stats */}
      <ScrollStatementAndStats />

      {/* 4. Light Theme: The Departments Bento + The Edit */}
      <DepartmentsAndEdit />

      {/* 5. Dark Theme: Spotlight Horizontal Scroll Reel */}
      <SpotlightHorizontal />

      {/* 6. Light Theme: Launch Special Gradient + 4 Thin-Bordered Grid + Hollow Brand Marquee + 3 Reviews */}
      <LaunchAndPartners />

      {/* 7. Black Theme: The Drop Email + Back to Top */}
      <TheDropSection />
    </main>
  );
}
