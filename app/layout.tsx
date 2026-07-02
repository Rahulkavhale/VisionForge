import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "VisionForge AI — Engineering Vision. Building Intelligence.",
  description:
    "VisionForge AI builds computer vision systems that watch industrial sites in real time — detecting fire, PPE gaps, intrusions, and hazards before they become incidents.",
  metadataBase: new URL("https://visionforge.ai"),
  openGraph: {
    title: "VisionForge AI — Engineering Vision. Building Intelligence.",
    description:
      "Real-time computer vision for industrial safety, surveillance, and automation.",
    type: "website",
    siteName: "VisionForge AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "VisionForge AI",
    description:
      "Real-time computer vision for industrial safety, surveillance, and automation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
