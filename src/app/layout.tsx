import type { Metadata } from "next";
import { HashScrollHandler } from "@/components/HashScrollHandler";
import "./globals.css";

export const metadata: Metadata = {
  title: "KHOATOM – Giải pháp điện mặt trời áp mái",
  description:
    "Công ty KHOATOM cung cấp giải pháp điện mặt trời áp mái, báo giá, thi công và bảo trì cho doanh nghiệp.",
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
