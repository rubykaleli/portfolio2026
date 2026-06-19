import type { Metadata } from "next";
import { Playfair_Display, DM_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "700"],
  variable: "--font-playfair",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Zeynep Ruveyda Kaleli | Portfolio",
  description: "Personal portfolio of Zeynep Ruveyda Kaleli - Software Engineer & Designer",
  openGraph: {
    title: "Zeynep Ruveyda Kaleli | Portfolio",
    description: "Personal portfolio of Zeynep Ruveyda Kaleli - Software Engineer & Designer",
    url: SITE_URL,
    siteName: "Zeynep Ruveyda Kaleli Portfolio",
    type: "website",
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${dmMono.variable} font-mono relative min-h-screen selection:bg-blush selection:text-ink`}>
        {children}
      </body>
    </html>
  );
}
