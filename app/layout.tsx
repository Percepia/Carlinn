import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://carlinn.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Carlin — A Letter That Time Couldn't Erase",
    template: "%s | Carlin",
  },

  description:
    "A heartfelt digital letter to Carlin—a quiet place where love, gratitude, beautiful memories, and the little moments that shaped a life are preserved forever.",

  applicationName: "Carlin",

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title: "Carlin — A Letter That Time Couldn't Erase",
    description:
      "A heartfelt digital letter dedicated to Carlin.",
    url: siteUrl,
    siteName: "Carlin",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Carlin — A Letter That Time Couldn't Erase",
    description:
      "A heartfelt digital letter dedicated to Carlin.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#bc4c74",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}