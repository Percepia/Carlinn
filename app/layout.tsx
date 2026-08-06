import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://carlinn.com"),

  title: {
    default: "Carlinn",
    template: "%s | Carlinn",
  },

  description:
    "A heartfelt digital letter dedicated to someone unforgettable—a quiet place where love, gratitude, and beautiful memories remain.",

  applicationName: "Carlinn",

  keywords: [
    "Carlinn",
    "heartfelt letter",
    "digital love letter",
    "beautiful memories",
    "romantic website",
    "personal letter",
    "Shugarr",
  ],

  authors: [{ name: "Anonymous" }],
  creator: "Anonymous",
  publisher: "Carlinn",

  alternates: {
    canonical: "/",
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
    title: "Carlinn | For You",
    description:
      "A heartfelt digital letter dedicated to someone unforgettable.",
    url: "https://carlinn.com",
    siteName: "Carlinn",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Carlinn | For You",
    description:
      "A heartfelt digital letter dedicated to someone unforgettable.",
  },

  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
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
  "@type": "WebSite",
  name: "Carlinn",
  alternateName: "Carlinn | For You",
  url: "https://carlinn.com",
  description:
    "A heartfelt digital letter dedicated to someone unforgettable—a quiet place where love, gratitude, and beautiful memories remain.",
  inLanguage: "en",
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
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}