import type { Metadata } from "next";

export const homeMetadata: Metadata = {
  title: "TöötaMinuga - Professional Cleaning Services | Coming Soon",
  description:
    "Professional cleaning services in Estonia. Join the waitlist for trusted, verified cleaners ready to make your home sparkle. Flexible booking, eco-friendly solutions, background-checked professionals.",
  keywords: [
    "cleaning services Estonia",
    "home cleaning Tallinn",
    "professional cleaners",
    "house cleaning services",
    "eco-friendly cleaning Estonia",
    "verified cleaners",
    "apartment cleaning",
    "deep cleaning service",
  ],
  openGraph: {
    title: "TöötaMinuga - Professional Cleaning Services | Coming Soon",
    description:
      "Join the waitlist for professional cleaning services in Estonia. Trusted, verified cleaners with flexible booking and eco-friendly solutions.",
    url: "https://waitlist-tootaminuga.vercel.app",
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
    title: "TöötaMinuga - Professional Cleaning Services",
    description:
      "Join the waitlist for professional cleaning services in Estonia. Trusted cleaners, flexible booking.",
  },
  alternates: {
    canonical: "https://waitlist-tootaminuga.vercel.app",
  },
};

export const providersMetadata: Metadata = {
  title: "Join TöötaMinuga as a Professional Cleaner | Waitlist",
  description:
    "Start your cleaning business with TöötaMinuga. Join our waitlist for professional cleaners in Estonia. Flexible schedule, competitive rates, steady customer base. Be the first to sign up.",
  keywords: [
    "cleaning jobs Estonia",
    "professional cleaner jobs",
    "cleaning business opportunities",
    "become a cleaner Tallinn",
    "cleaning service provider",
    "freelance cleaner",
    "cleaning contractor",
  ],
  openGraph: {
    title: "Join TöötaMinuga as a Professional Cleaner | Waitlist",
    description:
      "Start your cleaning business with TöötaMinuga. Join our waitlist for professional cleaners in Estonia. Flexible schedule, competitive rates.",
    url: "https://waitlist-tootaminuga.vercel.app/providers",
    images: [
      {
        url: "/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Join TöötaMinuga as a Professional Cleaner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Join TöötaMinuga as a Professional Cleaner",
    description:
      "Start your cleaning business with TöötaMinuga. Join our waitlist for professional cleaners.",
  },
  alternates: {
    canonical: "https://waitlist-tootaminuga.vercel.app/providers",
  },
};
