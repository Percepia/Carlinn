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

  icons: {
    icon: "/icon.svg",
  },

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
  themeColor: "#f9dce7",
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