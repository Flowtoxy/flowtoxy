import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Flowtoxy — Intelligent Software for the Future of Work",
    template: "%s | Flowtoxy",
  },
  description:
    "Flowtoxy builds intelligent software at the intersection of AI, automation, productivity intelligence, and machine learning.",
  metadataBase: new URL("https://flowtoxy.com"),
  openGraph: {
    title: "Flowtoxy — Intelligent Software for the Future of Work",
    description:
      "Building intelligent software at the intersection of AI, automation, productivity intelligence, and machine learning.",
    url: "https://flowtoxy.com",
    siteName: "Flowtoxy",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}