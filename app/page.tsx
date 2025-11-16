"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import {
  Sparkles,
  CheckCircle2,
  Shield,
  Leaf,
  Clock,
  Star,
  Users,
  Menu,
  X,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { useWaitlist } from "@/contexts/WaitlistContext";

export default function Home() {
  const { totalSignups } = useWaitlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Structured Data for SEO
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TöötaMinuga",
    alternateName: "Tootaminuga",
    url: "https://waitlist-tootaminuga.vercel.app",
    description:
      "Professional cleaning services in Estonia. Trusted, verified cleaners with flexible booking and eco-friendly solutions.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Amburi 15",
      addressLocality: "Tallinn",
      addressCountry: "EE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+372-58440251",
      contactType: "customer service",
      email: "info@tootaminuga.ee",
      areaServed: "EE",
      availableLanguage: ["en", "et"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TöötaMinuga",
    url: "https://waitlist-tootaminuga.vercel.app",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate:
          "https://waitlist-tootaminuga.vercel.app/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Cleaning Service",
    provider: {
      "@type": "Organization",
      name: "TöötaMinuga",
    },
    areaServed: {
      "@type": "Country",
      name: "Estonia",
    },
    description:
      "Professional cleaning services including deep cleaning, regular cleaning, move-in/move-out cleaning, and window cleaning. All cleaners are background-checked, insured, and use eco-friendly products provided by customers.",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/PreOrder",
      priceCurrency: "EUR",
    },
  };

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <div className="flex min-h-screen flex-col bg-white font-sans">
        {/* Header - Fixed */}
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md shadow-sm">
          <div className="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/favicon.ico"
                alt="TöötaMinuga Logo"
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <h1 className="text-xl font-bold text-black">TöötaMinuga</h1>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-4 md:flex">
              {totalSignups > 0 && (
                <div className="flex items-center gap-2 text-sm text-black/70">
                  <Users className="h-4 w-4" />
                  <span>{totalSignups.toLocaleString()} on waitlist</span>
                </div>
              )}
              <Link href="/providers">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-black hover:bg-green-700/10 hover:text-green-700"
                >
                  For Cleaners
                </Button>
              </Link>
              <Link href="/admin">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-black hover:bg-green-700/10 hover:text-green-700"
                >
                  Admin
                </Button>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center justify-center rounded-md p-2 text-black hover:bg-green-700/10 md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="border-t border-black/10 bg-white md:hidden">
              <div className="container mx-auto px-4 py-4 space-y-3">
                {totalSignups > 0 && (
                  <div className="flex items-center gap-2 text-sm text-black/70 pb-3 border-b border-black/10">
                    <Users className="h-4 w-4" />
                    <span>{totalSignups.toLocaleString()} on waitlist</span>
                  </div>
                )}
                <Link
                  href="/providers"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-green-700/10"
                >
                  For Cleaners
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-green-700/10"
                >
                  Admin
                </Link>
              </div>
            </div>
          )}
        </header>

        {/* Spacer for fixed header */}
        <div className="h-16 md:h-14"></div>

        {/* Hero Section */}
        <main className="flex-1">
          <section
            className="relative overflow-hidden border-b border-black/10 py-20 sm:py-32"
            style={{
              backgroundImage: "url('/hero.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Black backdrop overlay */}
            <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-black/70 backdrop-blur-[1px]"></div>

            {/* Content with glassmorphism container */}
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-4xl text-center">
                {/* Badge with enhanced glassmorphism */}
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 backdrop-blur-md px-4 py-2 text-sm shadow-lg ring-1 ring-white/20">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
                  </span>
                  <span className="text-white font-medium drop-shadow-sm">
                    Coming Soon - Join the Waitlist
                  </span>
                </div>

                {/* Heading with text shadow for readability */}
                <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
                  Professional Cleaning Services
                  <span className="block text-white/95 drop-shadow-md">
                    That Sparkle
                  </span>
                </h1>

                <p className="mb-8 text-lg leading-8 text-white/95 drop-shadow-md sm:text-xl">
                  Discover local, verified cleaners ready to give your home the
                  care it deserves.
                  <span className="block mt-2 font-semibold text-white drop-shadow-sm">
                    Launching soon! Be the first to book.
                  </span>
                </p>

                {/* Waitlist Form with glassmorphism container */}
                <div className="mx-auto max-w-md">
                  <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-6 shadow-2xl ring-1 ring-white/10">
                    <WaitlistForm />
                  </div>
                </div>

                {/* Trust Indicators with glassmorphism */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-white/95 drop-shadow-md">
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 shadow-lg ring-1 ring-white/10">
                    <CheckCircle2 className="h-5 w-5 text-white drop-shadow-sm" />
                    <span className="font-medium">100% Insured & Bonded</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 shadow-lg ring-1 ring-white/10">
                    <CheckCircle2 className="h-5 w-5 text-white drop-shadow-sm" />
                    <span className="font-medium">
                      Background Checked Cleaners
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 shadow-lg ring-1 ring-white/10">
                    <CheckCircle2 className="h-5 w-5 text-white drop-shadow-sm" />
                    <span className="font-medium">Eco-Friendly Products</span>
                  </div>
                </div>

                {/* Important Notice - Cleaning Supplies */}
                <div className="mt-8 mx-auto max-w-2xl rounded-xl border border-white/30 bg-blue-950/60 backdrop-blur-md px-6 py-4 shadow-lg ring-1 ring-white/20">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 shrink-0 text-white mt-0.5" />
                    <div className="text-left">
                      <p className="font-semibold text-white mb-1">
                        Please Note:
                      </p>
                      <p className="text-sm text-white/90 leading-relaxed">
                        Customers provide their own cleaning supplies and
                        equipment. This ensures the products used match your
                        preferences and are safe for your surfaces, pets, and
                        loved ones.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Important Notice Section - Cleaning Supplies */}
          <section className="border-t border-black/10 blinear-to-b from-white to-blue-50/50 py-12 sm:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-4xl">
                <div className="rounded-xl border-2 border-blue-600/20 bg-blue-600/10 p-6 sm:p-8 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                      <Info className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-3 text-xl font-bold text-black sm:text-2xl">
                        Important: Cleaning Supplies Policy
                      </h3>
                      <p className="mb-4 text-base leading-relaxed text-black/80 sm:text-lg">
                        <strong className="text-black">
                          Customers provide their own cleaning supplies and
                          equipment.
                        </strong>
                        This important policy ensures:
                      </p>
                      <ul className="space-y-2 text-sm text-black/70 sm:text-base">
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            Products match your preferences and are safe for
                            your family
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            Compatibility with your surfaces, appliances, and
                            materials
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            Safety for pets and sensitive family members
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            Peace of mind knowing exactly what&apos;s being used
                            in your home
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Preview */}
          <section className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
                  Why Choose TöötaMinuga?
                </h2>
                <p className="mb-12 text-lg text-black/70">
                  Experience the future of cleaning services with our
                  revolutionary booking platform
                </p>
              </div>

              <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="group rounded-lg border border-black/10 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-green-700"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-700/10 text-green-700">
                      {feature.icon}
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-black">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-black/70">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="border-t border-black/10 bg-black py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-6xl">
                <div className="mb-12 text-center">
                  <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                    How It Works
                  </h2>
                  <p className="text-lg text-white/80">
                    Booking a cleaner has never been easier
                  </p>
                </div>

                {/* Image and Steps Side by Side */}
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                  {/* Image Section */}
                  <div className="relative h-full min-h-[400px] overflow-hidden rounded-2xl shadow-2xl lg:sticky lg:top-24">
                    <Image
                      src="/how.jpg"
                      alt="How TöötaMinuga works"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Steps Column */}
                  <div className="space-y-6">
                    {steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="group flex gap-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 shadow-lg transition-all hover:border-green-500/50 hover:bg-white/10 hover:shadow-xl"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-green-500 to-green-700 text-lg font-bold text-white shadow-lg ring-2 ring-green-500/30 transition-all group-hover:scale-110 group-hover:ring-green-500/50">
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-2 text-lg font-semibold text-white">
                            {step.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-white/80">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="border-t border-black/10 bg-green-700 py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                  Ready to Transform Your Space?
                </h2>
                <p className="mb-8 text-lg text-white/90">
                  Join the waitlist and be the first to experience professional
                  cleaning services. We&apos;ll notify you the moment we launch!
                </p>
                <div className="mx-auto max-w-md">
                  <WaitlistForm variant="compact" />
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-black/10 bg-black py-8">
          <div className="container mx-auto px-4 text-center text-sm text-white/70 sm:px-6 lg:px-8">
            <p className="text-white">
              © 2025 Töötaminuga. All rights reserved.
            </p>
            <p className="mt-2">
              Amburi 15, Tallinn, Estonia | info@tootaminuga.ee | +372 58440251
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

const features = [
  {
    icon: <Shield className="h-6 w-6" />,
    title: "100% Insured & Bonded",
    description:
      "Every cleaner is fully insured and bonded for your peace of mind",
  },
  {
    icon: <Star className="h-6 w-6" />,
    title: "Vetted Cleaners",
    description:
      "Background-checked and quality-screened professionals you can trust",
  },
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Eco-Friendly",
    description:
      "Safe, natural cleaning products safe for your family and pets",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Flexible Scheduling",
    description:
      "Book at your convenience, any day of the week. No long-term contracts",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Quality Guaranteed",
    description: "100% satisfaction guarantee or your money back",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Local Professionals",
    description:
      "Connect with dedicated local cleaners who care about your home",
  },
];

const steps = [
  {
    title: "Enter Your Postcode",
    description:
      "Enter your postal code to match you with trusted local cleaners in your area",
  },
  {
    title: "Choose Date & Time",
    description:
      "Pick a time that suits your schedule — mornings, evenings, or weekends",
  },
  {
    title: "Get Matched Instantly",
    description:
      "We&apos;ll connect you with a reliable cleaner available in your area immediately",
  },
  {
    title: "Provide Your Supplies",
    description:
      "Have your preferred cleaning supplies and equipment ready. Our cleaners use your products to ensure they match your preferences and are safe for your home",
  },
  {
    title: "Enjoy Your Clean Home",
    description:
      "Relax while we take care of the dirty work. Satisfaction guaranteed",
  },
];
