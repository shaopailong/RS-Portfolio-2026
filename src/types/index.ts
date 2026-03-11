export type CategoryTag =
  | "Web Design"
  | "Branding"
  | "UI/UX"
  | "Development"
  | "Motion";

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: CategoryTag;
  date: string;
  tech: string[];
  excerpt: string;
  coverImage: string;
  featured: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}
