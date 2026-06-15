import Image from "next/image";
import Link from "next/link";
import { Facebook, Linkedin, Youtube } from "lucide-react";
import type { NavItem, SiteSettings } from "@prisma/client";
import { SiteNavLink } from "@/components/SiteNavLink";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

export function Footer({ settings, navItems }: { settings: SiteSettings; navItems: NavItem[] }) {
  return (
    <footer className="bg-khoatom-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Image src={settings.logoUrl} alt="" width={40} height={40} className="rounded bg-white p-1" />
            <span className="font-black text-khoatom-red">{settings.brandName}</span>
          </div>
          <p className="text-sm font-semibold">{settings.companyName}</p>
          <p className="mt-2 text-xs text-blue-100">
            Đơn vị tư vấn, thiết kế và thi công hệ thống điện mặt trời áp mái chuyên nghiệp.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Liên hệ</h4>
          <ul className="space-y-1 text-sm text-blue-100">
            <li>{settings.address}</li>
            <li>Hotline: {settings.phone1}</li>
            <li>Zalo: {settings.phone2}</li>
            <li>{settings.email}</li>
            <li>{settings.website}</li>
            <li>
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Google Maps — Tân Hội, Bảo An
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Liên kết</h4>
          <ul className="space-y-1 text-sm text-blue-100">
            {navItems.map((n) => (
              <li key={n.id}>
                <SiteNavLink label={n.label} href={n.href} className="hover:text-white" />
              </li>
            ))}
            <li>
              <Link href="/thi-cong-bao-tri-dien-mat-troi-khanh-hoa" className="hover:text-white">
                Thi công điện mặt trời Khánh Hòa
              </Link>
            </li>
            <li>
              <Link href="/thi-cong-bao-tri-dien-mat-troi-khanh-hoa" className="hover:text-white">
                Bảo trì điện mặt trời Khánh Hòa
              </Link>
            </li>
            <li>
              <Link href="/lap-dat-dien-mat-troi-khanh-hoa" className="hover:text-white">
                Lắp đặt điện mặt trời Khánh Hòa
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Mạng xã hội</h4>
          <div className="flex gap-3">
            {[Facebook, Youtube, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-blue-200">
          <p>© 2025 {settings.brandName}. All rights reserved.</p>
          <p>Thiết kế & thi công bởi {settings.brandName}</p>
        </div>
      </div>
    </footer>
  );
}
