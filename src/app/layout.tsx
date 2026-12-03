import type { Metadata, Viewport } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "./globals.css";
import { ScrollReveal } from "@/components/layout/scroll-reveal";
import { SchoolChatbot } from "@/components/chatbot/school-chatbot";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageCta } from "@/components/sections/page-cta";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { school } from "@/config/school";

export const metadata: Metadata = {
  metadataBase: new URL(school.siteUrl),
  title: {
    default: "Gurukul School, Tadipatri | A place to grow, LKG–Class 12",
    template: "%s | Gurukul School, Tadipatri",
  },
  description:
    "Discover Gurukul School in Tadipatri. Explore our learning journey from LKG to Class 12, school life, and admission enquiries. A sample school website.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: school.name,
    images: [
      {
        url: "/images/india-community.jpg",
        width: 1400,
        height: 933,
        alt: "Illustrative school community in India",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: school.isDemo
    ? { index: false, follow: false }
    : { index: true, follow: true },
  icons: {
    icon: { url: "/fav-icon.png", type: "image/png" },
    shortcut: "/fav-icon.png",
  },
};
export const viewport: Viewport = {
  themeColor: "#1f493d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <PageCta />
        <Footer />
        <MobileActionBar />
        <SchoolChatbot />
        <ScrollReveal />
      </body>
    </html>
  );
}
