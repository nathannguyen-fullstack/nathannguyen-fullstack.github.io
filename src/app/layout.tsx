import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "vietnamese"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nathannguyen-fullstack.github.io"),
  title: "Nathan Nguyen — Senior Full-Stack Engineer & Technical PM",
  description:
    "Senior Full-Stack Engineer and Technical Product Manager in Hanoi. Next.js, React, .NET, NestJS, Flutter, Microservices. Healthcare, education, HRM, CRM and AI products.",
  openGraph: {
    title: "Nathan Nguyen — Senior Full-Stack Engineer & Technical PM",
    description: "Web · Mobile · Cloud · AI — from requirements to production.",
    images: ["/avatar.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
