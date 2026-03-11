"use client";

import { Container } from "@/components/ui/Container";

interface ContactSectionProps {
  email: string;
}

export function ContactSection({ email }: ContactSectionProps) {
  return (
    <section id="contact" className="w-full bg-[#ffe8e8] py-[80px]">
      <Container>
        <div className="flex flex-col items-center text-center gap-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-[65px] font-normal leading-[1.1] tracking-[-1.8px] text-[#121926]">
            Let&apos;s work together
          </h2>
          <p className="text-base text-[#364152]">
            Available for freelance projects and full-time roles
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `mailto:${email}`;
            }}
            className="flex w-full max-w-[552px] gap-0"
          >
            <input
              type="email"
              placeholder="Your email"
              required
              className="flex-1 rounded-l-[12px] bg-white px-5 py-4 text-base text-[#121926] placeholder:text-[#697586] outline-none"
            />
            <button
              type="submit"
              className="rounded-r-[12px] bg-[#121926] px-6 py-4 text-base font-semibold text-white hover:bg-[#364152] transition-colors"
            >
              Get in touch →
            </button>
          </form>
          <p className="text-sm text-[#364152]">No spam, just the good stuff</p>
        </div>
      </Container>
    </section>
  );
}
