import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AETHER Studio | Premium Web Design & Development Agency",
  description: "AETHER Studio is a premium design and development agency crafting visually stunning digital products, high-performance SaaS platforms, and bespoke brand identities.",
  keywords: ["Design Agency", "Web Development", "UI/UX Design", "Next.js Development", "Branding", "SaaS UI"],
  authors: [{ name: "AETHER Studio" }],
  openGraph: {
    title: "AETHER Studio | Premium Web Design & Development Agency",
    description: "Bespoke digital design and high-performance development services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} data-theme="dark">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
