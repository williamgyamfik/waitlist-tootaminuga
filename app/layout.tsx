import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { WaitlistProvider } from "@/contexts/WaitlistContext";

const outfit = Outfit({ subsets: ["latin"], weight: "300" });

export const metadata: Metadata = {
  metadataBase: new URL("https://waitlist-tootaminuga.vercel.app"),
  title: {
    default: "TöötaMinuga - Professional Cleaning Services | Coming Soon",
    template: "%s | TöötaMinuga",
  },
  description:
    "Professional cleaning services in Estonia. Join the waitlist for TöötaMinuga - trusted, verified cleaners, flexible booking, eco-friendly solutions. Background-checked professionals ready to make your home sparkle.",
  keywords: [
    "cleaning services Estonia",
    "professional cleaners Tallinn",
    "home cleaning services",
    "eco-friendly cleaning",
    "verified cleaners",
    "house cleaning",
    "apartment cleaning",
    "deep cleaning Estonia",
    "regular cleaning service",
    "cleaning services Tallinn",
  ],
  authors: [{ name: "TöötaMinuga" }],
  creator: "TöötaMinuga",
  publisher: "TöötaMinuga",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://waitlist-tootaminuga.vercel.app",
    siteName: "TöötaMinuga",
    title: "TöötaMinuga - Professional Cleaning Services | Coming Soon",
    description:
      "Professional cleaning services that sparkle. Join the waitlist for trusted, verified cleaners in Estonia. Flexible booking, eco-friendly solutions.",
    images: [
      {
        url: "/hero.jpg",
        width: 1200,
        height: 630,
        alt: "TöötaMinuga Professional Cleaning Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TöötaMinuga - Professional Cleaning Services | Coming Soon",
    description:
      "Join the waitlist for professional cleaning services in Estonia. Trusted cleaners, flexible booking, eco-friendly solutions.",
    images: ["/hero.jpg"],
    creator: "@tootaminuga",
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
    canonical: "https://waitlist-tootaminuga.vercel.app",
    languages: {
      en: "https://waitlist-tootaminuga.vercel.app/en",
      et: "https://waitlist-tootaminuga.vercel.app/et",
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={outfit.className}>
        <WaitlistProvider>{children}</WaitlistProvider>
      </body>
    </html>
  );
}
