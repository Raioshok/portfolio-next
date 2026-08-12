import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://raioshok.github.io/portfolio-next/"),
  title: "Raioshok | Full-stack SaaS Engineer",
  description: "I build full-stack SaaS products, business APIs, data workflows, and reliability tools with TypeScript, Python, Java, and Go.",
  openGraph: {
    title: "Raioshok | Full-stack SaaS Engineer",
    description: "Products I have designed, coded, tested, and documented.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
