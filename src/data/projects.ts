import type { Project, NavLink, FooterColumn } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Brand Identity for Apex Studio",
    slug: "apex-studio-brand",
    category: "Branding",
    date: "January 2026",
    tech: ["Figma", "Illustrator"],
    excerpt:
      "A full visual identity system built around geometric forms and a bold typographic voice.",
    coverImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
    featured: true,
  },
  {
    id: "2",
    title: "E-commerce redesign for Lunar Co.",
    slug: "lunar-co-ecommerce",
    category: "UI/UX",
    date: "November 2025",
    tech: ["Figma", "Framer"],
    excerpt:
      "End-to-end redesign of a DTC fashion brand's shopping experience, reducing checkout drop-off by 30%.",
    coverImage:
      "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=800",
    featured: false,
  },
  {
    id: "3",
    title: "Design system for Forma Health",
    slug: "forma-health-design-system",
    category: "Web Design",
    date: "September 2025",
    tech: ["Figma", "Storybook"],
    excerpt:
      "A scalable component library and token system for a digital health platform serving 200k+ users.",
    coverImage:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
    featured: false,
  },
  {
    id: "4",
    title: "Portfolio site for creative director",
    slug: "creative-director-portfolio",
    category: "Development",
    date: "July 2025",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    excerpt:
      "A minimal portfolio with smooth scroll animations and a custom CMS built on Notion.",
    coverImage:
      "https://images.unsplash.com/photo-1545239351-cefa43af60f3?w=800",
    featured: false,
  },
  {
    id: "5",
    title: "Motion identity for Pulse Events",
    slug: "pulse-events-motion",
    category: "Motion",
    date: "May 2025",
    tech: ["After Effects", "Lottie"],
    excerpt:
      "Brand animations and motion guidelines for a live events company, used across social and digital OOH.",
    coverImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
    featured: false,
  },
  {
    id: "6",
    title: "App UI for Drift Finance",
    slug: "drift-finance-app",
    category: "UI/UX",
    date: "March 2025",
    tech: ["Figma", "Protopie"],
    excerpt:
      "Mobile-first interface for a personal finance app, designed for clarity under cognitive load.",
    coverImage:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
    featured: false,
  },
  {
    id: "7",
    title: "Web presence for Sova Architecture",
    slug: "sova-architecture-web",
    category: "Web Design",
    date: "January 2025",
    tech: ["Figma", "Webflow"],
    excerpt:
      "A content-led website for a boutique architecture firm, balancing editorial richness with clean UI.",
    coverImage:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800",
    featured: false,
  },
];

export const navLinks: NavLink[] = [
  { label: "All", href: "#" },
  { label: "Web Design", href: "#" },
  { label: "Branding", href: "#" },
  { label: "UI/UX", href: "#" },
  { label: "About", href: "#" },
];

export const footerColumns: FooterColumn[] = [
  {
    heading: "Pages",
    links: [
      { label: "Home", href: "#" },
      { label: "Work", href: "#" },
      { label: "About", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    heading: "Categories",
    links: [
      { label: "All", href: "#" },
      { label: "Branding", href: "#" },
      { label: "UI/UX", href: "#" },
      { label: "Web Design", href: "#" },
      { label: "Motion", href: "#" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "X (Twitter)", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "Email", href: "mailto:hello@example.com" },
    ],
  },
  {
    heading: "Other",
    links: [
      { label: "Resume", href: "#" },
      { label: "Case studies", href: "#" },
      { label: "Colophon", href: "#" },
    ],
  },
];
