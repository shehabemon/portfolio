import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NavBar from "@/components/ui/NavBar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Footer from "@/components/sections/Footer";
import { getSiteSettings } from "@/lib/queries";

const inter = localFont({
  src: [
    { path: "../public/fonts/inter-latin-normal.woff2", style: "normal" },
    { path: "../public/fonts/inter-latin-italic.woff2", style: "italic" },
  ],
  variable: "--font-inter-var",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const newsreader = localFont({
  src: [
    { path: "../public/fonts/newsreader-latin-normal.woff2", style: "normal" },
    { path: "../public/fonts/newsreader-latin-italic.woff2", style: "italic" },
  ],
  variable: "--font-newsreader-var",
  display: "swap",
  fallback: ["ui-serif", "Georgia", "serif"],
});

export const metadata: Metadata = {
  title: {
    default: "Shehab Emon",
    template: "%s — Shehab Emon",
  },
  description: "Design-led frontend engineer crafting thoughtful digital experiences.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body className="font-inter" suppressHydrationWarning>
        <ScrollProgress />
        <NavBar data={settings} />
        {children}
        <Footer data={settings} />
      </body>
    </html>
  );
}
