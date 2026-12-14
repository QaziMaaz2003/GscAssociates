import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GSC Associates | Historical Record Products on CD-ROM",
    template: "%s | GSC Associates",
  },
  description:
    "GSC Associates publishes Tennessee county historical records on CD-ROM for historians, family history researchers, and genealogists.",
  keywords: [
    "GSC Associates",
    "historical records",
    "genealogy",
    "CD-ROM",
    "SDVOSB",
    "Service Disabled Veteran Owned Small Business",
    "systems engineering",
    "research and development",
    "management consulting",
    "modeling simulation and analysis",
    "collaboration",
    "digital libraries",
    "Tennessee county records",
    "Denver, Colorado",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col overflow-x-hidden bg-white font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
