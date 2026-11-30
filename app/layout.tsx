import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenMinde AI — Intelligence in Motion",
  description: "OpenMinde AI is an independent AI and technology company building intelligent systems, software, and tools for what comes next.",
  applicationName: "OpenMinde AI",
  keywords: ["OpenMinde AI", "artificial intelligence", "technology", "software", "research"],
  openGraph: {
    title: "OpenMinde AI — Intelligence in Motion",
    description: "Building intelligent systems for a world in motion.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
