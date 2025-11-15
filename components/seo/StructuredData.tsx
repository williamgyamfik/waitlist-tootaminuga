import Script from "next/script";

interface StructuredDataProps {
  type?: "Organization" | "Service" | "WebSite";
  data?: Record<string, unknown>;
}

type JSONLDSchema = Record<string, unknown>;

export function StructuredData({
  type = "Organization",
  data,
}: StructuredDataProps) {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type,
  };

  const organizationSchema = {
    ...baseSchema,
    "@type": "Organization",
    name: "TöötaMinuga",
    alternateName: "Tootaminuga",
    url: "https://waitlist-tootaminuga.vercel.app",
    logo: "https://waitlist-tootaminuga.vercel.app/logo.png",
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
    sameAs: [
      // Add social media links when available
      // 'https://facebook.com/tootaminuga',
      // 'https://instagram.com/tootaminuga',
    ],
  };

  const websiteSchema = {
    ...baseSchema,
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
    ...baseSchema,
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
  };

  let schema: JSONLDSchema = organizationSchema;
  if (type === "WebSite") {
    schema = websiteSchema;
  } else if (type === "Service") {
    schema = { ...serviceSchema, ...data };
  } else if (data) {
    schema = { ...organizationSchema, ...data };
  }

  return (
    <Script
      id={`structured-data-${type.toLowerCase()}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
