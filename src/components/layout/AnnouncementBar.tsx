import Link from "next/link";

interface AnnouncementBarProps {
  message: string;
  ctaLabel: string;
  ctaHref: string;
}

export function AnnouncementBar({
  message,
  ctaLabel,
  ctaHref,
}: AnnouncementBarProps) {
  return (
    <div className="flex h-10 w-full items-center justify-center gap-2 bg-[#ffe8e8] px-4 text-sm text-[#121926]">
      <span>{message}</span>
      <span className="text-[#697586]">·</span>
      <Link href={ctaHref} className="font-bold hover:underline">
        {ctaLabel}
      </Link>
    </div>
  );
}
