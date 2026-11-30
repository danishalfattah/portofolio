import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danishalfattah.vercel.app"),
  title: {
    default: "Muhammad Danish Alfattah Lubis — Portfolio",
    template: "%s | Muhammad Danish Alfattah Lubis",
  },
  description:
    "Portfolio of Muhammad Danish Alfattah Lubis — Informatics Engineering Student at University of Brawijaya. Explore projects in web development, mobile apps, and AI.",
  keywords: [
    "Danish Alfattah",
    "Muhammad Danish Alfattah Lubis",
    "Software Developer",
    "Web Developer",
    "Portfolio",
    "University of Brawijaya",
    "Next.js",
    "React",
    "TypeScript",
    "Frontend Developer",
    "Fullstack Developer",
  ],
  authors: [
    {
      name: "Muhammad Danish Alfattah Lubis",
      url: "https://danishalfattah.vercel.app",
    },
  ],
  creator: "Muhammad Danish Alfattah Lubis",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://danishalfattah.vercel.app",
    siteName: "Muhammad Danish Alfattah Lubis",
    title: "Muhammad Danish Alfattah Lubis — Portfolio",
    description:
      "Portfolio of Muhammad Danish Alfattah Lubis — Informatics Engineering Student at University of Brawijaya. Explore projects in web development, mobile apps, and AI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Danish Alfattah Lubis — Portfolio",
    description:
      "Portfolio of Muhammad Danish Alfattah Lubis — Informatics Engineering Student at University of Brawijaya.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://danishalfattah.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${anton.variable} antialiased`}>
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
