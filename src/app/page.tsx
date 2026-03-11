import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { ContactSection } from "@/components/sections/ContactSection";
import { projects } from "@/data/projects";

export default function Home() {
  const featured = projects.find((p) => p.featured)!;
  const grid = projects.filter((p) => !p.featured).slice(0, 6);

  return (
    <main>
      <HeroSection
        name="Margot"
        role="Designer & Creative Director"
        tagline="craft interfaces that convert"
        backgroundImage="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600"
      />
      <FeaturedProject project={featured} />
      <ProjectGrid projects={grid} />
      <ContactSection email="hello@margot.design" />
    </main>
  );
}
