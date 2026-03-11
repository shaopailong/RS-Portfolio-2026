import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { FooterColumn } from "@/types";

interface FooterProps {
  logo: string;
  columns: FooterColumn[];
}

export function Footer({ logo, columns }: FooterProps) {
  return (
    <footer className="w-full border-t border-[#ededed] bg-white">
      <Container className="py-16">
        <div className="grid grid-cols-5 gap-12">
          <div className="col-span-1">
            <span className="font-[family-name:var(--font-playfair)] text-[52px] font-normal leading-tight tracking-tight text-[#121926]">
              {logo}
            </span>
          </div>
          {columns.map((col) => (
            <div key={col.heading}>
              <p className="mb-4 text-sm font-medium text-[#697586]">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-[#121926] hover:text-[#697586] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </footer>
  );
}
