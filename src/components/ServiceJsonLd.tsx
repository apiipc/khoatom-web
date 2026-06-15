import { SITE_URL } from "@/lib/seo";

type Props = {
  name: string;
  description: string;
  serviceType: string;
  url: string;
  providerName: string;
  phone: string;
  areaServed: string[];
};

export function ServiceJsonLd({
  name,
  description,
  serviceType,
  url,
  providerName,
  phone,
  areaServed,
}: Props) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url,
    areaServed: areaServed.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    provider: {
      "@type": "LocalBusiness",
      name: providerName,
      telephone: phone,
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        addressRegion: "Khánh Hòa",
        addressCountry: "VN",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
