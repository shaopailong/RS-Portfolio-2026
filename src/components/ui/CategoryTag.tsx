import { cn } from "@/lib/utils";
import type { CategoryTag as CategoryTagType } from "@/types";

const tagStyles: Record<CategoryTagType, string> = {
  Branding: "bg-[#faedfc] text-purple-700",
  "Web Design": "bg-[#edfaed] text-green-700",
  "UI/UX": "bg-[#ffe8e8] text-rose-600",
  Development: "bg-[#f5f5f5] text-[#364152]",
  Motion: "bg-yellow-50 text-yellow-700",
};

interface CategoryTagProps {
  category: CategoryTagType;
  className?: string;
}

export function CategoryTag({ category, className }: CategoryTagProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold",
        tagStyles[category],
        className
      )}
    >
      {category}
    </span>
  );
}
