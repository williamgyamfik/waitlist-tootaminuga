interface PageMetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: string;
}

export function PageMetadata({
  title = "TöötaMinuga - Professional Cleaning Services",
  description = "Professional cleaning services in Estonia. Join the waitlist for trusted, verified cleaners.",
  keywords = ["cleaning services Estonia", "professional cleaners"],
  image = "/hero.jpg",
  url = "https://waitlist-tootaminuga.vercel.app",
  type = "website",
}: PageMetadataProps) {
  const fullTitle = title.includes("TöötaMinuga")
    ? title
    : `${title} | TöötaMinuga`;
  const fullImageUrl = image.startsWith("http")
    ? image
    : `https://waitlist-tootaminuga.vercel.app${image}`;
  const fullUrl = url.startsWith("http")
    ? url
    : `https://waitlist-tootaminuga.vercel.app${url}`;

  return (
    <>
      <meta name="description" content={description} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(", ")} />
      )}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:site_name" content="TöötaMinuga" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />
      <meta name="twitter:creator" content="@tootaminuga" />

      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
    </>
  );
}
