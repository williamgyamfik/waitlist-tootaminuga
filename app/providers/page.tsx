"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import {
  CheckCircle2,
  Shield,
  DollarSign,
  Calendar,
  Star,
  Users,
  TrendingUp,
  Menu,
  X,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { useWaitlist } from "@/contexts/WaitlistContext";

export default function ProvidersPage() {
  const { getEntriesByType } = useWaitlist();
  const providerSignups = getEntriesByType("service-provider").length;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Structured Data for SEO - Job Posting
  const jobPostingSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "Professional Cleaner",
    description:
      "Join TöötaMinuga as a professional cleaner. Flexible schedule, competitive rates, steady customer base. Customers provide cleaning supplies.",
    identifier: {
      "@type": "PropertyValue",
      name: "TöötaMinuga",
      value: "cleaner-position",
    },
    datePosted: "2025-01-01",
    validThrough: "2025-12-31",
    employmentType: "CONTRACTOR",
    hiringOrganization: {
      "@type": "Organization",
      name: "TöötaMinuga",
      sameAs: "https://waitlist-tootaminuga.vercel.app",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tallinn",
        addressRegion: "Harju",
        addressCountry: "EE",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "EUR",
      value: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 0,
        unitText: "HOUR",
      },
    },
  };

  return (
    <>
      <Script
        id="job-posting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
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
              {providerSignups > 0 && (
                <div className="flex items-center gap-2 text-sm text-black/70">
                  <Users className="h-4 w-4" />
                  <span>{providerSignups} cleaners on waitlist</span>
                </div>
              )}
              <Link href="/">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-black hover:bg-green-700/10 hover:text-green-700"
                >
                  For Customers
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
                {providerSignups > 0 && (
                  <div className="flex items-center gap-2 text-sm text-black/70 pb-3 border-b border-black/10">
                    <Users className="h-4 w-4" />
                    <span>{providerSignups} cleaners on waitlist</span>
                  </div>
                )}
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-green-700/10"
                >
                  For Customers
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
                    For Professional Cleaners - Join Our Platform
                  </span>
                </div>

                {/* Heading with text shadow for readability */}
                <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
                  Start Your Cleaning
                  <span className="block text-white/95 drop-shadow-md">
                    Business with Us
                  </span>
                </h1>

                <p className="mb-8 text-lg leading-8 text-white/95 drop-shadow-md sm:text-xl">
                  Join TöötaMinuga as a professional cleaner and connect with
                  customers in your area. Set your own schedule, earn
                  competitive rates, and grow your cleaning business.
                  <span className="block mt-2 text-3xl font-semibold text-white drop-shadow-sm">
                    Launching soon! Be the first to sign up.
                  </span>
                </p>

                {/* Waitlist Form with glassmorphism container */}
                <div className="mx-auto max-w-md">
                  <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-6 shadow-2xl ring-1 ring-white/10">
                    <WaitlistForm defaultType="service-provider" />
                  </div>
                </div>

                {/* Trust Indicators with glassmorphism */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-white/95 drop-shadow-md">
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 shadow-lg ring-1 ring-white/10">
                    <CheckCircle2 className="h-5 w-5 text-white drop-shadow-sm" />
                    <span className="font-medium">Flexible Schedule</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 shadow-lg ring-1 ring-white/10">
                    <CheckCircle2 className="h-5 w-5 text-white drop-shadow-sm" />
                    <span className="font-medium">Competitive Rates</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 shadow-lg ring-1 ring-white/10">
                    <CheckCircle2 className="h-5 w-5 text-white drop-shadow-sm" />
                    <span className="font-medium">Support & Training</span>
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
                        equipment. You&apos;ll use the customer&apos;s products
                        to ensure they match their preferences and are safe for
                        their home.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Important Notice Section - Cleaning Supplies */}
          <section className="border-t border-black/10 bg-linear-to-b from-white to-blue-50/50 py-12 sm:py-16">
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
                        As a cleaner, you&apos;ll use the customer&apos;s
                        products, which means:
                      </p>
                      <ul className="space-y-2 text-sm text-black/70 sm:text-base">
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            No need to invest in cleaning supplies - customers
                            provide everything
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            Products match customer preferences for their
                            specific surfaces
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            Safer for customers with pets, allergies, or
                            sensitivities
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-1">
                            •
                          </span>
                          <span>
                            Reduced overhead costs - you only need reliable
                            transportation
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
                  Why Join TöötaMinuga?
                </h2>
                <p className="mb-12 text-lg text-black/70">
                  Everything you need to build a successful cleaning business
                </p>
              </div>

              <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {benefits.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="group rounded-lg border border-black/10 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-green-700"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-700/10 text-green-700">
                      {benefit.icon}
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-black">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-black/70">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works for Providers */}
          <section className="border-t border-black/10 bg-black py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-6xl">
                <div className="mb-12 text-center">
                  <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                    How It Works for Cleaners
                  </h2>
                  <p className="text-lg text-white/80">
                    Start earning in just a few simple steps
                  </p>
                </div>

                {/* Image and Steps Side by Side */}
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                  {/* Image Section */}
                  <div className="relative h-full min-h-[400px] overflow-hidden rounded-2xl shadow-2xl lg:sticky lg:top-24">
                    <Image
                      src="/how.jpg"
                      alt="How TöötaMinuga works for cleaners"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Steps Column */}
                  <div className="space-y-6">
                    {providerSteps.map((step, idx) => (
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

          {/* Requirements Section */}
          <section className="border-t border-black/10 bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl">
                <div className="mb-12 text-center">
                  <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
                    What We&apos;re Looking For
                  </h2>
                  <p className="text-lg text-black/70">
                    Professional cleaners who share our commitment to quality
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {requirements.map((req, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 rounded-lg border border-black/10 bg-white p-6 shadow-sm"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-700/10 text-green-700">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="mb-1 font-semibold text-black">
                          {req.title}
                        </h3>
                        <p className="text-sm text-black/70">
                          {req.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="border-t border-black/10 bg-green-700 py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                  Ready to Get Started?
                </h2>
                <p className="mb-8 text-lg text-white/90">
                  Join our waitlist and be the first to know when we launch.
                  Start building your cleaning business today!
                </p>
                <div className="mx-auto max-w-md">
                  <WaitlistForm
                    variant="compact"
                    defaultType="service-provider"
                  />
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

const benefits = [
  {
    icon: <DollarSign className="h-6 w-6" />,
    title: "Competitive Earnings",
    description:
      "Set your own rates and earn what you deserve. We take a fair commission and you keep the rest.",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Flexible Schedule",
    description:
      "Work when it suits you. Accept or decline jobs based on your availability and preferences.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Steady Customer Base",
    description:
      "Connect with customers looking for reliable cleaning services in your area.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Insurance & Support",
    description:
      "We provide insurance coverage and support to protect you and your business.",
  },
  {
    icon: <Star className="h-6 w-6" />,
    title: "Build Your Reputation",
    description:
      "Get reviews and ratings from satisfied customers to grow your business.",
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Growth Opportunities",
    description:
      "Scale your business with regular customers and repeat bookings.",
  },
];

const providerSteps = [
  {
    title: "Sign Up & Get Approved",
    description:
      "Create your profile, complete background checks, and get verified by our team.",
  },
  {
    title: "Set Your Profile",
    description:
      "Add your experience, services offered, availability, and competitive rates.",
  },
  {
    title: "Start Receiving Bookings",
    description:
      "Get matched with customers in your area. Accept jobs that fit your schedule.",
  },
  {
    title: "Use Customer Supplies",
    description:
      "Customers provide all cleaning supplies and equipment. Use their products to ensure they match their preferences and are safe for their home.",
  },
  {
    title: "Complete Jobs & Get Paid",
    description:
      "Deliver excellent service, get great reviews, and get paid quickly and securely.",
  },
];

const requirements = [
  {
    title: "Experience",
    description: "At least 1 year of professional cleaning experience",
  },
  {
    title: "Background Check",
    description: "Clean background check and references required",
  },
  {
    title: "Reliability",
    description: "Commitment to showing up on time and delivering quality work",
  },
  {
    title: "Transportation",
    description:
      "Own reliable transportation. Customers provide their own cleaning supplies and equipment",
  },
];
