import type { Metadata } from "next";

export const metadata: Metadata = {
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
    "work as a cleaner Estonia",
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

export default function ProvidersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
