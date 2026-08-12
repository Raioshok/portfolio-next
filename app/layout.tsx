import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raio Engineering Portfolio",
  description: "Full-stack backend portfolio with TypeScript, Python, Java, Go, Next.js, tests, Docker, and CI."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
