import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}

const variants = {
  solid: "bg-[#121926] text-white hover:bg-[#364152]",
  ghost: "bg-[#f5f5f5] text-[#121926] hover:bg-[#ededed]",
};

export function Button({
  children,
  variant = "ghost",
  href,
  onClick,
  className,
  type = "button",
}: ButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center rounded-[10px] px-4 py-2 text-sm font-semibold transition-colors",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  );
}
