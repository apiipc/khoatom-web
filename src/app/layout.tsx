import type { Metadata } from "next";
import { HashScrollHandler } from "@/components/HashScrollHandler";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} – Thi công & bảo trì điện mặt trời Khánh Hòa`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "KHOATOM thi công, lắp đặt, bảo trì và vệ sinh hệ thống năng lượng mặt trời áp mái tại Khánh Hòa. Khảo sát miễn phí, vận hành ổn định.",
  keywords: DEFAULT_KEYWORDS,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} – Thi công & bảo trì điện mặt trời`,
    description:
      "Thi công, bảo trì, vệ sinh pin và sửa inverter hệ thống điện mặt trời tại Khánh Hòa.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  verification: {
    google: "B7Q3o3ghzuvU2MVPUnBK3zMosvu3EcIuJmd1BYyMwrE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <HashScrollHandler />
        {children}
      </body>
    </html>
  );
}
