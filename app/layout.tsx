import type { Metadata, Viewport } from "next";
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

const SITE_URL = "https://devenr.vercel.app";
const TITLE = "Deven Rikame | Full Stack & Java Developer";
const DESCRIPTION =
  "Deven Rikame is a Mumbai-based full-stack developer building web applications, REST APIs, and backend services with Java, Spring Boot, React, Next.js, and SQL. Top 30 of 3,000+ at the CoderInPune Hackathon.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Deven Rikame Portfolio",
  keywords: [
    "Deven Rikame",
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Mumbai",
    "Fresher Software Engineer India",
  ],
  authors: [{ name: "Deven Rikame", url: SITE_URL }],
  creator: "Deven Rikame",
  publisher: "OddBandit",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description:
      "Full-stack developer building web applications, REST APIs, and backend services with Java, Spring Boot, React, and Next.js.",
    url: "/",
    siteName: "Deven Rikame",
    type: "profile",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Full-stack developer building web applications, REST APIs, and backend services with Java, Spring Boot, React, and Next.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
