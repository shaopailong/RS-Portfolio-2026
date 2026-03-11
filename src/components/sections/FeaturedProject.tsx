import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CategoryTag } from "@/components/ui/CategoryTag";
import type { Project } from "@/types";

interface FeaturedProjectProps {
  project: Project;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <section className="w-full pb-16">
      <Container>
        <h2 className="mb-4 text-lg font-medium tracking-tight text-[#121926]">
          Featured work
        </h2>
        <div className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-[#ededed] bg-white">
          {/* Left: text */}
          <div className="flex flex-col justify-between p-10">
            <div className="flex flex-col gap-4">
              <CategoryTag category={project.category} />
              <h3 className="font-[family-name:var(--font-playfair)] text-[49px] font-normal leading-[1.15] tracking-[-1.4px] text-[#121926]">
                {project.title}
              </h3>
              <p className="text-base text-[#697586]">{project.excerpt}</p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span className="text-sm text-[#697586]">{project.date}</span>
              <Link
                href={`#${project.slug}`}
                className="text-sm font-semibold text-[#121926] hover:text-[#697586] transition-colors"
              >
                View project →
              </Link>
            </div>
          </div>

          {/* Right: image */}
          <div className="relative min-h-[320px] bg-[#f5f5f5]">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(max-width: 1400px) 50vw, 700px"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
