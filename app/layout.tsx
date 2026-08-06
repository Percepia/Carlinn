import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://carlinn.com"),

  title: {
    default: "Carlinn",
    template: "%s | Carlinn",
  },

  description:
    "A heartfelt letter dedicated to someone unforgettable. A place where memories, gratitude and love are preserved forever.",

  keywords: [
    "Carlinn",
    "love",
    "love letter",
    "romantic website",
    "heartfelt letter",
    "Shugarr",
    "peacock",
    "memories",
    "personal website",
    "anonymous letter",
  ],

  authors: [{ name: "Anonymous" }],
  creator: "Anonymous",
  publisher: "Carlinn",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    title: "Carlinn",
    description:
      "A heartfelt letter dedicated to someone unforgettable.",
    url: "https://carlinn.com",
    siteName: "Carlinn",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Carlinn",
    description:
      "A heartfelt letter dedicated to someone unforgettable.",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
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