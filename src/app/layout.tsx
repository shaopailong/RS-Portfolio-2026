import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { navLinks, footerColumns } from "@/data/projects";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio — Designer & Creative",
  description: "Selected work in branding, UI/UX, web design, and motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <AnnouncementBar
          message="Available for new projects"
          ctaLabel="Get in touch"
          ctaHref="#contact"
        />
        <Navbar logo="Margot" links={navLinks} />
        {children}
        <Footer logo="Margot" columns={footerColumns} />
      </body>
    </html>
  );
}
