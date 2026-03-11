import Image from "next/image";
import { CategoryTag } from "./CategoryTag";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-[16px] border border-[#ededed] bg-white transition-shadow hover:shadow-lg">
      <div className="relative h-[253px] overflow-hidden bg-[#f5f5f5]">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-2 p-6">
        <CategoryTag category={project.category} />
        <h3 className="font-[family-name:var(--font-playfair)] text-[26px] font-normal leading-snug tracking-tight text-[#121926]">
          {project.title}
        </h3>
        <p className="text-sm text-[#697586]">{project.date}</p>
      </div>
    </div>
  );
}
