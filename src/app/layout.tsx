import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Outfit, Amiri } from "next/font/google";
import "./globals.css";
import AchievementToast from "@/components/AchievementToast";
import BackButtonHandler from "@/components/BackButtonHandler";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  weight: ["400", "700"],
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "The Path of Kalam",
  description: "Learn Arabic Grammar (Nahwu & Sorof) through an epic RPG adventure!",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Path of Kalam",
  },
};

// Separate viewport export (Next.js 15 requirement)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#8B4513",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${amiri.variable} antialiased font-sans`}
      >
        <AchievementToast />
        <BackButtonHandler />
        {children}
      </body>
    </html>
  );
}
