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

  keywords: [
    "Carlin",
    "Carlin letter",
    "letter to Carlin",
    "Carlin love letter",
    "Carlinn",
    "heartfelt digital letter",
    "romantic letter",
    "beautiful memories",
    "Shugarr",
    "peacock",
  ],

  authors: [{ name: "Anonymous" }],
  creator: "Anonymous",
  publisher: "Carlin",

  alternates: {
    canonical: siteUrl,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Carlin — A Letter That Time Couldn't Erase",
    description:
      "A heartfelt digital letter to Carlin, preserving love, gratitude, beautiful memories, and moments that time could never erase.",
    url: siteUrl,
    siteName: "Carlin",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Carlin — A Letter That Time Couldn't Erase",
    description:
      "A heartfelt digital letter to Carlin—preserving memories that time could never erase.",
  },

  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },

  category: "personal",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f9dce7",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Carlin — A Letter That Time Couldn't Erase",
  headline: "Carlin — A Letter That Time Couldn't Erase",
  url: siteUrl,
  description:
    "A heartfelt digital letter to Carlin—a quiet place where love, gratitude, beautiful memories, and the little moments that shaped a life are preserved forever.",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "Carlin",
    url: siteUrl,
  },
  author: {
    "@type": "Person",
    name: "Anonymous",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}