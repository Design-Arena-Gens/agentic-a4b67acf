import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurora | Digital Art Director",
  description:
    "Immersive 3D portfolio experience for Aurora, a graphics designer crafting vibrant visual stories across motion, branding, and experiential design.",
  metadataBase: new URL("https://agentic-a4b67acf.vercel.app"),
  openGraph: {
    title: "Aurora | Digital Art Director",
    description:
      "Explore Aurora's immersive 3D portfolio featuring motion, branding, and experiential design projects.",
    url: "https://agentic-a4b67acf.vercel.app",
    siteName: "Aurora Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1600&q=80",
        width: 1200,
        height: 630,
        alt: "Aurora Studio 3D Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurora | Digital Art Director",
    description:
      "Dive into Aurora's interactive 3D portfolio showcasing evocative visual storytelling.",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1600&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
