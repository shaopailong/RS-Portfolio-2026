import Image from "next/image";
import { Container } from "@/components/ui/Container";

interface HeroSectionProps {
  name: string;
  role: string;
  tagline: string;
  backgroundImage: string;
}

export function HeroSection({
  name,
  role,
  tagline,
  backgroundImage,
}: HeroSectionProps) {
  return (
    <section className="w-full py-[104px]">
      <Container>
        <div className="relative overflow-hidden rounded-[20px] h-[428px]">
          {/* Background image */}
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="1204px"
            className="object-cover"
            priority
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/40 to-transparent" />

          {/* Text content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-20">
            <span className="mb-4 text-base font-medium text-[#364152]">
              {role}
            </span>
            <h1 className="font-[family-name:var(--font-playfair)] text-[66px] font-normal leading-[1.08] tracking-[-1.8px] text-[#121926]">
              Hi, I&apos;m {name}! I {tagline}
            </h1>
          </div>
        </div>
      </Container>
    </section>
  );
}
