import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/types";

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <section className="w-full py-16 border-t border-[#ededed]">
      <Container>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-medium tracking-tight text-[#121926]">
            Latest work
          </h2>
          <Button variant="ghost" href="#">
            View all →
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button variant="ghost">Load more</Button>
        </div>
      </Container>
    </section>
  );
}
