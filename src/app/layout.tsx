import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Design Roast — AI-Powered Design Critiques",
  description:
    "Upload your design and receive a professional AI design review. Evaluates hierarchy, typography, color, layout, accessibility, and every major design principle. Brutally honest. Surprisingly useful.",
  openGraph: {
    title: "Design Roast — AI-Powered Design Critiques",
    description: "Upload your design. Get roasted by AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Design Roast — AI-Powered Design Critiques",
    description: "Upload your design. Get roasted by AI.",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-white text-zinc-900">{children}</body>
    </html>
  );
}
