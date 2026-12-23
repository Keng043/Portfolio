import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./neural-network.css";
import "./cosmic-theme.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "Kong — Computer Science Student",
  description:
    "Kongkiat's portfolio — Computer Vision, OpenCV, Cybersecurity, and IoT innovation.",
  openGraph: {
    title: "Kong — Computer Science Student",
    description: "Computer Vision, software, cybersecurity and IoT projects by Kongkiat.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
