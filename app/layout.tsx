import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "StackMatch | Analisis Kecocokan Skill & Roadmap Belajar",
  description:
    "Tempel teks lowongan kerja, ukur kecocokan skill kamu, dan dapatkan roadmap belajar terarah untuk menutup gap skill.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${bricolageGrotesque.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#09090b] text-white">
        <SmoothScroll />
        <LoadingScreen />
        <ToastProvider>
          <Suspense fallback={<div className="h-16 border-b border-white/[0.08] bg-[#09090b]" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Suspense fallback={<div className="h-24 border-t border-white/[0.08] bg-[#09090b]" />}>
            <Footer />
          </Suspense>
        </ToastProvider>
      </body>
    </html>
  );
}
