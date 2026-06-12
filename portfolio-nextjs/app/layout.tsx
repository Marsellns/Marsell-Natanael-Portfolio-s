import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marsell Natanael Simanjorang — DevSecOps Portfolio",
  description:
    "Portfolio of Marsell Natanael Simanjorang, Computer Engineering student at Telkom University and DevSecOps/DevOps enthusiast. Specializing in CI/CD pipelines, container security, and infrastructure automation.",
  keywords: [
    "DevSecOps",
    "DevOps",
    "Portfolio",
    "Marsell Natanael Simanjorang",
    "Computer Engineering",
    "Telkom University",
    "CI/CD",
    "Docker",
    "Jenkins",
    "Security",
  ],
  authors: [{ name: "Marsell Natanael Simanjorang" }],
  openGraph: {
    title: "Marsell Natanael Simanjorang — DevSecOps Portfolio",
    description:
      "Portfolio of Marsell Natanael Simanjorang, Computer Engineering student and DevSecOps/DevOps enthusiast.",
    type: "website",
    locale: "en_US",
    siteName: "MNS Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marsell Natanael Simanjorang — DevSecOps Portfolio",
    description:
      "Portfolio of Marsell Natanael Simanjorang, Computer Engineering student and DevSecOps/DevOps enthusiast.",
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
    <html lang="en" className={`${geist.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          {/* Decorative background noise */}
          <div className="bg-noise" aria-hidden="true" />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
