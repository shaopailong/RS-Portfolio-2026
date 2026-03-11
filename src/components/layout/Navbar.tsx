import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { NavLink } from "@/types";

interface NavbarProps {
  logo: string;
  links: NavLink[];
}

export function Navbar({ logo, links }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-[#ededed] bg-white">
      <Container className="flex h-full items-center justify-between">
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] text-[27.9px] font-normal tracking-tight text-[#121926]"
        >
          {logo}
        </Link>

        <nav className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-3 py-2 text-sm font-semibold text-[#364152] hover:text-[#121926]"
            >
              {link.label}
            </Link>
          ))}
          <Button href="#contact" variant="ghost" className="ml-4">
            Contact
          </Button>
        </nav>
      </Container>
    </header>
  );
}
