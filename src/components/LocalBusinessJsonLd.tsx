import { SITE_URL } from "@/lib/seo";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

type Props = {
  name: string;
  phone: string;
  email: string;
  address: string;
};

export function LocalBusinessJsonLd({ name, phone, email, address }: Props) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    url: SITE_URL,
    telephone: phone,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressRegion: "Khánh Hòa",
      addressCountry: "VN",
    },
    areaServed: ["Khánh Hòa", "Nha Trang", "Cam Ranh", "Cam Lâm", "Ninh Hòa", "Phan Rang"],
    description:
      "Thi công, lắp đặt, bảo trì và vệ sinh hệ thống năng lượng mặt trời áp mái tại Khánh Hòa.",
    sameAs: [SITE_URL, GOOGLE_MAPS_URL],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
